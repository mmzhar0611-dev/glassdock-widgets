# GlassDock Widgets

A local-first Windows desktop widget studio built with Tauri 2 and Rust.

## Source archive

The complete 0.2.0 project source is available in [GlassDock-Widgets-0.2.0.zip](./GlassDock-Widgets-0.2.0.zip). It includes the browser preview, widget editor, Pomodoro timer, Tauri desktop scaffold, native telemetry commands, documentation, and CI workflow.

## Highlights

- Create, edit, duplicate, resize, recolor, and arrange personal text widgets.
- Built-in clock, notes, tasks, Pomodoro, and system monitor cards.
- Category filters, theme presets, local settings, and JSON import/export.
- Tauri 2 floating windows: frameless, transparent, resizable, always-on-top, and hidden from the taskbar.
- Rust CPU/RAM telemetry foundation.
- No account, analytics, or telemetry upload.

## Development

Requirements: Node.js 22+, npm, Rust stable with the MSVC toolchain, Visual Studio C++ Build Tools, and WebView2 Runtime.

```powershell
npm install
npm run check
npm test
npm run tauri:dev
npm run tauri:build
```

The browser preview can also run without Rust:

```bash
npm install
npm run dev
```

Open http://127.0.0.1:1420.

## Current status

Version 0.2.0 is a development foundation, not a signed or release-tested installer. JavaScript syntax and smoke tests pass. The Rust/Tauri Windows build still needs verification in Windows CI.

See [ROADMAP.md](./ROADMAP.md) and [SECURITY.md](./SECURITY.md).