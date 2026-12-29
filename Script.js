/*
 APX DIRECTORY — EDIT YOUR DIRECTORY DATA IN THIS FILE ONLY.
 Only public, non-explicit, safe-to-share destinations.
*/
const DIRECTORY_ITEMS = [
  { id: "royalsellx", title: "RoyalSellX", description: "Public channel.", category: "Community", url: "https://t.me/RoyalSellX", verified: true },
  { id: "ithalukal", title: "Ithalukal", description: "Public channel.", category: "News", url: "https://t.me/ithalukal/2992", verified: true },
  { id: "addlist", title: "Resource List", description: "Public Telegram list.", category: "Community", url: "https://t.me/addlist/l730rOr-lVYxZjJl", verified: true }
];

const CATEGORIES = [
  { name: "Education", icon: "▤", tint: "blue", description: "Learning and study resources" },
  { name: "Technology", icon: "⌘", tint: "purple", description: "Tech news and communities" },
  { name: "News", icon: "▣", tint: "orange", description: "Public news and updates" },
  { name: "Community", icon: "♧", tint: "green", description: "General public communities" }
];

const $ = (selector) => document.querySelector(selector);
let activeCategory = "All";
let searchTerm = "";

function validTelegramUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["t.me", "www.t.me", "telegram.me", "www.telegram.me"].includes(url.hostname);
  } catch { return false; }
}

function getSafeItems() {
  return DIRECTORY_ITEMS.filter(item =>
    item && item.verified === true &&
    typeof item.title === "string" && item.title.trim() &&
    typeof item.description === "string" &&
    CATEGORIES.some(category => category.name === item.category) &&
    validTelegramUrl(item.url)
  );
}

function renderCategories(items) {
  const counts = Object.fromEntries(CATEGORIES.map(c => [c.name, items.filter(i => i.category === c.name).length]));
  $("#categoryGrid").innerHTML = CATEGORIES.map(c => `
    <button class="category-card ${activeCategory === c.name ? "chosen" : ""}" data-category="${c.name}">
      <span class="category-icon">${c.icon}</span>
      <span><strong>${c.name}</strong><small>${counts[c.name]} resources</small></span>
    </button>`).join("");
  $("#categoryGrid").querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = activeCategory === button.dataset.category ? "All" : button.dataset.category;
      render();
    });
  });
}

function renderResources(items) {
  const filtered = items.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm);
  });
  $("#listingHeading").textContent = activeCategory === "All" ? "Popular resources" : activeCategory + " resources";
  $("#resourceGrid").innerHTML = filtered.map(item => `
    <article class="resource-card">
      <div class="resource-top"><div class="resource-symbol">${item.title.trim().charAt(0).toUpperCase()}</div><span class="verified">✓ VERIFIED</span></div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="resource-bottom"><span class="resource-category">${escapeHTML(item.category)}</span><a class="open-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Open resource ↗</a></div>
    </article>`).join("");
  $("#emptyState").hidden = filtered.length !== 0;
  $("#resourceCount").textContent = `${items.length} ${items.length === 1 ? "resource" : "resources"}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function render() {
  const items = getSafeItems();
  renderCategories(items);
  renderResources(items);
}
$("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderResources(getSafeItems());
});
$("#clearFilter").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  $("#searchInput").value = "";
  render();
});
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});
$("#menuToggle").addEventListener("click", () => {
  document.querySelector("#browse").scrollIntoView({ behavior: "smooth" });
});
$("#mobileSearch").addEventListener("click", () => {
  $("#searchInput").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$("#year").textContent = new Date().getFullYear();
render();
