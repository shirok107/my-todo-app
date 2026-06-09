use axum::{routing::get, Router, Json};
use serde::Serialize;

#[derive(Serialize, Clone)]
struct Todo {
    id: u32,
    text: String,
    done: bool,
}

async fn get_todos() -> Json<Vec<Todo>> {
    Json(vec![
        Todo { id: 1, text: "Hello from Rust!".into(), done: false },
        Todo { id: 2, text: "Build something cool".into(), done: false },
    ])
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/todos", get(get_todos));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    println!("Rust API running on http://localhost:8080");
    axum::serve(listener, app).await.unwrap();
}