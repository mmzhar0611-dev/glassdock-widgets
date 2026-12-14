# GlassDock Widgets

A local-first Windows desktop widget studio built with **Tauri 2 + Rust**.

## Current features (0.2.0)

- Browser preview with clock, notes, tasks, and custom text cards.
- Drag-and-drop widget ordering, localStorage persistence, and JSON export.
- Pin a widget into its own frameless, transparent, always-on-top Windows window.
- Close a floating widget from its own title bar.
- Real CPU and RAM readings through the Rust `sysinfo` backend when running as a Tauri app.
- Browser preview labels hardware readings as unavailable rather than inventing live values.
- No account, analytics, or telemetry uploads.

## Development

Requirements: Node.js 22+, npm, Rust stable with the MSVC toolchain, Visual Studio 2022 C++ Build Tools, and WebView2 Runtime.

```powershell
npm install
npm run check
npm test
npm run tauri:dev
npm run tauri:build
```

Open the browser preview at http://127.0.0.1:1420.

## Repository layout

- `index.html` — widget studio and browser preview.
- `src-tauri/src/lib.rs` — native telemetry and floating widget window commands.
- `widget.html`, `widget.js`, `widget.css` — separate floating widget window UI.
- `ROADMAP.md` — planned improvements.
- `SECURITY.md` — privacy and widget-pack safety notes.

## Important status

This is an active development build, not a signed release installer. JavaScript smoke tests are included; the Rust/Tauri Windows build must pass the GitHub Actions workflow before treating a release as verified.

See [ROADMAP.md](./ROADMAP.md), [SECURITY.md](./SECURITY.md), and [LICENSE](./LICENSE).