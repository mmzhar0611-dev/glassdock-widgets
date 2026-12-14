use std::sync::Mutex;

use serde::Serialize;
use sysinfo::System;
use tauri::{Manager, State, WebviewUrl, WebviewWindowBuilder};

#[derive(Debug, Serialize)]
struct SystemStats {
    cpu_usage: f32,
    used_memory_gb: f64,
    total_memory_gb: f64,
}

#[tauri::command]
fn get_system_stats(system: State<'_, Mutex<System>>) -> Result<SystemStats, String> {
    let mut system = system
        .lock()
        .map_err(|error| format!("System monitor lock failed: {error}"))?;

    system.refresh_cpu_usage();
    system.refresh_memory();

    const BYTES_PER_GB: f64 = 1024.0 * 1024.0 * 1024.0;
    Ok(SystemStats {
        cpu_usage: system.global_cpu_usage().clamp(0.0, 100.0),
        used_memory_gb: system.used_memory() as f64 / BYTES_PER_GB,
        total_memory_gb: system.total_memory() as f64 / BYTES_PER_GB,
    })
}

fn valid_widget_id(widget_id: &str) -> bool {
    !widget_id.is_empty()
        && widget_id.len() <= 80
        && widget_id.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_')
}

#[tauri::command]
async fn open_widget_window(app: tauri::AppHandle, widget_id: String) -> Result<(), String> {
    if !valid_widget_id(&widget_id) {
        return Err("Invalid widget identifier".to_string());
    }

    let label = format!("widget-{widget_id}");
    if let Some(window) = app.get_webview_window(&label) {
        window.show().map_err(|error| error.to_string())?;
        window.set_focus().map_err(|error| error.to_string())?;
        return Ok(());
    }

    let open_windows = app.webview_windows().len() as f64;
    let offset = open_windows.min(8.0) * 26.0;
    WebviewWindowBuilder::new(&app, &label, WebviewUrl::App("widget.html".into()))
        .title("GlassDock Widget")
        .inner_size(330.0, 220.0)
        .min_inner_size(220.0, 150.0)
        .position(72.0 + offset, 72.0 + offset)
        .decorations(false)
        .transparent(true)
        .always_on_top(true)
        .skip_taskbar(true)
        .resizable(true)
        .shadow(false)
        .build()
        .map_err(|error| format!("Could not create widget window: {error}"))?;

    Ok(())
}

#[tauri::command]
fn close_widget_window(app: tauri::AppHandle, widget_id: String) -> Result<(), String> {
    if !valid_widget_id(&widget_id) {
        return Err("Invalid widget identifier".to_string());
    }

    if let Some(window) = app.get_webview_window(&format!("widget-{widget_id}")) {
        window.close().map_err(|error| error.to_string())?;
    }
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(Mutex::new(System::new_all()))
        .invoke_handler(tauri::generate_handler![
            get_system_stats,
            open_widget_window,
            close_widget_window
        ])
        .run(tauri::generate_context!())
        .expect("error while running GlassDock Widgets");
}
