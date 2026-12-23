const SRN_INFO = {
  name: "SRN PHARMA AND SURGICAL",
  whatsapp: "918722208742",
  phoneDisplay: "+91 87222 08742",
  email: "srnpharmaandsurgical@gmail.com",
  timings: "Mon–Sat, 9:00 AM – 8:30 PM",
  address: "Ground Floor 4th Shop, MAN 311/311/300, Sarvananda Complex, Shishu Vihar Road, Near HDFC Bank, Shikaripura, Shivamogga – 577427",
  license: "DL: KA-SG1-248990 / 248991 · GSTIN: 29EWQPR8385K1Z4"
};

const supplyCatalog = [
  {
    name: "School & Hostel First-Aid Supplies",
    category: "First-Aid & Hygiene",
    desc: "Antiseptic liquids, sterile gauze, adhesive bandages, cotton rolls, ORS packets, and basic sick-room care."
  },
  {
    name: "Campus Disinfectants & Hygiene Stock",
    category: "First-Aid & Hygiene",
    desc: "Bulk hand sanitizers, surface disinfectants, phenyl, masks, and hygiene consumables for schools & hostels."
  },
  {
    name: "Branded & Generic Medicine Boxes",
    category: "Pharma",
    desc: "Box-quantity tablets, capsules, syrups, and chronic care formulations for clinics, hospitals, and pharmacies."
  },
  {
    name: "Injectables, IV Fluids & Acute Care",
    category: "Pharma",
    desc: "Hospital-grade vials, ampoules, IV fluids, and emergency ward formulations (valid DL/institutional credentials)."
  },
  {
    name: "Syringes, IV Sets & Surgical Disposables",
    category: "Surgicals",
    desc: "Carton supply of disposable syringes, needles, scalp vein sets, cannulas, and sterile surgical gloves."
  },
  {
    name: "Diagnostic Monitors & Test Strips",
    category: "Diagnostics",
    desc: "Digital BP apparatus, glucometers, blood glucose test strips, pulse oximeters, and thermometers."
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
  return ["https:", "", "wa.me", SRN_INFO.whatsapp].join("/") + "?text=" + encodeURIComponent(message || "");
}

setText("shopName", SRN_INFO.name);
setText("shopTimings", SRN_INFO.timings);
setText("shopLicense", SRN_INFO.license);
setText("footerTimings", SRN_INFO.timings);
setText("footerAddress", SRN_INFO.address);
setText("footerPhone", SRN_INFO.phoneDisplay);
setText("year", String(new Date().getFullYear()));

setHref("headerCallBtn", "tel:+" + SRN_INFO.whatsapp);

const defaultWaMsg = buildWhatsAppUrl(
  "Hello " + SRN_INFO.name + ", we would like to inquire about wholesale/institutional medical supply."
);
setHref("headerWaBtn", defaultWaMsg);
setHref("floatingWaBtn", defaultWaMsg);

// Google Maps Directions (works on both laptop and mobile)
const mapQuery = encodeURIComponent(
  "SRN Pharma and Surgical, Sarvananda Complex, Shishu Vihar Road, Near HDFC Bank, Shikaripura, Shivamogga, Karnataka 577427"
);
const mapsUrl = ["https:", "", "www.google.com", "maps", "search", ""].join("/") + "?api=1&query=" + mapQuery;
setHref("mapDirectionsBtn", mapsUrl);

// Mobile Menu
const menuBtn = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// Supply Range Filtering
let activeCategory = "All";
const chipsEl = document.getElementById("categoryChips");
const gridEl = document.getElementById("itemGrid");
const searchEl = document.getElementById("searchInput");

function renderChips() {
  if (!chipsEl) return;
  const categories = ["All", ...new Set(supplyCatalog.map((item) => item.category))];
  chipsEl.innerHTML = "";
  categories.forEach((cat) => {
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
  const filtered = supplyCatalog.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  gridEl.innerHTML = "";
  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.textContent = item.desc;

    const btn = document.createElement("a");
    btn.className = "btn btn-primary btn-sm";
    btn.textContent = "Add to Requirement ↗";
    btn.href = "#inquiry";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const itemsBox = document.getElementById("custItems");
      if (itemsBox) {
        itemsBox.value = itemsBox.value.trim()
          ? itemsBox.value.trim() + ", " + item.name
          : item.name;
      }
      document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("businessName")?.focus();
    });

    card.append(badge, title, desc, btn);
    gridEl.appendChild(card);
  });
}

if (searchEl) searchEl.addEventListener("input", renderItems);

const STAMP_GOAL = 5;
const MIN_BILL_AMOUNT = 3000;
const STAMP_IMAGE = "image.jpg";
const STAMP_API_URL = "https://script.google.com/macros/s/AKfycby9ASB3w7wHhGn9pTmg3wjbY9Nk9jFkRhV3v1tCyGvd6CRrKkm2ggJUAU6hDsW0dZli/exec";
const STAMP_STORE = "srn";

// Institutional Quotation Form
const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const instType = document.getElementById("instType").value;
    const biz = document.getElementById("businessName").value.trim();
    const dl = document.getElementById("dlNumber").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const email = (document.getElementById("custEmail")?.value || "").trim();
    const items = document.getElementById("custItems").value.trim();

    if (STAMP_API_URL.includes("/exec")) {
      fetch(STAMP_API_URL, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          store: "srn",
          name: [instType, biz, dl].filter(Boolean).join(" | "),
          phone,
          email,
          items
        })
      }).catch(() => {});
    }

    const msg =
      "Hello " + SRN_INFO.name + ",\n" +
      "Sector: " + instType + "\n" +
      "Institution/Business: " + biz + "\n" +
      (dl ? "GST/DL No: " + dl + "\n" : "") +
      "Contact: " + phone + "\n" +
      "Supply Requirement:\n" + items;

    inquiryForm.reset();
    window.location.href = buildWhatsAppUrl(msg);
  });
}

renderChips();
renderItems();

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

const srnRevealPoints = document.querySelectorAll("#sectors .sector-card, #why .why-card");

if (srnRevealPoints.length) {
  if ("IntersectionObserver" in window) {
    const pointObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const group = Array.from(entry.target.parentElement.children);
          const idx = Math.max(0, group.indexOf(entry.target));
          entry.target.style.transitionDelay = idx * 120 + "ms";
          entry.target.classList.add("show-point");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    srnRevealPoints.forEach((el) => pointObserver.observe(el));
  } else {
    srnRevealPoints.forEach((el) => el.classList.add("show-point"));
  }
}
