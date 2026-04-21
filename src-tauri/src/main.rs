// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use axum::extract::ws::Message;
use axum::{
    body::Bytes,
    extract::{Extension, Json, WebSocketUpgrade},
    http::HeaderMap,
    response::Json as AxumJson,
    routing::{get, post},
    Router,
};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sqlx::{mysql::MySqlPoolOptions, MySqlPool};
use std::net::SocketAddr;
use std::sync::Arc;
use tokio::sync::{broadcast, RwLock};
use tower_http::cors::{Any, CorsLayer};

#[derive(Debug, Serialize, Deserialize)]
struct SetupPayload {
    username: String,
    password: String,
    database: String,
    server_ip: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct VehicleInsidePayload {
    image: String,
    big_plate: String,
    receipt_id: String,
    entry_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct EntryGrantedPayload {
    image1: String,
    image2: String,
    big_plate: String,
    balance: String,

    #[serde(skip_serializing_if = "Option::is_none")]
    warning: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
struct CheckoutPayload {
    image1: String,
    image2: String,
    post: String,
    plate: String,
    entry_at: String,
    exit_at: String,
    duration: String,
    tariff: String,
    payment_qris: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct IdlePayload {
    video: Vec<String>,
}

type DbPoolState = Arc<RwLock<Option<MySqlPool>>>;

// ========== WebSocket Handler ==========
async fn ws_handler(
    ws: WebSocketUpgrade,
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Extension(db_pool_state): Extension<DbPoolState>,
) -> axum::response::Response {
    ws.on_upgrade(move |mut socket| {
        let mut bcast_rx = bcast_tx.subscribe();
        let db_state = db_pool_state.clone();

        async move {
            // Try to fetch config if DB is connected
            let pool_guard = db_state.read().await;
            if let Some(db) = pool_guard.as_ref() {
                if let Ok((name,)) =
                    sqlx::query_as::<_, (String,)>("SELECT Name FROM config LIMIT 1")
                        .fetch_one(db)
                        .await
                {
                    let cfg = json!({
                        "ui": "config",
                        "data": { "name": name }
                    })
                    .to_string();

                    let _ = socket.send(Message::Text(cfg)).await;
                }
            }
            drop(pool_guard);

            // Enter the broadcast + incoming-socket loop
            loop {
                tokio::select! {
                    result = bcast_rx.recv() => {
                        match result {
                            Ok(text) => {
                                if socket.send(Message::Text(text)).await.is_err() {
                                    break;
                                }
                            }
                            Err(broadcast::error::RecvError::Lagged(_)) => continue,
                            Err(broadcast::error::RecvError::Closed) => break,
                        }
                    }
                    msg = socket.recv() => {
                        match msg {
                            Some(Ok(_)) => {},
                            Some(Err(_)) | None => break,
                        }
                    }
                }
            }
        }
    })
}

// ========== Database Setup Handler ==========
async fn setup_database_post(
    Extension(db_pool_state): Extension<DbPoolState>,
    Json(payload): Json<SetupPayload>,
) -> AxumJson<Value> {
    let database_url = format!(
        "mysql://{}:{}@{}/{}",
        payload.username, payload.password, payload.server_ip, payload.database
    );

    match MySqlPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
    {
        Ok(pool) => {
            // Fetch config names
            let config_names = match sqlx::query_as::<_, (String,)>("SELECT Name FROM config")
                .fetch_all(&pool)
                .await
            {
                Ok(rows) => rows.into_iter().map(|(name,)| name).collect::<Vec<_>>(),
                Err(_) => vec![],
            };

            // Fetch pos names
            let pos_names = match sqlx::query_as::<_, (String,)>("SELECT PosName FROM pos")
                .fetch_all(&pool)
                .await
            {
                Ok(rows) => rows.into_iter().map(|(name,)| name).collect::<Vec<_>>(),
                Err(_) => vec![],
            };

            // Store the pool
            {
                let mut pool_guard = db_pool_state.write().await;
                *pool_guard = Some(pool);
            }

            AxumJson(json!({
                "success": true,
                "message": "Database connected successfully",
                "config_names": config_names,
                "pos_names": pos_names
            }))
        }
        Err(e) => AxumJson(json!({
            "success": false,
            "message": format!("Failed to connect: {}", e)
        })),
    }
}

#[derive(Debug, Serialize, Deserialize)]
struct ConfigSelectionPayload {
    config_name: String,
    pos_name: String,
}

// ========== Config Selection Handler ==========
async fn select_config_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Json(payload): Json<ConfigSelectionPayload>,
) -> AxumJson<Value> {
    // Broadcast config
    let config_payload = json!({
        "ui": "config",
        "data": {
            "name": payload.config_name,
            "pos_name": payload.pos_name
        }
    });
    let _ = bcast_tx.send(config_payload.to_string());

    // Broadcast welcome screen
    let welcome_payload = json!({
        "ui": "welcome"
    });
    let _ = bcast_tx.send(welcome_payload.to_string());

    AxumJson(json!({
        "success": true,
        "message": "Configuration selected"
    }))
}

// ========== Route Handlers ==========
async fn ui_get_handler(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    ui_name: &'static str,
) -> AxumJson<Value> {
    let payload = json!({ "ui": ui_name });
    let _ = bcast_tx.send(payload.to_string());
    AxumJson(payload)
}

async fn entry_granted_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Json(payload): Json<EntryGrantedPayload>,
) -> AxumJson<Value> {
    let message = json!({
        "ui": "entry-granted",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "entry-granted" }))
}

async fn vehicle_inside_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    headers: HeaderMap,
    body: Bytes,
) -> AxumJson<Value> {
    // Check if it's JSON or form data
    let content_type = headers
        .get("content-type")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");

    if content_type.contains("application/json") {
        // Handle JSON payload (base64 encoded image)
        if let Ok(payload) = serde_json::from_slice::<VehicleInsidePayload>(&body) {
            let message = json!({
                "ui": "vehicle-inside",
                "data": payload
            });
            let _ = bcast_tx.send(message.to_string());
            return AxumJson(json!({ "ui": "vehicle-inside" }));
        }
    }

    AxumJson(json!({
        "ui": "vehicle-inside",
        "error": "Invalid payload format. Use JSON with base64 encoded image"
    }))
}

