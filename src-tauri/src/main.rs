// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use axum::{
    extract::{Extension, WebSocketUpgrade},
    response::Json,
    routing::{get, post},
    Router,
};
use axum::extract::ws::{Message, WebSocket};
use serde_json::json;
use std::net::SocketAddr;
use std::sync::{
    Arc,
};
use tokio::sync::broadcast;
use tower_http::cors::{Any, CorsLayer};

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

async fn ui_handler(
    Extension(bcast_tx): Extension<Arc<broadcast::Sender<String>>>,
    ui_name: &'static str,
) -> Json<serde_json::Value> {
    let payload = json!({ "ui": ui_name });
    let _ = bcast_tx.send(payload.to_string());
    Json(payload)
}

fn start_server(addr: SocketAddr, bcast_tx: Arc<broadcast::Sender<String>>) {
    tauri::async_runtime::spawn(async move {
        // Define routes for each UI endpoint
        let app = Router::new()
            .route("/welcome", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "welcome")
            }))
            .route("/vehicle-inside", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "vehicle-inside")
            }))
            .route("/entry-granted", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "entry-granted")
            }))
            .route("/checkout", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "checkout")
            }))
            .route("/payment-failed", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "payment-failed")
            }))
            .route("/thank-you", get({
                let bcast_tx = bcast_tx.clone();
                move || ui_handler(Extension(bcast_tx.clone()), "thank-you")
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
