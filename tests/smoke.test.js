import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("browser preview includes the widget studio and local editor", async () => {
  const html = await read("index.html");
  assert.match(html, /GlassDock Widgets/);
  assert.match(html, /Добавить виджет/);
  assert.match(html, /Создать свой виджет/);
  assert.match(html, /localStorage/);
});

test("desktop scaffold has a Tauri v2 app configuration", async () => {
  const config = JSON.parse(await read("src-tauri/tauri.conf.json"));
  assert.equal(config.productName, "GlassDock Widgets");
  assert.equal(config.build.devUrl, "http://127.0.0.1:1420");
  assert.match(await read("src-tauri/src/lib.rs"), /tauri::Builder::default/);
});