async fn checkout_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Json(payload): Json<CheckoutPayload>,
) -> AxumJson<Value> {
    let message = json!({
        "ui": "checkout",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "checkout" }))
}
async fn idle_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Json(payload): Json<IdlePayload>,
) -> AxumJson<Value> {
    let message = json!({
        "ui": "idle",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "idle" }))
}

// ========== Server Initialization ==========
fn start_server(
    addr: SocketAddr,
    bcast_tx: Arc<broadcast::Sender<String>>,
    db_pool_state: DbPoolState,
) {
    tauri::async_runtime::spawn(async move {
        let cors = CorsLayer::new()
            .allow_origin(Any)
            .allow_methods(Any)
            .allow_headers(Any);

        let app = Router::new()
            .route("/setup", post(setup_database_post))
            .route("/select-config", post(select_config_post))
            .route(
                "/welcome",
                get({
                    let bcast_tx = bcast_tx.clone();
                    move || ui_get_handler(Extension(bcast_tx.clone()), "welcome")
                }),
            )
            .route(
                "/exit-welcome",
                get({
                    let bcast_tx = bcast_tx.clone();
                    move || ui_get_handler(Extension(bcast_tx.clone()), "exit-welcome")
                }),
            )
            .route("/idle", post(idle_post))
            .route("/vehicle-inside", post(vehicle_inside_post))
            .route("/entry-granted", post(entry_granted_post))
            .route("/checkout", post(checkout_post))
            .route(
                "/payment-failed",
                get({
                    let bcast_tx = bcast_tx.clone();
                    move || ui_get_handler(Extension(bcast_tx.clone()), "payment-failed")
                }),
            )
            .route(
                "/payment-failed-low-balance",
                get({
                    let bcast_tx = bcast_tx.clone();
                    move || ui_get_handler(Extension(bcast_tx.clone()), "payment-failed-low-balance")
                }),
            )
            .route(
                "/thank-you",
                get({
                    let bcast_tx = bcast_tx.clone();
                    move || ui_get_handler(Extension(bcast_tx.clone()), "thank-you")
                }),
            )
            .route("/ws", get(ws_handler))
            .layer(Extension(bcast_tx))
            .layer(Extension(db_pool_state))
            .layer(cors);

        axum::Server::bind(&addr)
            .serve(app.into_make_service())
            .await
            .expect("server crashed");
    });
}

fn main() {
    tauri::async_runtime::block_on(async {
        let (tx, _rx) = broadcast::channel::<String>(32);
        let db_pool_state: DbPoolState = Arc::new(RwLock::new(None));

        // Start Axum server without DB connection
        let http_addr: SocketAddr = "127.0.0.1:14221".parse().unwrap();
        start_server(http_addr, Arc::new(tx), db_pool_state);
    });

    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .setup(|_app| Ok(()))
        .invoke_handler(tauri::generate_handler![])
        .run(tauri::generate_context!())
        .expect("error running tauri");
}
