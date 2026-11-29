// ЦенаСкаут — demo web app (Liquid Glass)
// All API keys live in .env on the backend — never here.

const DEMO_PRICES = [
  { name: "Молоко 1 л", meta: "Простоквашино", price: "68 ₽", store: "Пятёрочка" },
  { name: "Хлеб белый", meta: "Нарезной", price: "42 ₽", store: "Магнит" },
  { name: "Яйца С1 10 шт", meta: "Деревенские", price: "89 ₽", store: "Лента" },
  { name: "Масло 82,5% 180 г", meta: "Простоквашино", price: "129 ₽", store: "Перекрёсток" },
  { name: "Гречка 900 г", meta: "Увелка", price: "78 ₽", store: "Дикси" },
];

function renderPrices() {
  const list = document.getElementById("priceList");
  if (!list) return;
  list.innerHTML = DEMO_PRICES.map(
    (p) => `
    <div class="price-row">
      <div>
        <div class="name">${p.name}</div>
        <div class="meta">${p.meta}</div>
      </div>
      <div>
        <div class="best">${p.price}</div>
        <div class="store">${p.store}</div>
      </div>
    </div>`
  ).join("");
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

document.getElementById("btnScan")?.addEventListener("click", () => openModal("scanModal"));
document.getElementById("btnCloseScan")?.addEventListener("click", () => closeModal("scanModal"));
document.querySelector(".modal-backdrop")?.addEventListener("click", () => closeModal("scanModal"));

document.getElementById("btnSimulate")?.addEventListener("click", () => {
  const btn = document.getElementById("btnSimulate");
  btn.textContent = "Распознаём…";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Готово · 12 позиций";
    setTimeout(() => {
      closeModal("scanModal");
      btn.textContent = "Симулировать распознавание";
      btn.disabled = false;
      alert("Демо: чек распознан. В проде данные уйдут в backend.");
    }, 600);
  }, 1400);
});

document.getElementById("btnPremium")?.addEventListener("click", () => {
  alert("Premium: 299 ₽/мес. Платежи — ЮKassa (ключ в .env).");
});

document.getElementById("btnCompare")?.addEventListener("click", () => {
  document.getElementById("prices")?.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("btnMenu")?.addEventListener("click", () => {
  alert("Умное меню — Premium. Генерация на backend.");
});

renderPrices();
