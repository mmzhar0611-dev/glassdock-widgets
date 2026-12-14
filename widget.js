(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const invoke = window.__TAURI__?.core?.invoke;
  const currentWindow = window.__TAURI__?.window?.getCurrentWindow?.();
  const widgetId = (currentWindow?.label || "").replace(/^widget-/, "");
  const storageKey = "glassdock-demo-v1";
  let intervalId = 0;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  function readWidget() {
    try {
      const state = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return Array.isArray(state.widgets) ? state.widgets.find((item) => item.id === widgetId) : null;
    } catch (error) {
      console.warn("GlassDock: widget state could not be read.", error);
      return null;
    }
  }

  function updateClock() {
    const now = new Date();
    const time = $("#floating-clock-time");
    const date = $("#floating-clock-date");
    if (time) time.textContent = new Intl.DateTimeFormat(undefined, {hour:"2-digit",minute:"2-digit"}).format(now);
    if (date) date.textContent = new Intl.DateTimeFormat("ru-RU", {weekday:"long",day:"numeric",month:"long"}).format(now);
  }

  async function updateSystem() {
    if (typeof invoke !== "function") return;
    try {
      const stats = await invoke("get_system_stats");
      const cpu = Math.min(100, Math.max(0, Number(stats.cpu_usage) || 0));
      const used = Math.max(0, Number(stats.used_memory_gb) || 0);
      const total = Math.max(0, Number(stats.total_memory_gb) || 0);
      const pct = total > 0 ? Math.min(100, used / total * 100) : 0;
      if ($("#floating-cpu")) $("#floating-cpu").textContent = Math.round(cpu) + "%";
      if ($("#floating-ram")) $("#floating-ram").textContent = used.toFixed(1) + " GB";
      if ($("#floating-cpu-bar")) $("#floating-cpu-bar").style.width = cpu + "%";
      if ($("#floating-ram-bar")) $("#floating-ram-bar").style.width = pct + "%";
      if ($("#widget-status")) $("#widget-status").textContent = "LIVE · " + total.toFixed(1) + " GB RAM";
    } catch (error) {
      console.warn("GlassDock: telemetry unavailable", error);
      if ($("#widget-status")) $("#widget-status").textContent = "TELEMETRY UNAVAILABLE";
    }
  }

  function render() {
    const content = $("#widget-content");
    if (!content) return;
    const widget = readWidget();
    if (!widget) {
      $("#widget-kicker").textContent = "WIDGET / NOT FOUND";
      content.innerHTML = '<div class="error">Виджет не найден. Открой главное окно и закрепи его ещё раз.</div>';
      return;
    }

    if (widget.type === "clock") {
      $("#widget-kicker").textContent = "CLOCK / LOCAL TIME";
      content.innerHTML = '<div class="clock-label">ТВОЁ ЛОКАЛЬНОЕ ВРЕМЯ</div><div class="clock-time" id="floating-clock-time">--:--</div><div class="clock-date" id="floating-clock-date"></div>';
      updateClock();
      intervalId = window.setInterval(updateClock, 1000);
      return;
    }

    if (widget.type === "system") {
      $("#widget-kicker").textContent = "SYSTEM / LIVE TELEMETRY";
      content.innerHTML = '<div class="system-label">СОСТОЯНИЕ КОМПЬЮТЕРА</div><div class="system-grid"><div class="metric"><small>CPU LOAD</small><strong id="floating-cpu">--%</strong><div class="bar"><i id="floating-cpu-bar" style="width:0%"></i></div></div><div class="metric"><small>MEMORY USED</small><strong id="floating-ram">-- GB</strong><div class="bar"><i id="floating-ram-bar" style="width:0%"></i></div></div></div>';
      updateSystem();
      intervalId = window.setInterval(updateSystem, 2000);
      return;
    }

    $("#widget-kicker").textContent = "PERSONAL / WIDGET";
    if (widget.type === "tasks") {
      const items = Array.isArray(widget.items) ? widget.items : [];
      content.innerHTML = '<div class="custom-label">TODAY / TASKS</div><div class="custom-title">' + escapeHtml(widget.title || "На сегодня") + '</div><div class="task-list">' + items.map((item) => '<div>• ' + escapeHtml(item) + '</div>').join("") + '</div>';
      return;
    }
    const title = widget.title || (widget.type === "notes" ? "Быстрые заметки" : "Мой виджет");
    const body = widget.type === "notes" ? widget.text : widget.text;
    content.innerHTML = '<div class="custom-label">PERSONAL WIDGET</div><div class="custom-title" style="--widget-accent:' + escapeHtml(widget.color || "#a596ff") + '">' + escapeHtml(title) + '</div><div class="custom-content">' + escapeHtml(body || "Открой главное окно, чтобы добавить содержимое.") + '</div><div class="status-line">НАСТРОЙКИ ХРАНЯТСЯ ЛОКАЛЬНО</div>';
  }

  $("#close-widget")?.addEventListener("click", async () => {
    if (typeof invoke === "function") {
      try { await invoke("close_widget_window", {widgetId}); }
      catch (error) { console.error("GlassDock: could not close widget window.", error); }
    } else if (currentWindow?.close) {
      await currentWindow.close();
    }
  });

  render();
  window.addEventListener("beforeunload", () => window.clearInterval(intervalId), {once:true});
})();