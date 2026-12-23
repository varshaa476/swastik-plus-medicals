const SHOP_INFO = {
  name: "Swastik Plus Medicals",
  whatsapp: "918722208742",
  phoneDisplay: "+91 87222 08742",
  email: "Swastikplusmedicalsshikaripura@gmail.com",
  timings: "Mon–Sun, 8:00 AM – 10:00 PM",
  address: "Shop No 2, No. 340/340/325, GSS Road, Opp. Kanaka Park, Shikaripura, Shivamogga – 577427",
  license: "GSTIN: 29EWQPR8385K1Z4"
};

const SHEET_URL = "https://script.google.com/macros/s/AKfycby9ASB3w7wHhGn9pTmg3wjbY9Nk9jFkRhV3v1tCyGvd6CRrKkm2ggJUAU6hDsW0dZli/exec";

const inventory = [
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

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setHref(id, value) {
  const el = document.getElementById(id);
  if (el) el.href = value;
}

function buildWhatsAppUrl(message) {
  return ["https:", "", "wa.me", SHOP_INFO.whatsapp].join("/") + "?text=" + encodeURIComponent(message);
}

setText("shopName", SHOP_INFO.name);
setText("footerShopName", SHOP_INFO.name);
setText("shopTimings", SHOP_INFO.timings);
setText("shopAddress", SHOP_INFO.address);
setText("shopLicense", SHOP_INFO.license);
setText("year", String(new Date().getFullYear()));

const telUrl = "tel:+" + SHOP_INFO.whatsapp;
setHref("headerCallBtn", telUrl);
setHref("heroCallBtn", telUrl);
setHref(
  "heroWaBtn",
  buildWhatsAppUrl("Hello " + SHOP_INFO.name + ", I want to check medicine availability.")
);

const menuBtn = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

let activeCategory = "All";
const chipsEl = document.getElementById("categoryChips");
const gridEl = document.getElementById("itemGrid");
const searchEl = document.getElementById("searchInput");

function getCategories() {
  return ["All", ...new Set(inventory.map((item) => item.category))];
}

function renderChips() {
  if (!chipsEl) return;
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
  if (!gridEl) return;
  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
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
    link.className = "btn btn-rect btn-primary btn-sm";
    link.textContent = "Ask Availability ↗";
    link.href = "#inquiry";
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const itemsBox = document.getElementById("custItems");
      const nameBox = document.getElementById("custName");
      if (itemsBox) {
        itemsBox.value = itemsBox.value.trim()
          ? itemsBox.value.trim() + ", " + item.name
          : item.name;
      }
      const inquirySection = document.getElementById("inquiry");
      if (inquirySection) {
        inquirySection.scrollIntoView({ behavior: "smooth" });
      }
      if (nameBox) nameBox.focus();
    });

    card.append(badge, title, desc, link);
    gridEl.appendChild(card);
  });
}

if (searchEl) {
  searchEl.addEventListener("input", renderItems);
}

const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const email = (document.getElementById("custEmail")?.value || "").trim();
    const items = document.getElementById("custItems").value.trim();

    if (SHEET_URL.includes("/exec")) {
      fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ store: "retail", name, phone, email, items })
      }).catch(() => {});
    }

    const url = buildWhatsAppUrl(
      "Hello " + SHOP_INFO.name + ", my name is " + name + " (" + phone + "). Please check availability for:\n" + items
    );
    inquiryForm.reset();
    window.location.href = url;
  });
}

renderChips();
renderItems();

const whySection = document.getElementById("why");
if (whySection) {
  const whyCards = whySection.querySelectorAll(".why-card");

  const revealWhySection = () => {
    whySection.classList.add("in-view");
    whyCards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("visible");
      }, 200 + index * 260);
    });
  };

  if ("IntersectionObserver" in window) {
    const whyObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealWhySection();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    whyObserver.observe(whySection);
  } else {
    revealWhySection();
  }
}

const mapQuery = encodeURIComponent(
  "Swastik Plus Medicals, GSS Road, Opposite Kanaka Park, Shikaripura, Shivamogga, Karnataka 577427"
);
const mapsUrl = ["https:", "", "www.google.com", "maps", "search", ""].join("/") + "?api=1&query=" + mapQuery;
setHref("mapDirectionsBtn", mapsUrl);

const STAMP_GOAL = 5;
const MIN_BILL_AMOUNT = 999;
const STAMP_IMAGE = "swastik-logo.png";
const STAMP_API_URL = SHEET_URL;
const STAMP_STORE = "retail";

const CUSTOMER_STAMPS = {
  "9876543210": 2,
  "9876543211": 3,
  "9876543212": 4,
  "9876543213": 5
};

const STAMP_MESSAGES = {
  0: "Fresh card, zero pressure! Repeat orders of ₹" + MIN_BILL_AMOUNT.toLocaleString("en-IN") + "+ (2nd visit onward) drop your first seal here.",
  1: "Stamp #1 landed! That lonely little seal is already waiting for company.",
  2: "Two down, three to go—your card is officially warming up!",
  3: "Over the halfway mark! Just two more qualifying orders and that reward is yours.",
  4: "So close we can almost hear the victory bell! One more order seals the whole card.",
  5: "Full house—5 out of 5! Flash this number at the counter and claim your reward."
};

function renderStampCard(earnedCount) {
  const slotsEl = document.getElementById("stampSlots");
  if (!slotsEl) return;
  const capped = Math.min(earnedCount, STAMP_GOAL);
  slotsEl.innerHTML = "";
  for (let i = 1; i <= STAMP_GOAL; i++) {
    const slot = document.createElement("div");
    if (i <= capped) {
      slot.className = "stamp-slot earned";
      const img = document.createElement("img");
      img.src = STAMP_IMAGE;
      img.alt = "Verified stamp " + i;
      slot.appendChild(img);
    } else {
      slot.className = "stamp-slot";
      slot.textContent = String(i);
    }
    slotsEl.appendChild(slot);
  }
}

renderStampCard(2);

const checkStampBtn = document.getElementById("checkStampBtn");
if (checkStampBtn) {
  checkStampBtn.addEventListener("click", async () => {
    const phone = (document.getElementById("stampPhone")?.value || "").replace(/\D/g, "").slice(-10);
    const statusEl = document.getElementById("stampStatus");

    if (phone.length !== 10) {
      renderStampCard(0);
      if (statusEl) statusEl.textContent = "Please enter a valid 10-digit mobile number.";
      return;
    }

    if (statusEl) statusEl.textContent = "Checking your stamps...";

    let earned = 0;
    try {
      const res = await fetch(
        STAMP_API_URL + "?store=" + encodeURIComponent(STAMP_STORE) + "&phone=" + encodeURIComponent(phone)
      );
      const data = await res.json();
      earned = Number(data.earned || 0);
    } catch (err) {
      earned = Object.prototype.hasOwnProperty.call(CUSTOMER_STAMPS, phone)
        ? CUSTOMER_STAMPS[phone]
        : 0;
    }

    const capped = Math.min(earned, STAMP_GOAL);
    renderStampCard(capped);
    if (statusEl) statusEl.textContent = STAMP_MESSAGES[capped];
  });
}

