# Roadmap

## 0.1 — Browser studio
- [x] Local widget board with clock, notes, tasks, and system preview
- [x] Create and remove custom text widgets
- [x] Drag-and-drop ordering
- [x] Local persistence and JSON export
- [x] Vite + Tauri 2 project scaffold

## 0.2 — Native Windows foundation
- [x] Windows application icon required by Tauri
- [x] Rust CPU and memory telemetry command
- [x] Native frameless, transparent, always-on-top widget windows
- [x] Pass widget content through a Rust-managed in-memory store
- [ ] Verify installer build in Windows CI

## 0.3 — Widget studio
- [ ] Layout editor and grid snapping
- [ ] Persist widget positions and sizes between restarts
- [ ] Add tray menu and global shortcuts
- [ ] More built-in widgets (calendar, media, weather, network)
- [ ] Custom colors, typography, and backgrounds
- [ ] Import/export complete widget packs

## 0.4 — Themes and sharing
- [ ] Theme gallery with previews
- [ ] Theme pack format and validation
- [ ] Optional community catalog (opt-in; no background uploads)

## Product principles
- Local-first; no account required
- No telemetry or data uploads
- Never run arbitrary scripts from third-party widget packs
- Clearly distinguish live system data from preview/demo values
