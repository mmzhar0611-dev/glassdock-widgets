# GlassDock Widgets

A local-first Windows desktop widget studio. The repository currently contains a self-contained browser preview and a minimal Tauri 2 / Rust desktop shell.

## What works in the browser preview

- Clock, notes, tasks, and system-preview cards.
- Create custom text widgets with compact or wide layouts and accent colors.
- Drag cards to reorder them.
- Edit notes, add tasks, remove cards, and save the board in localStorage.
- Change the accent color and export the widget layout as JSON.

The system monitor card uses clearly labelled demo values in this preview. It does not read actual Windows telemetry yet.

## Run the preview

Requirements: Node.js 22+ and npm.

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:1420. You can also open `index.html` directly for a no-build preview.

## Run as a Tauri desktop app

Requirements: Rust stable with the MSVC target, Visual Studio 2022 C++ Build Tools, and WebView2 Runtime.

```powershell
npm install
npm run tauri:dev
npm run tauri:build
```

The current Tauri shell opens the widget studio in a desktop window. Native floating widget windows, tray integration, real hardware telemetry, and desktop persistence are roadmap items rather than implemented features in this first GitHub milestone.

## Project structure

- `index.html` — self-contained browser preview and widget editor.
- `package.json`, `vite.config.js` — frontend development and build scripts.
- `src-tauri/` — Tauri 2 / Rust desktop shell and app configuration.
- `ROADMAP.md` — planned native features.
- `SECURITY.md` — local-data and widget-pack safety principles.

## Development checks

```powershell
npm run check
npm test
npm run build
```

A Windows GitHub Actions workflow runs the frontend checks and validates the Rust desktop shell.

## Privacy and safety

No account, analytics, or telemetry upload is used by the preview. Widget text and layout stay in the local browser storage until you export them. Do not store passwords or tokens in widget text.

See [ROADMAP.md](./ROADMAP.md), [SECURITY.md](./SECURITY.md), and [LICENSE](./LICENSE).