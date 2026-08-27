document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  const filterBar = document.getElementById("filterBar");
  const toast = document.getElementById("toast");

  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
  let activeCategory = "All";

  function money(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  function renderFilters() {
    filterBar.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "chip";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", cat === activeCategory);
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderGrid();
      });
      filterBar.appendChild(btn);
    });
  }

  function placeholderIcon() {
    return `<svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6" />
    </svg>`;
  }

  function renderGrid() {
    const items = PRODUCTS.filter(p => activeCategory === "All" || p.category === activeCategory);
    grid.innerHTML = "";

    const itemCount = document.getElementById("itemCount");
    if (itemCount) {
      itemCount.textContent = `${items.length} piece${items.length === 1 ? "" : "s"}`;
    }

    if (items.length === 0) {
      grid.innerHTML = `<p class="empty-state">Nothing here yet — check back soon.</p>`;
      return;
    }

    items.forEach(p => {
      const card = document.createElement("article");
      card.className = "card";

      const thumbContent = p.image
        ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.parentElement.innerHTML = this.parentElement.dataset.fallback">`
        : placeholderIcon();

      card.innerHTML = `
        <div class="thumb" data-fallback='${placeholderIcon()}'>
          ${thumbContent}
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
          <span class="stamp">Hand<br>made</span>
        </div>
        <div class="card-body">
          <p class="cat">${p.category}</p>
          <h3>${p.name}</h3>
          <p class="desc">${p.description}</p>
          <div class="card-footer">
            <span class="price">${money(p.price)}</span>
            <button class="buy-btn" data-id="${p.id}">Buy now</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".buy-btn");
    if (!btn) return;
    const product = PRODUCTS.find(p => p.id === btn.dataset.id);
    if (!product) return;

    if (!product.buyLink || product.buyLink === "#") {
      showToast(`Payment link not set up yet for "${product.name}" — add a Razorpay link in products.js`);
      return;
    }
    window.open(product.buyLink, "_blank", "noopener");
  });

  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  renderFilters();
  renderGrid();
});
