// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use axum::{
    extract::{Extension, WebSocketUpgrade, Json},
    response::Json as AxumJson,
    routing::{get, post},
    Router,
};
use axum::extract::ws::{Message, WebSocket};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::net::SocketAddr;
use std::sync::Arc;
use tokio::sync::broadcast;
use tower_http::cors::{Any, CorsLayer};

#[derive(Debug, Serialize, Deserialize)]
struct VehicleInsidePayload {
    image: String,
    big_plate: String,
    small_plate: String,
    receipt_id: String,
    entry_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct EntryGrantedPayload {
    image1: String,
    image2: String,
    big_plate: String,
    small_plate: String,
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

async fn ws_handler(ws: WebSocketUpgrade, Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>) -> axum::response::Response {
    ws.on_upgrade(move |socket| handle_socket(socket, bcast_tx.subscribe()))
}

async fn handle_socket(mut socket: WebSocket, mut bcast_rx: broadcast::Receiver<String>) {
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

async fn ui_get_handler(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    ui_name: &'static str,
) -> AxumJson<Value> {
    let payload = json!({ "ui": ui_name });
    // ignore result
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

    AxumJson(json!({
        "ui": "entry-granted"
    }))
}

async fn vehicle_inside_post(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    Json(payload): Json<VehicleInsidePayload>,
) -> AxumJson<Value> {
    let message = json!({
        "ui": "vehicle-inside",
        "data": payload
    });

    let _ = bcast_tx.send(message.to_string());

    AxumJson(json!({
        "ui": "vehicle-inside"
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

    AxumJson(json!({
        "ui": "checkout"
    }))
}

fn start_server(addr: SocketAddr, bcast_tx: Arc<broadcast::Sender<String>>) {
    tauri::async_runtime::spawn(async move {
        let app = Router::new()
            .route("/welcome", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_get_handler(Extension(bcast_tx.clone()), "welcome")
            }))
            .route("/vehicle-inside", post(vehicle_inside_post))
            .route("/entry-granted", post(entry_granted_post))
            .route("/checkout", post(checkout_post))
            .route("/payment-failed", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_get_handler(Extension(bcast_tx.clone()), "payment-failed")
            }))
            .route("/thank-you", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_get_handler(Extension(bcast_tx.clone()), "thank-you")
            }))
            .route("/ws", get(ws_handler)) // keep your websocket route
            .layer(Extension(bcast_tx))
            .layer(CorsLayer::new().allow_origin(Any).allow_methods(Any));

        axum::Server::bind(&addr)
            .serve(app.into_make_service())
            .await
            .expect("server crashed");
    });
}

fn main() {
    let http_addr: SocketAddr = "127.0.0.1:14221".parse().unwrap();
    let (tx, _rx) = broadcast::channel::<String>(32);
    start_server(http_addr, Arc::new(tx));

    tauri::Builder::default()
        .setup(|_app| Ok(()))
        .invoke_handler(tauri::generate_handler![])
        .run(tauri::generate_context!())
        .expect("error running tauri");
}
