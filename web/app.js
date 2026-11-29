/**
 * ЦенаСкаут — веб-приложение (демо)
 * Ключи API только на backend / в .env — не здесь.
 */

const STORAGE_KEY = "cenascout_list_v1";

const DEMO_PRICES = [
  { name: "Молоко 1 л", meta: "Простоквашино", price: 68, store: "Пятёрочка" },
  { name: "Хлеб белый", meta: "Нарезной", price: 42, store: "Магнит" },
  { name: "Яйца С1 10 шт", meta: "Деревенские", price: 89, store: "Лента" },
  { name: "Масло 82,5% 180 г", meta: "Простоквашино", price: 129, store: "Перекрёсток" },
  { name: "Гречка 900 г", meta: "Увелка", price: 78, store: "Дикси" },
  { name: "Рис 800 г", meta: "Агро-Альянс", price: 95, store: "Пятёрочка" },
  { name: "Курица охл. 1 кг", meta: "Петелинка", price: 249, store: "Лента" },
  { name: "Сыр Российский 200 г", meta: "Вкуснотеево", price: 159, store: "Магнит" },
];

const BUDGET = [
  { label: "Продукты", spent: 4200, limit: 6000 },
  { label: "Бытовая химия", spent: 890, limit: 2500 },
  { label: "Прочее", spent: 1120, limit: 3000 },
];

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return [...document.querySelectorAll(sel)]; }

function toast(msg, ms = 2200) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, ms);
}

function formatMoney(n) {
  return n.toLocaleString("ru-RU") + " ₽";
}

let list = loadList();

function loadList() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

function saveList() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  updateListCount();
}

function updateListCount() {
  const el = $("#listCount");
  if (el) el.textContent = list.length + " товар" + plural(list.length);
}

function plural(n) {
  const m = n % 10, t = n % 100;
  if (m === 1 && t !== 11) return "";
  if (m >= 2 && m <= 4 && (t < 12 || t > 14)) return "а";
  return "ов";
}

function initDashboard() {
  const now = new Date();
  const months = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
  const label = $("#todayLabel");
  if (label) label.textContent = "Сегодня · " + now.getDate() + " " + months[now.getMonth()];
  requestAnimationFrame(() => {
    const fill = $("#progressFill");
    if (fill) fill.style.width = "62%";
  });
}

function renderPrices(filter = "") {
  const listEl = $("#priceList");
  if (!listEl) return;
  const q = filter.trim().toLowerCase();
  const items = DEMO_PRICES.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.meta.toLowerCase().includes(q) || p.store.toLowerCase().includes(q)
  );
  listEl.innerHTML = items.map((p, i) => `
    <div class="price-row" style="animation-delay:${i * 0.04}s">
      <div>
        <div class="name">${escapeHtml(p.name)}</div>
        <div class="meta">${escapeHtml(p.meta)}</div>
      </div>
      <div style="display:flex;align-items:center">
        <div>
          <div class="best">${formatMoney(p.price)}</div>
          <div class="store">${escapeHtml(p.store)}</div>
        </div>
        <button type="button" class="add-btn" data-add="${escapeHtml(p.name)}" title="В список">+</button>
      </div>
    </div>`).join("");
  listEl.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToList(btn.getAttribute("data-add"));
      toast("Добавлено в список");
    });
  });
}

function escapeHtml(s) {
  return String(s).replace(/&/g,"&").replace(/</g,"<").replace(/>/g,">").replace(/"/g,""");
}

function renderBudget() {
  const grid = $("#budgetGrid");
  if (!grid) return;
  grid.innerHTML = BUDGET.map((b) => `
    <div class="budget-item">
      <span class="b-label">${escapeHtml(b.label)}</span>
      <div class="b-bar"><div data-w="${Math.round((b.spent / b.limit) * 100)}"></div></div>
      <span class="b-val">${formatMoney(b.spent)}</span>
    </div>`).join("");
  requestAnimationFrame(() => {
    grid.querySelectorAll("[data-w]").forEach((bar) => {
      bar.style.width = bar.getAttribute("data-w") + "%";
    });
  });
}

function renderList() {
  const ul = $("#shopList");
  const empty = $("#listEmpty");
  if (!ul) return;
  ul.innerHTML = list.map((item, i) => `
    <li class="shop-item ${item.done ? "done" : "}" data-i="${i}">
      <button type="button" class="shop-check" data-toggle="${i}">✓</button>
      <span class="shop-text">${escapeHtml(item.text)}</span>
      <button type="button" class="shop-del" data-del="${i}" aria-label="Удалить">×</button>
    </li>`).join("");
  if (empty) empty.hidden = list.length > 0;
  ul.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = +btn.getAttribute("data-toggle");
      list[i].done = !list[i].done;
      saveList(); renderList();
    });
  });
  ul.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      list.splice(+btn.getAttribute("data-del"), 1);
      saveList(); renderList();
    });
  });
}

function addToList(text) {
  const t = text.trim();
  if (!t) return;
  list.push({ text: t, done: false });
  saveList(); renderList();
}

function initTabs() {
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const id = tab.dataset.tab;
      $$(".panel").forEach((p) => { p.hidden = p.id !== "panel-" + id; });
    });
  });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

function initEvents() {
  $("#btnScan")?.addEventListener("click", () => openModal("scanModal"));
  $$("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.getAttribute("data-close")));
  });
  $("#btnSimulate")?.addEventListener("click", () => {
    const btn = $("#btnSimulate");
    const status = $("#scanStatus");
    btn.disabled = true;
    btn.textContent = "Распознаём…";
    if (status) status.textContent = "Читаем позиции…";
    setTimeout(() => {
      ["Молоко 1 л", "Хлеб белый", "Яйца С1 10 шт"].forEach(addToList);
      btn.textContent = "Готово · 3 позиции";
      if (status) status.textContent = "Чек распознан";
      setTimeout(() => {
        closeModal("scanModal");
        btn.textContent = "Симулировать распознавание";
        btn.disabled = false;
        if (status) status.textContent = "Наведите камеру на чек";
        $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "list"));
        $$(".panel").forEach((p) => { p.hidden = p.id !== "panel-list"; });
        toast("Чек добавлен в список");
      }, 700);
    }, 1400);
  });
  $("#btnPremium")?.addEventListener("click", () => toast("Premium 299 ₽/мес — ЮKassa (ключ в .env)"));
  $("#btnMenu")?.addEventListener("click", () => toast("Умное меню — функция Premium"));
  $("#btnList")?.addEventListener("click", () => {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "list"));
    $$(".panel").forEach((p) => { p.hidden = p.id !== "panel-list"; });
  });
  $("#btnRefreshPrices")?.addEventListener("click", () => {
    renderPrices($("#priceSearch")?.value || "");
    toast("Цены обновлены (демо)");
  });
  $("#priceSearch")?.addEventListener("input", (e) => renderPrices(e.target.value));
  $("#addForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#listInput");
    if (!input) return;
    addToList(input.value);
    input.value = "";
    toast("Добавлено");
  });
  $("#btnClearList")?.addEventListener("click", () => {
    if (!list.length) return;
    list = [];
    saveList(); renderList();
    toast("Список очищен");
  });
  $("#btnEditBudget")?.addEventListener("click", () => toast("Редактирование лимитов — в полном приложении"));
}

initDashboard();
renderPrices();
renderBudget();
renderList();
updateListCount();
initTabs();
initEvents();
