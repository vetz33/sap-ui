// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use axum::extract::ws::Message;
use axum::{
    body::Bytes,
    extract::{Extension, Json, WebSocketUpgrade},
    response::Json as AxumJson,
    routing::{get, post},
    Router,
};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::net::SocketAddr;
use std::sync::Arc;
use tokio::sync::broadcast;
use tower_http::cors::{Any, CorsLayer};

#[derive(Debug, Serialize, Deserialize)]
struct VehicleInsidePayload {
    #[serde(default)]
    image: String,
    #[serde(default)]
    big_plate: String,
    #[serde(default)]
    receipt_id: String,
    #[serde(default)]
    entry_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct EntryGrantedPayload {
    #[serde(default)]
    image1: String,
    #[serde(default)]
    image2: String,
    #[serde(default)]
    big_plate: String,
    #[serde(default)]
    balance: String,

    #[serde(skip_serializing_if = "Option::is_none")]
    warning: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
struct CheckoutPayload {
    #[serde(default)]
    image1: String,
    #[serde(default)]
    image2: String,
    #[serde(default)]
    post: String,
    #[serde(default)]
    plate: String,
    #[serde(default)]
    entry_at: String,
    #[serde(default)]
    exit_at: String,
    #[serde(default)]
    duration: String,
    #[serde(default)]
    tariff: String,
    #[serde(default)]
    payment_qris: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct IdlePayload {
    #[serde(default)]
    video: Vec<String>,
}

// ========== WebSocket Handler ==========
async fn ws_handler(
    ws: WebSocketUpgrade,
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
) -> axum::response::Response {
    ws.on_upgrade(move |mut socket| {
        let mut bcast_rx = bcast_tx.subscribe();

        async move {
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

// ========== Route Handlers ==========
async fn ui_post_handler(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    _body: Bytes,
    ui_name: &'static str,
) -> AxumJson<Value> {
    let payload = json!({ "ui": ui_name });
    let _ = bcast_tx.send(payload.to_string());
    AxumJson(payload)
}

async fn entry_granted_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    payload: Option<Json<EntryGrantedPayload>>,
) -> AxumJson<Value> {
    let payload = payload
        .map(|Json(value)| value)
        .unwrap_or(EntryGrantedPayload {
            image1: String::new(),
            image2: String::new(),
            big_plate: String::new(),
            balance: String::new(),
            warning: None,
        });
    let message = json!({
        "ui": "entry-granted",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "entry-granted" }))
}

async fn vehicle_inside_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    payload: Option<Json<VehicleInsidePayload>>,
) -> AxumJson<Value> {
    let payload = payload
        .map(|Json(value)| value)
        .unwrap_or(VehicleInsidePayload {
            image: String::new(),
            big_plate: String::new(),
            receipt_id: String::new(),
            entry_at: String::new(),
        });
    let message = json!({
        "ui": "vehicle-inside",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "vehicle-inside" }))
}

async fn checkout_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    payload: Option<Json<CheckoutPayload>>,
) -> AxumJson<Value> {
    let payload = payload
        .map(|Json(value)| value)
        .unwrap_or(CheckoutPayload {
            image1: String::new(),
            image2: String::new(),
            post: String::new(),
            plate: String::new(),
            entry_at: String::new(),
            exit_at: String::new(),
            duration: String::new(),
            tariff: String::new(),
            payment_qris: String::new(),
        });
    let message = json!({
        "ui": "checkout",
        "data": payload
    });
    let _ = bcast_tx.send(message.to_string());
    AxumJson(json!({ "ui": "checkout" }))
}
async fn idle_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    payload: Option<Json<IdlePayload>>,
) -> AxumJson<Value> {
    let payload = payload
        .map(|Json(value)| value)
        .unwrap_or(IdlePayload { video: vec![] });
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
) {
    tauri::async_runtime::spawn(async move {
        let cors = CorsLayer::new()
            .allow_origin(Any)
            .allow_methods(Any)
            .allow_headers(Any);

        let app = Router::new()
            .route(
                "/welcome",
                post({
                    let bcast_tx = bcast_tx.clone();
                    move |body: Bytes| {
                        ui_post_handler(Extension(bcast_tx.clone()), body, "welcome")
                    }
                }),
            )
            .route(
                "/exit-welcome",
                post({
                    let bcast_tx = bcast_tx.clone();
                    move |body: Bytes| {
                        ui_post_handler(Extension(bcast_tx.clone()), body, "exit-welcome")
                    }
                }),
            )
            .route("/idle", post(idle_post))
            .route("/vehicle-inside", post(vehicle_inside_post))
            .route("/entry-granted", post(entry_granted_post))
            .route("/checkout", post(checkout_post))
            .route(
                "/payment-failed",
                post({
                    let bcast_tx = bcast_tx.clone();
                    move |body: Bytes| {
                        ui_post_handler(Extension(bcast_tx.clone()), body, "payment-failed")
                    }
                }),
            )
            .route(
                "/payment-failed-low-balance",
                post({
                    let bcast_tx = bcast_tx.clone();
                    move |body: Bytes| {
                        ui_post_handler(Extension(bcast_tx.clone()), body, "payment-failed-low-balance")
                    }
                }),
            )
            .route(
                "/thank-you",
                post({
                    let bcast_tx = bcast_tx.clone();
                    move |body: Bytes| {
                        ui_post_handler(Extension(bcast_tx.clone()), body, "thank-you")
                    }
                }),
            )
            .route("/ws", get(ws_handler))
            .layer(Extension(bcast_tx))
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
        let http_addr: SocketAddr = "127.0.0.1:14221".parse().unwrap();
        start_server(http_addr, Arc::new(tx));
    });

    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .setup(|_app| Ok(()))
        .invoke_handler(tauri::generate_handler![])
        .run(tauri::generate_context!())
        .expect("error running tauri");
}
