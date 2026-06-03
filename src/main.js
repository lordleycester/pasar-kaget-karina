import { categories, items, shopOwner } from "./items.js";

const state = {
  activeCategory: "All",
  query: "",
  showAvailableOnly: false,
};

const statusRank = {
  Available: 1,
  Reserved: 2,
  Sold: 3,
};

const formatPrice = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const byId = (id) => document.getElementById(id);

function itemMatchesSearch(item, query) {
  if (!query) return true;

  return [item.title, item.description, item.category, item.condition, item.notes]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

function getFilteredItems() {
  const normalizedQuery = state.query.trim().toLowerCase();

  return items
    .filter((item) => state.activeCategory === "All" || item.category === state.activeCategory)
    .filter((item) => !state.showAvailableOnly || item.status === "Available")
    .filter((item) => itemMatchesSearch(item, normalizedQuery))
    .sort((a, b) => statusRank[a.status] - statusRank[b.status] || a.price - b.price);
}

function createItemCard(item) {
  const card = document.createElement("article");
  card.className = `item-card ${item.status.toLowerCase()}`;

  const inquireHref = `${shopOwner.contactHref}%20${encodeURIComponent(item.title)}`;

  card.innerHTML = `
    <div class="image-wrap">
      <img src="${item.photos[0]}" alt="${item.title}" />
      <span class="status ${item.status.toLowerCase()}">${item.status}</span>
    </div>
    <div class="item-body">
      <div class="item-meta">
        <span>${item.category}</span>
        <span>${item.condition}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <p class="notes">${item.notes}</p>
      <div class="item-footer">
        <strong>${formatPrice(item.price)}</strong>
        <a href="${inquireHref}" target="_blank" rel="noreferrer">Inquire</a>
      </div>
    </div>
  `;

  return card;
}

function renderCategories() {
  const categoryList = byId("categories");
  categoryList.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = category === state.activeCategory ? "chip active" : "chip";
    button.setAttribute("aria-pressed", String(category === state.activeCategory));
    button.textContent = category;
    button.addEventListener("click", () => {
      state.activeCategory = category;
      render();
    });
    categoryList.append(button);
  });
}

function renderItems() {
  const filteredItems = getFilteredItems();
  const itemGrid = byId("item-grid");
  const emptyState = byId("empty-state");

  byId("result-count").textContent = `${filteredItems.length} item${filteredItems.length === 1 ? "" : "s"} found`;
  itemGrid.innerHTML = "";
  filteredItems.forEach((item) => itemGrid.append(createItemCard(item)));
  emptyState.hidden = filteredItems.length > 0;
}

function render() {
  renderCategories();
  renderItems();
}

function hydrateOwnerDetails() {
  byId("brand-name").textContent = `${shopOwner.name}'s Pasar Kaget`;
  byId("pickup-note").textContent = shopOwner.pickupNote;

  [byId("nav-contact"), byId("hero-contact")].forEach((link) => {
    link.href = shopOwner.contactHref;
  });
}

function bindControls() {
  byId("search").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderItems();
  });

  byId("available-only").addEventListener("change", (event) => {
    state.showAvailableOnly = event.target.checked;
    renderItems();
  });
}

hydrateOwnerDetails();
bindControls();
render();
