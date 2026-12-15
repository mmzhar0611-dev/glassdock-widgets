import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("browser preview includes the widget studio and local editor", async () => {
  const html = await read("index.html");
  assert.match(html, /GlassDock Widgets/);
  assert.match(html, /Добавить виджет/);
  assert.match(html, /Создать свой виджет/);
  assert.match(html, /localStorage/);
  assert.match(html, /stats\.cpuUsage/);
});

test("floating widget page is a separate Vite build entry", async () => {
  const config = await read("vite.config.js");
  const html = await read("widget.html");
  assert.match(config, /widget:\s*"widget\.html"/);
  assert.match(html, /type="module" src="\.\/widget\.js"/);
  assert.match(html, /\.\/widget\.css/);
});

test("native widget payload is shared through Rust state", async () => {
  const source = await read("src-tauri/src/lib.rs");
  assert.match(source, /get_widget_data/);
  assert.match(source, /HashMap<String, WidgetPayload>/);
  assert.match(source, /open_widget_window/);
});

test("desktop scaffold has a Tauri v2 app configuration and icon", async () => {
  const config = JSON.parse(await read("src-tauri/tauri.conf.json"));
  assert.equal(config.productName, "GlassDock Widgets");
  assert.equal(config.build.devUrl, "http://127.0.0.1:1420");
  assert.deepEqual(config.bundle.icon, ["icons/icon.ico"]);
  assert.match(await read("src-tauri/src/lib.rs"), /tauri::Builder::default/);
  await access(new URL("../src-tauri/icons/icon.ico", import.meta.url));
});