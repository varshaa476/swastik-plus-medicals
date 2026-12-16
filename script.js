const SHOP_INFO = {
  name: "Swastik Plus Medicals",
  whatsapp: "919876543210",
  phoneDisplay: "+91 98765 43210",
  timings: "Mon–Sun, 8:00 AM – 10:00 PM",
  address: "Chitradurga, Karnataka",
  license: "Update with real license no."
};

const API_URL = "http://localhost:8080/api/items";

let inventory = [
  {
    name: "Prescription Medicines",
    category: "Medicines",
    desc: "BP, diabetes, thyroid, antibiotics, and regular clinic prescriptions (valid Rx required)."
  },
  {
    name: "Fever, Cold & Pain Relief",
    category: "OTC",
    desc: "Common tablets, syrups, balms, lozenges, and steam inhalers."
  },
  {
    name: "First Aid & Surgical",
    category: "Surgical",
    desc: "Bandages, cotton, antiseptic liquids, crepe wraps, masks, and gloves."
  },
  {
    name: "Baby & Mother Care",
    category: "Baby Care",
    desc: "Diapers, wipes, baby soap, feeding bottles, and nutrition powders."
  },
  {
    name: "BP Monitor & Glucometer",
    category: "Devices",
    desc: "Digital blood pressure cuffs, sugar testing meters, lancets, and strips."
  },
  {
    name: "Vitamins & ORS Hydration",
    category: "Wellness",
    desc: "Multivitamins, calcium, iron supplements, protein drinks, and electrolyte packs."
  },
  {
    name: "Skin & Personal Care",
    category: "Wellness",
    desc: "Medicated soaps, antifungal creams, sunscreens, and oral care."
  },
  {
    name: "Ayurvedic & Herbal",
    category: "OTC",
    desc: "Cough syrups, digestive tonics, joint oils, and immunity drops."
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me{SHOP_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
}

document.getElementById("shopName").textContent = SHOP_INFO.name;
document.getElementById("footerShopName").textContent = SHOP_INFO.name;
document.getElementById("shopTimings").textContent = SHOP_INFO.timings;
document.getElementById("shopAddress").textContent = SHOP_INFO.address;
document.getElementById("shopPhone").textContent = SHOP_INFO.phoneDisplay;
document.getElementById("shopLicense").textContent = SHOP_INFO.license;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("heroWaBtn").href = buildWhatsAppUrl(
  `Hello ${SHOP_INFO.name}, I want to check medicine availability.`
);
document.getElementById("heroCallBtn").href = `tel:+${SHOP_INFO.whatsapp}`;

let activeCategory = "All";

const chipsEl = document.getElementById("categoryChips");
const gridEl = document.getElementById("itemGrid");
const searchEl = document.getElementById("searchInput");

function getCategories() {
  return ["All", ...new Set(inventory.map((item) => item.category))];
}

function renderChips() {
  chipsEl.innerHTML = "";
  getCategories().forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = cat === activeCategory ? "chip active" : "chip";
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderChips();
      renderItems();
    });
    chipsEl.appendChild(btn);
  });
}

function renderItems() {
  const query = searchEl.value.trim().toLowerCase();
  const filtered = inventory.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  gridEl.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No matching item found. Send us a WhatsApp message to check stock.";
    gridEl.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.className = "item-desc";
    desc.textContent = item.desc;

    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.textContent = "Ask Availability";
    link.href = buildWhatsAppUrl(`Hello ${SHOP_INFO.name}, is "${item.name}" available right now?`);
    link.target = "_blank";
    link.rel = "noopener";

    card.append(badge, title, desc, link);
    gridEl.appendChild(card);
  });
}

async function loadInventory() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(API_URL, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      inventory = data;
    }
  } catch (err) {
    // Fallback: keep showing built-in inventory if the backend is down
  }
  renderChips();
  renderItems();
}

searchEl.addEventListener("input", renderItems);

document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const items = document.getElementById("custItems").value.trim();
  const url = buildWhatsAppUrl(
    `Hello ${SHOP_INFO.name}, my name is ${name}. Please check availability for:\n${items}`
  );
  window.open(url, "_blank", "noopener");
  e.target.reset();
});

loadInventory();
