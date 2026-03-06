// ----- Static demo catalog of lab consumables ---------------------------------

const CATALOG = [
  {
    id: "petri-90mm-ps",
    name: "Petri dish, 90 mm, polystyrene, sterile, vented lid",
    category: "Petri dishes",
    description: "Standard 90 mm tissue-culture treated polystyrene petri dish for microbiology and cell culture.",
    tags: ["petri", "dish", "plate", "culture", "90mm", "sterile"],
    vendors: [
      {
        id: "vendor-sigma",
        name: "Sigma-Aldrich (MilliporeSigma)",
        sku: "P5670",
        pricePerUnit: 0.38,
        unit: "dish",
        packInfo: "20 / sleeve, 500 / case",
        url: "https://www.sigmaaldrich.com/",
      },
      {
        id: "vendor-fisher",
        name: "Fisher Scientific",
        sku: "FB0875713",
        pricePerUnit: 0.34,
        unit: "dish",
        packInfo: "25 / sleeve, 500 / case",
        url: "https://www.fishersci.com/",
      },
      {
        id: "vendor-vwr",
        name: "VWR",
        sku: "25382-094",
        pricePerUnit: 0.31,
        unit: "dish",
        packInfo: "20 / sleeve, 500 / case",
        url: "https://us.vwr.com/",
      },
    ],
  },
  {
    id: "petri-60mm-ps",
    name: "Petri dish, 60 mm, polystyrene, sterile",
    category: "Petri dishes",
    description: "Small-format 60 mm petri dish for low-volume cultures and screening.",
    tags: ["petri", "dish", "plate", "culture", "60mm", "sterile"],
    vendors: [
      {
        id: "vendor-corning",
        name: "Corning",
        sku: "430166",
        pricePerUnit: 0.29,
        unit: "dish",
        packInfo: "20 / sleeve, 500 / case",
        url: "https://ecatalog.corning.com/",
      },
      {
        id: "vendor-fisher",
        name: "Fisher Scientific",
        sku: "07-000-002",
        pricePerUnit: 0.27,
        unit: "dish",
        packInfo: "20 / sleeve, 500 / case",
        url: "https://www.fishersci.com/",
      },
    ],
  },
  {
    id: "serological-10ml",
    name: "Serological pipette, 10 mL, individually wrapped, sterile",
    category: "Serological pipettes",
    description: "Standard 10 mL serological pipette, polystyrene, sterile, individually wrapped.",
    tags: ["serological", "pipette", "10ml", "tissue", "culture", "transfer"],
    vendors: [
      {
        id: "vendor-thermo",
        name: "Thermo Scientific",
        sku: "170355",
        pricePerUnit: 0.41,
        unit: "pipette",
        packInfo: "50 / pack, 200 / case",
        url: "https://www.thermofisher.com/",
      },
      {
        id: "vendor-vwr",
        name: "VWR",
        sku: "89130-898",
        pricePerUnit: 0.36,
        unit: "pipette",
        packInfo: "50 / pack, 200 / case",
        url: "https://us.vwr.com/",
      },
      {
        id: "vendor-sarstedt",
        name: "Sarstedt",
        sku: "86.1254.001",
        pricePerUnit: 0.39,
        unit: "pipette",
        packInfo: "50 / pack, 500 / case",
        url: "https://www.sarstedt.com/",
      },
    ],
  },
  {
    id: "serological-25ml",
    name: "Serological pipette, 25 mL, individually wrapped, sterile",
    category: "Serological pipettes",
    description: "Large-volume 25 mL serological pipette, ideal for media transfers.",
    tags: ["serological", "pipette", "25ml", "media", "transfer"],
    vendors: [
      {
        id: "vendor-thermo",
        name: "Thermo Scientific",
        sku: "170356",
        pricePerUnit: 0.52,
        unit: "pipette",
        packInfo: "50 / pack, 200 / case",
        url: "https://www.thermofisher.com/",
      },
      {
        id: "vendor-falcon",
        name: "Falcon (Corning)",
        sku: "357543",
        pricePerUnit: 0.49,
        unit: "pipette",
        packInfo: "50 / pack, 200 / case",
        url: "https://ecatalog.corning.com/",
      },
    ],
  },
  {
    id: "microtube-1-5ml",
    name: "Microcentrifuge tube, 1.5 mL, snap-cap, sterile",
    category: "Microcentrifuge tubes",
    description: "1.5 mL polypropylene microcentrifuge tube, DNase/RNase free, snap-cap.",
    tags: ["microcentrifuge", "tube", "1.5ml", "eppendorf", "pp", "snap"],
    vendors: [
      {
        id: "vendor-eppendorf",
        name: "Eppendorf",
        sku: "022363204",
        pricePerUnit: 0.09,
        unit: "tube",
        packInfo: "500 / bag",
        url: "https://online-shop.eppendorf.us/",
      },
      {
        id: "vendor-fisher",
        name: "Fisherbrand",
        sku: "05-408-129",
        pricePerUnit: 0.06,
        unit: "tube",
        packInfo: "500 / pack",
        url: "https://www.fishersci.com/",
      },
      {
        id: "vendor-vwr",
        name: "VWR",
        sku: "87003-294",
        pricePerUnit: 0.05,
        unit: "tube",
        packInfo: "500 / bag",
        url: "https://us.vwr.com/",
      },
    ],
  },
  {
    id: "microtube-2-0ml",
    name: "Microcentrifuge tube, 2.0 mL, screw-cap, sterile",
    category: "Microcentrifuge tubes",
    description: "2.0 mL screw-cap tube with O-ring, suitable for high-speed centrifugation and sample storage.",
    tags: ["microcentrifuge", "tube", "2.0ml", "screw", "storage"],
    vendors: [
      {
        id: "vendor-sarstedt",
        name: "Sarstedt",
        sku: "72.694.007",
        pricePerUnit: 0.16,
        unit: "tube",
        packInfo: "500 / case",
        url: "https://www.sarstedt.com/",
      },
      {
        id: "vendor-thermo",
        name: "Thermo Scientific",
        sku: "3752",
        pricePerUnit: 0.19,
        unit: "tube",
        packInfo: "500 / case",
        url: "https://www.thermofisher.com/",
      },
    ],
  },
];

// ----- Favorites persistence ---------------------------------------------------

const FAVORITES_STORAGE_KEY = "labscavengers_favorites_v1";

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return { categories: {} };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.categories) {
      return { categories: {} };
    }
    return { categories: parsed.categories };
  } catch (err) {
    console.warn("Could not read favorites from localStorage:", err);
    return { categories: {} };
  }
}

function saveFavorites(data) {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn("Could not save favorites to localStorage:", err);
  }
}

function favoriteKey(itemId, vendorId) {
  return `${itemId}::${vendorId}`;
}

function isFavorited(globalFavorites, key) {
  return Object.values(globalFavorites.categories).some((list) =>
    list.some((entry) => entry.key === key),
  );
}

function addFavorite(globalFavorites, categoryName, payload) {
  const trimmedCategory = categoryName.trim();
  if (!trimmedCategory) return globalFavorites;
  const categories = { ...globalFavorites.categories };
  const list = categories[trimmedCategory] ? [...categories[trimmedCategory]] : [];
  const exists = list.some((entry) => entry.key === payload.key);
  if (!exists) {
    list.push({
      ...payload,
      createdAt: new Date().toISOString(),
    });
  }
  categories[trimmedCategory] = list;
  const next = { categories };
  saveFavorites(next);
  return next;
}

function removeFavorite(globalFavorites, categoryName, key) {
  const categories = { ...globalFavorites.categories };
  const list = categories[categoryName];
  if (!list) return globalFavorites;
  const nextList = list.filter((entry) => entry.key !== key);
  if (nextList.length === 0) {
    delete categories[categoryName];
  } else {
    categories[categoryName] = nextList;
  }
  const next = { categories };
  saveFavorites(next);
  return next;
}

// ----- Search helpers ---------------------------------------------------------

function normalize(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function searchCatalog(query) {
  const q = normalize(query);
  if (!q) {
    return [];
  }
  const tokens = q.split(/\s+/).filter(Boolean);

  const results = [];
  for (const item of CATALOG) {
    const haystack = normalize(
      [
        item.name,
        item.category,
        item.description || "",
        ...(item.tags || []),
      ].join(" "),
    );

    const matches = tokens.every((token) => haystack.includes(token));
    if (!matches) continue;

    for (const vendor of item.vendors || []) {
      results.push({ item, vendor });
    }
  }

  results.sort((a, b) => a.vendor.pricePerUnit - b.vendor.pricePerUnit);
  return results;
}

// ----- Rendering --------------------------------------------------------------

function formatPrice(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "-";
  return `$${value.toFixed(2)}`;
}

function formatDate(isoString) {
  if (!isoString) return "";
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function renderResults(results, favoritesState) {
  const container = document.getElementById("results-container");
  const meta = document.getElementById("search-meta");
  const empty = document.getElementById("no-results");

  container.innerHTML = "";

  if (!results || results.length === 0) {
    meta.textContent = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;

  const uniqueItems = new Set(results.map((r) => r.item.id)).size;
  meta.textContent = `${results.length} vendor option${results.length !== 1 ? "s" : ""} across ${uniqueItems} item${
    uniqueItems !== 1 ? "s" : ""
  }. Sorted by price per unit.`;

  const fragment = document.createDocumentFragment();

  for (const { item, vendor } of results) {
    const card = document.createElement("article");
    card.className = "result-card";
    card.dataset.itemId = item.id;
    card.dataset.vendorId = vendor.id;

    const header = document.createElement("div");
    header.className = "result-header";

    const titleBlock = document.createElement("div");
    const itemName = document.createElement("div");
    itemName.className = "item-name";
    itemName.textContent = item.name;
    const vendorName = document.createElement("div");
    vendorName.className = "vendor-name";
    vendorName.textContent = vendor.name;
    titleBlock.appendChild(itemName);
    titleBlock.appendChild(vendorName);

    const chip = document.createElement("div");
    chip.className = "category-chip";
    chip.textContent = item.category;

    header.appendChild(titleBlock);
    header.appendChild(chip);

    const priceRow = document.createElement("div");
    priceRow.className = "price-row";
    const priceMain = document.createElement("span");
    priceMain.className = "price-main";
    priceMain.textContent = formatPrice(vendor.pricePerUnit);
    const priceUnit = document.createElement("span");
    priceUnit.className = "price-unit";
    priceUnit.textContent = `per ${vendor.unit}`;
    priceRow.appendChild(priceMain);
    priceRow.appendChild(priceUnit);

    const extraInfo = document.createElement("div");
    extraInfo.className = "price-unit";
    extraInfo.textContent = `${vendor.sku || "SKU N/A"} · ${vendor.packInfo || ""}`.trim();

    const tagsRow = document.createElement("div");
    tagsRow.className = "tags-row";
    for (const tag of item.tags || []) {
      const pill = document.createElement("span");
      pill.className = "tag-pill";
      pill.textContent = tag;
      tagsRow.appendChild(pill);
    }

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const visitLink = document.createElement("a");
    visitLink.className = "secondary-link";
    visitLink.href = vendor.url;
    visitLink.target = "_blank";
    visitLink.rel = "noopener noreferrer";
    visitLink.textContent = "Open vendor page";

    const visitIcon = document.createElement("span");
    visitIcon.textContent = "↗";
    visitLink.appendChild(visitIcon);

    const favButton = document.createElement("button");
    favButton.type = "button";
    favButton.className = "favorite-button";
    favButton.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12.1 4.53 12 4.42l-.1-.1a4.25 4.25 0 0 0-6.01.1 4.47 4.47 0 0 0 0 6.16l.1.1L12 20l6.01-9.32.1-.1a4.47 4.47 0 0 0 0-6.16 4.25 4.25 0 0 0-6.01-.1Z" />
      </svg>
      <span>Save to favorites</span>
    `;

    const key = favoriteKey(item.id, vendor.id);
    if (isFavorited(favoritesState, key)) {
      favButton.classList.add("is-favorited");
      favButton.querySelector("span").textContent = "In favorites";
    }

    favButton.addEventListener("click", () => {
      openFavoriteDialog({
        itemId: item.id,
        vendorId: vendor.id,
        itemName: item.name,
        vendorName: vendor.name,
        category: item.category,
        pricePerUnit: vendor.pricePerUnit,
        unit: vendor.unit,
        url: vendor.url,
        sku: vendor.sku,
        packInfo: vendor.packInfo,
      });
    });

    actions.appendChild(visitLink);
    actions.appendChild(favButton);

    card.appendChild(header);
    card.appendChild(priceRow);
    card.appendChild(extraInfo);
    card.appendChild(tagsRow);
    card.appendChild(actions);

    fragment.appendChild(card);
  }

  container.appendChild(fragment);
}

function renderFavoritesView(favoritesState) {
  const empty = document.getElementById("favorites-empty");
  const container = document.getElementById("favorites-categories");

  const categoryEntries = Object.entries(favoritesState.categories || {});
  if (categoryEntries.length === 0) {
    empty.hidden = false;
    container.hidden = true;
    container.innerHTML = "";
    return;
  }

  empty.hidden = true;
  container.hidden = false;
  container.innerHTML = "";

  const fragment = document.createDocumentFragment();

  for (const [categoryName, items] of categoryEntries) {
    if (!items || items.length === 0) continue;

    const block = document.createElement("section");
    block.className = "favorites-category-block";

    const header = document.createElement("div");
    header.className = "favorites-category-header";

    const title = document.createElement("div");
    title.className = "favorites-category-title";

    const h2 = document.createElement("h2");
    h2.textContent = categoryName;
    const count = document.createElement("div");
    count.className = "favorites-count";
    count.textContent = `${items.length} saved option${items.length !== 1 ? "s" : ""}`;

    title.appendChild(h2);
    title.appendChild(count);
    header.appendChild(title);

    block.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "favorites-items";

    for (const fav of items) {
      const card = document.createElement("article");
      card.className = "favorite-item-card";

      const main = document.createElement("div");
      main.className = "favorite-item-main";
      const name = document.createElement("div");
      name.className = "favorite-item-main-title";
      name.textContent = fav.itemName;
      const vendor = document.createElement("div");
      vendor.className = "favorite-vendor";
      vendor.textContent = `${fav.vendorName} · ${fav.sku || "SKU N/A"}`;
      main.appendChild(name);
      main.appendChild(vendor);

      const priceRow = document.createElement("div");
      priceRow.className = "favorite-price-row";
      const price = document.createElement("span");
      price.textContent = formatPrice(fav.pricePerUnit);
      const unit = document.createElement("span");
      unit.className = "price-unit";
      unit.textContent = `per ${fav.unit}`;
      priceRow.appendChild(price);
      priceRow.appendChild(unit);

      const pack = document.createElement("div");
      pack.className = "price-unit";
      pack.textContent = fav.packInfo || "";

      card.appendChild(main);
      card.appendChild(priceRow);
      card.appendChild(pack);

      if (fav.note) {
        const note = document.createElement("div");
        note.className = "favorite-note";
        note.textContent = fav.note;
        card.appendChild(note);
      }

      const metaRow = document.createElement("div");
      metaRow.className = "favorite-meta-row";

      const date = document.createElement("div");
      date.className = "favorite-date";
      const formatted = formatDate(fav.createdAt);
      date.textContent = formatted ? `Saved ${formatted}` : "";

      const actions = document.createElement("div");
      actions.className = "favorite-actions";

      const openLink = document.createElement("a");
      openLink.href = fav.url;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      openLink.className = "secondary-link";
      openLink.textContent = "Open vendor page";
      const icon = document.createElement("span");
      icon.textContent = "↗";
      openLink.appendChild(icon);

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "favorite-remove-button";
      removeButton.innerHTML = "Remove";

      removeButton.addEventListener("click", () => {
        const updated = removeFavorite(currentFavorites, categoryName, fav.key);
        currentFavorites = updated;
        renderFavoritesView(currentFavorites);
        refreshResultsFavoriteFlags();
      });

      actions.appendChild(openLink);
      actions.appendChild(removeButton);

      metaRow.appendChild(date);
      metaRow.appendChild(actions);

      card.appendChild(metaRow);
      grid.appendChild(card);
    }

    block.appendChild(grid);
    fragment.appendChild(block);
  }

  container.appendChild(fragment);
}

// ----- Favorite dialog --------------------------------------------------------

let pendingFavoritePayload = null;
let currentFavorites = loadFavorites();

function populateFavoriteDialogCategories() {
  const datalist = document.getElementById("favorite-category-datalist");
  datalist.innerHTML = "";
  const names = Object.keys(currentFavorites.categories || {}).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" }),
  );
  for (const name of names) {
    const option = document.createElement("option");
    option.value = name;
    datalist.appendChild(option);
  }
}

function openFavoriteDialog(payload) {
  pendingFavoritePayload = payload;
  const dialog = document.getElementById("favorite-dialog");
  const summary = document.getElementById("favorite-item-summary");
  const categoryInput = document.getElementById("favorite-category-input");
  const noteInput = document.getElementById("favorite-note-input");

  summary.textContent = `${payload.itemName} · ${payload.vendorName} (${formatPrice(
    payload.pricePerUnit,
  )} per ${payload.unit})`;
  noteInput.value = "";

  populateFavoriteDialogCategories();

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  setTimeout(() => categoryInput.focus(), 10);
}

function closeFavoriteDialog() {
  const dialog = document.getElementById("favorite-dialog");
  if (dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
  pendingFavoritePayload = null;
}

function refreshResultsFavoriteFlags() {
  const cards = document.querySelectorAll(".result-card");
  for (const card of cards) {
    const itemId = card.dataset.itemId;
    const vendorId = card.dataset.vendorId;
    const key = favoriteKey(itemId, vendorId);
    const button = card.querySelector(".favorite-button");
    if (!button) continue;
    const label = button.querySelector("span");
    if (isFavorited(currentFavorites, key)) {
      button.classList.add("is-favorited");
      if (label) label.textContent = "In favorites";
    } else {
      button.classList.remove("is-favorited");
      if (label) label.textContent = "Save to favorites";
    }
  }
}

// ----- Navigation -------------------------------------------------------------

function switchView(target) {
  const searchView = document.getElementById("search-view");
  const favoritesView = document.getElementById("favorites-view");
  const navSearch = document.getElementById("nav-search");
  const navFavorites = document.getElementById("nav-favorites");

  if (target === "favorites") {
    searchView.classList.remove("view-active");
    searchView.hidden = true;
    favoritesView.classList.add("view-active");
    favoritesView.hidden = false;
    navFavorites.classList.add("nav-button-active");
    navSearch.classList.remove("nav-button-active");
    renderFavoritesView(currentFavorites);
  } else {
    favoritesView.classList.remove("view-active");
    favoritesView.hidden = true;
    searchView.classList.add("view-active");
    searchView.hidden = false;
    navSearch.classList.add("nav-button-active");
    navFavorites.classList.remove("nav-button-active");
  }
}

// ----- Initialization ---------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const navSearch = document.getElementById("nav-search");
  const navFavorites = document.getElementById("nav-favorites");
  const favoriteForm = document.getElementById("favorite-form");
  const favoriteCancelButton = document.getElementById("favorite-cancel-button");

  navSearch.addEventListener("click", () => switchView("search"));
  navFavorites.addEventListener("click", () => switchView("favorites"));

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value || "";
    const results = searchCatalog(query);
    renderResults(results, currentFavorites);
  });

  favoriteCancelButton.addEventListener("click", () => {
    closeFavoriteDialog();
  });

  favoriteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!pendingFavoritePayload) {
      closeFavoriteDialog();
      return;
    }
    const categoryInput = document.getElementById("favorite-category-input");
    const noteInput = document.getElementById("favorite-note-input");
    const categoryName = categoryInput.value;
    const note = noteInput.value.trim() || "";
    const key = favoriteKey(pendingFavoritePayload.itemId, pendingFavoritePayload.vendorId);

    const payload = {
      key,
      ...pendingFavoritePayload,
      note,
    };

    currentFavorites = addFavorite(currentFavorites, categoryName, payload);
    closeFavoriteDialog();
    refreshResultsFavoriteFlags();
  });

  const dialog = document.getElementById("favorite-dialog");
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeFavoriteDialog();
    }
  });

  const sampleQuery = "petri";
  searchInput.value = sampleQuery;
  const initialResults = searchCatalog(sampleQuery);
  renderResults(initialResults, currentFavorites);
});

