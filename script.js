// ==========================================================================
// INTIBUTTA (ఇంటిబుట్ట) - Amalapuram Fresh Market Store Engine
// ==========================================================================

const STORE_WHATSAPP_NUMBER = "919491396383";
const STORE_UPI_ID = "7842161638@ibl";
const STORE_UPI_NAME = "INTIBUTTA";

// Google Apps Script Web App URL
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzHfZ1iBj5eNPNeZi_hBTSLijoKjAnsFTbd0m54dS5fFxYAhYDdD9M2w4ezQJjI5vFVUg/exec";

const AMALAPURAM_LOCAL_PINCODES = [
  "533201", "533202", "533210", "533211", "533212", "533213", "533214", "533215", "533220", "533221", "533222"
];

// ==========================================================================
// ENGLISH / TELUGU BILINGUAL DICTIONARY
// ==========================================================================
let currentLang = localStorage.getItem("intibutta_lang") || "en";

const I18N_DICT = {
  en: {
    brandTitle: "INTIBUTTA",
    brandTagline: "ఇంటిబుట్ట • AMALAPURAM FRESH",
    navHome: "Home",
    navCategories: "Categories",
    navShop: "Daily Market",
    navSlots: "Delivery Timings",
    navReviews: "Reviews",
    navTrack: "📍 Track Order",
    cartLabel: "Butta",
    cartSub: "YOUR INTIBUTTA BASKET",
    cartTitle: "Combined Order Basket",
    cartSubtotal: "Basket Subtotal:",
    proceedCheckout: "Proceed to Checkout 🛵",
    heroBadge: "📍 Serving Amalapuram (533201) • Fresh Daily",
    heroHeading: 'Vegetables, Fruits, Meat & Groceries.<br><span class="gradient-text">Delivered to Your Doorstep.</span>',
    heroSubtitle: "Handpicked Konaseema vegetables & fruits, hygienic morning-cut chicken, mutton & fish, and everyday kitchen groceries delivered across Amalapuram in Morning & Evening slots.",
    btnShopNow: "Shop Today's Market",
    btnTrackOrder: "📦 Track Order",
    hlVegTitle: "Vegetables & Fruits",
    hlVegDesc: "Morning mandi harvest",
    hlMeatTitle: "Fresh Meat & Fish",
    hlMeatDesc: "Cut fresh on order",
    hlGrocTitle: "Daily Groceries",
    hlGrocDesc: "Rice, oils, dals & spices",
    exploreCatTitle: "Shop by Department",
    tapToFilter: "Tap to filter",
    catAll: "All Items",
    catVeg: "Vegetables",
    catFruits: "Fruits",
    catLeafy: "Leafy Greens",
    catMeat: "Meat & Seafood",
    catGroc: "Groceries",
    marketSub: "AMALAPURAM DAILY ESSENTIALS",
    marketHeading: "Today's Fresh Market",
    slotTag: "AMALAPURAM BATCH DELIVERY TIMINGS",
    slotTitle: "Two Fresh Delivery Windows Every Day",
    morningSlotTitle: "🌅 Morning Fresh Slot (7:30 AM – 10:30 AM)",
    morningSlotDesc: "Best for fresh morning-cut chicken, mutton, fish, leafy greens, fruits & breakfast vegetables.",
    eveningSlotTitle: "🌆 Evening Market Slot (5:00 PM – 8:00 PM)",
    eveningSlotDesc: "Ideal for daily groceries, rice bags, cooking oils, snacks & dinner vegetables.",
    revSub: "TRUSTED IN AMALAPURAM",
    revTitle: "Customer Feedback & Stories",
    revPromptTitle: "Ordered from INTIBUTTA?",
    revPromptSub: "Rate our freshness and delivery timing to help neighbors in Amalapuram.",
    btnWriteReview: "✍️ Write a Review",
    couponPill: "Offer Code"
  },
  te: {
    brandTitle: "ఇంటిబుట్ట",
    brandTagline: "INTIBUTTA • అమలాపురం తాజా మార్కెట్",
    navHome: "హోమ్",
    navCategories: "విభాగాలు",
    navShop: "నేటి మార్కెట్",
    navSlots: "డెలివరీ సమయాలు",
    navReviews: "అభిప్రాయాలు",
    navTrack: "📍 ఆర్డర్ ట్రాక్",
    cartLabel: "బుట్ట",
    cartSub: "మీ ఇంటిబుట్ట జాబితా",
    cartTitle: "మీ ఆర్డర్ బుట్ట",
    cartSubtotal: "మొత్తం సరుకుల ధర:",
    proceedCheckout: "ఆర్డర్ పూర్తి చేయండి 🛵",
    heroBadge: "📍 అమలాపురం (533201) • ప్రతిరోజూ తాజా డెలివరీ",
    heroHeading: 'కూరగాయలు, పండ్లు, మాంసం & కిరాణా.<br><span class="gradient-text">నేరుగా మీ ఇంటి వద్దకే.</span>',
    heroSubtitle: "ఉదయం మార్కెట్ నుండి సేకరించిన తాజా కూరగాయలు, పండ్లు, ఆర్డర్ తర్వాతే శుభ్రంగా కట్ చేసిన చికెన్, మటన్ & చేపలు, మరియు ఇంటి కిరాణా సరుకులు అమలాపురంలో ఉదయం & సాయంత్రం వేళల్లో డెలివరీ చేయబడతాయి.",
    btnShopNow: "సరుకులు చూడండి",
    btnTrackOrder: "📦 ఆర్డర్ ట్రాక్ చేయండి",
    hlVegTitle: "కూరగాయలు & పండ్లు",
    hlVegDesc: "ఉదయం మార్కెట్ సరుకు",
    hlMeatTitle: "తాజా చికెన్ & చేపలు",
    hlMeatDesc: "ఆర్డర్ తర్వాతే కటింగ్",
    hlGrocTitle: "కిరాణా సరుకులు",
    hlGrocDesc: "బియ్యం, నూనెలు & పప్పులు",
    exploreCatTitle: "విభాగాల వారీగా చూడండి",
    tapToFilter: "ఎంచుకోండి",
    catAll: "అన్నీ",
    catVeg: "కూరగాయలు",
    catFruits: "పండ్లు",
    catLeafy: "ఆకుకూరలు",
    catMeat: "మాంసం & చేపలు",
    catGroc: "కిరాణా",
    marketSub: "అమలాపురం రోజువారీ అవసరాలు",
    marketHeading: "నేటి తాజా మార్కెట్",
    slotTag: "అమలాపురం డెలివరీ సమయాలు",
    slotTitle: "ప్రతిరోజూ రెండు డెలివరీ స్లాట్లు",
    morningSlotTitle: "🌅 ఉదయం స్లాట్ (7:30 AM – 10:30 AM)",
    morningSlotDesc: "తాజా చికెన్, మటన్, చేపలు, పండ్లు, ఆకుకూరలు మరియు ఉదయం కూరగాయల కోసం ఉత్తమం.",
    eveningSlotTitle: "🌆 సాయంత్రం స్లాట్ (5:00 PM – 8:00 PM)",
    eveningSlotDesc: "కిరాణా సరుకులు, బియ్యం బస్తాలు, వంట నూనెలు మరియు రాత్రి వంట కూరగాయల కోసం.",
    revSub: "అమలాపురం కుటుంబాల నమ్మకం",
    revTitle: "కస్టమర్ అభిప్రాయాలు",
    revPromptTitle: "ఇంటిబుట్టలో ఆర్డర్ చేశారా?",
    revPromptSub: "మా సరుకుల నాణ్యత మరియు డెలివరీ గురించి మీ అభిప్రాయం తెలపండి.",
    btnWriteReview: "✍️ అభిప్రాయం రాయండి",
    couponPill: "ఆఫర్ కోడ్"
  }
};

function applyStoreLanguage() {
  const dict = I18N_DICT[currentLang] || I18N_DICT.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  const switchLabel = document.getElementById("langSwitchLabel");
  if (switchLabel) {
    switchLabel.textContent = currentLang === "en" ? "తెలుగు" : "English";
  }
  const searchInput = document.getElementById("storeSearchInput");
  if (searchInput) {
    searchInput.placeholder = currentLang === "te"
      ? "🔍 వంకాయ, పండ్లు, చికెన్, చేపలు, బియ్యం వెతకండి..."
      : "🔍 Search brinjal, fruits, chicken, fish, rice, or 'under 100'...";
  }
}

function toggleStoreLanguage() {
  currentLang = currentLang === "en" ? "te" : "en";
  localStorage.setItem("intibutta_lang", currentLang);
  applyStoreLanguage();
  renderProductGrid();
}

// ==========================================================================
// INTIBUTTA SAMPLE PRODUCTS (VEGETABLES, FRUITS, LEAFY, MEAT & GROCERIES)
// ==========================================================================
const defaultStarterProducts = [
  {
    id: "ib_veg_1",
    title: "Konaseema Tender Brinjal & Ladies Finger Mix (Vankaya & Bendakaya)",
    titleTe: "లేత వంకాయలు & బెండకాయల ప్యాక్",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    subCategory: "vegetables",
    subCategoryName: "Daily Vegetables",
    originalPrice: "₹90",
    discountPrice: "₹68",
    discountBadge: "MORNING PICK",
    description: "Seedless, glossy purple brinjals ideal for Gutti Vankaya paired with crisp, tender ladies finger harvested early morning from local Konaseema farms.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "1 kg Combo (500g each)", price: 68 },
      { label: "2 kg Family Combo (1kg each)", price: 130 }
    ],
    images: ["https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_veg_2",
    title: "Intibutta Weekly Kitchen Vegetable Saver Box (5 kg)",
    titleTe: "ఇంటిబుట్ట వారాంతపు కూరగాయల పెట్టె (5 కిలోలు)",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    subCategory: "vegetables",
    subCategoryName: "Weekly Saver Box",
    originalPrice: "₹340",
    discountPrice: "₹265",
    discountBadge: "SAVE ₹75",
    description: "Complete 5-day kitchen vegetable box: 1.5kg Kurnool Onions, 1kg Potatoes, 1kg Country Tomatoes, 500g Carrots, 500g Ridge Gourd (Beerakaya), 250g Green Chillies & 250g Ginger-Garlic.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "5 kg Standard Box", price: 265 },
      { label: "8 kg Joint Family Box", price: 410 }
    ],
    images: ["https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_fruit_1",
    title: "Konaseema Chakkerakeli Bananas & Sweet Apples Basket",
    titleTe: "కోనసీమ చక్కెరకేళి అరటిపండ్లు & ఆపిల్స్ బుట్ట",
    mainCategory: "fruits",
    mainCategoryName: "Fresh Fruits",
    subCategory: "fruits",
    subCategoryName: "Daily Fruits",
    originalPrice: "₹180",
    discountPrice: "₹145",
    discountBadge: "FARM SWEET",
    description: "Naturally ripened Konaseema Chakkerakeli bananas paired with crisp, juicy Shimla apples and sweet pomegranates for the whole family.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "1 Dozen Bananas + 500g Apples", price: 145 },
      { label: "Family Fruit Basket (3 kg)", price: 280 }
    ],
    images: ["https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_leafy_1",
    title: "Red-Stem Gongura, Palak & Curry Leaves Morning Bundle",
    titleTe: "ఎర్ర గోంగూర, పాలకూర & కరివేపాకు కట్టలు",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    subCategory: "leafy",
    subCategoryName: "Leafy Greens",
    originalPrice: "₹65",
    discountPrice: "₹48",
    discountBadge: "FARM FRESH",
    description: "Tangy Andhra red-stem Gongura, tender spinach bunches, aromatic curry leaves, and fresh coriander rinsed clean and packed in breathable paper wraps.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "4-Bunch Daily Pack", price: 48 },
      { label: "8-Bunch Double Pack", price: 90 }
    ],
    images: ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_1",
    title: "Farm-Fresh Skinless Broiler Chicken (Cut After Order)",
    titleTe: "తాజా స్కిన్‌లెస్ బ్రాయిలర్ చికెన్ (ఆర్డర్ తర్వాతే కటింగ్)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    subCategory: "meat",
    subCategoryName: "Fresh Chicken",
    originalPrice: "₹280",
    discountPrice: "₹240",
    discountBadge: "CUT ON ORDER",
    description: "Hygienically dressed and cut only after you place your order so it reaches your Amalapuram doorstep chilled and fresh—never pre-cut or stored overnight.",
    inStock: true,
    customizable: true,
    customOptions: [
      "Medium Curry Cut (Skinless)",
      "With-Skin Curry Cut",
      "Biryani Large Joint Pieces",
      "Boneless Breast Cubes",
      "Include Cleaned Liver & Gizzard"
    ],
    packSizes: [
      { label: "500g", price: 125 },
      { label: "1 kg", price: 240 },
      { label: "2 kg (Sunday Feast Pack)", price: 470 }
    ],
    images: ["https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_2",
    title: "Godavari Fresh Rohu / Korameenu Fish Steaks (Cleaned & Cut)",
    titleTe: "తాజా గోదావరి చేప ముక్కలు (శుభ్రం చేసి కట్ చేసినవి)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    subCategory: "meat",
    subCategoryName: "Fresh Seafood",
    originalPrice: "₹360",
    discountPrice: "₹310",
    discountBadge: "GODAVARI CATCH",
    description: "Freshwater fish sourced early morning in Konaseema, descaled, washed with rock salt & turmeric, and sliced into uniform pulusu or fry pieces.",
    inStock: true,
    customizable: true,
    customOptions: [
      "Pulusu Curry Cut (With Head & Tail)",
      "Tawa Fry Ring Slices",
      "Boneless Fish Fillets"
    ],
    packSizes: [
      { label: "500g Cleaned Weight", price: 165 },
      { label: "1 kg Cleaned Weight", price: 310 }
    ],
    images: ["https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_3",
    title: "Tender Potlam Goat Mutton (Sunday & Festival Special)",
    titleTe: "లేత పొట్టేలు మటన్ (తాజా ఉదయం కటింగ్)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    subCategory: "meat",
    subCategoryName: "Fresh Mutton",
    originalPrice: "₹920",
    discountPrice: "₹840",
    discountBadge: "PREMIUM CUT",
    description: "Young, tender goat meat sourced fresh each morning in Amalapuram. Cleanly trimmed and portioned to your exact curry or biryani cut.",
    inStock: true,
    customizable: true,
    customOptions: [
      "Medium Curry Cut (Bone-in)",
      "Biryani Nalli & Chaap Pieces",
      "Minced Mutton Keema",
      "Boneless Mutton"
    ],
    packSizes: [
      { label: "500g", price: 430 },
      { label: "1 kg", price: 840 }
    ],
    images: ["https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_groc_1",
    title: "Godavari Aged Sona Masoori Rice (Old Crop)",
    titleTe: "పాత గోదావరి సోనా మసూరి బియ్యం",
    mainCategory: "groceries",
    mainCategoryName: "Daily Groceries",
    subCategory: "groceries",
    subCategoryName: "Rice & Grains",
    originalPrice: "₹350",
    discountPrice: "₹299",
    discountBadge: "BESTSELLER",
    description: "12-month aged, non-sticky, aromatic Sona Masoori rice milled cleanly for soft everyday steamed rice and pulihora.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "5 kg Bag", price: 299 },
      { label: "10 kg Bag", price: 585 },
      { label: "26 kg Full Sack", price: 1470 }
    ],
    images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_groc_2",
    title: "Complete Monthly Kitchen Dal, Oil & Tamarind Basket",
    titleTe: "నెలవారీ పప్పులు, వంట నూనె & చింతపండు బుట్ట",
    mainCategory: "groceries",
    mainCategoryName: "Daily Groceries",
    subCategory: "groceries",
    subCategoryName: "Grocery Combos",
    originalPrice: "₹680",
    discountPrice: "₹569",
    discountBadge: "SAVE ₹111",
    description: "All-in-one pantry refill: 1L Sunflower Oil, 1kg Toor Dal (Kandi Pappu), 500g Minapa Gullu (Urad Dal), 500g Pesarapappu, 250g Seedless Tamarind & 1kg Crystal Salt.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [
      { label: "Standard Pantry Pack", price: 569 }
    ],
    images: ["https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80"]
  }
];

const ALLOWED_INTIBUTTA_CATS = ["vegetables", "fruits", "leafy", "meat", "groceries"];

function isValidIntibuttaCatalog(list) {
  if (!Array.isArray(list) || list.length === 0) return false;
  return list.every(p => ALLOWED_INTIBUTTA_CATS.includes((p.mainCategory || "").toLowerCase()));
}

function seedStarterCatalogToSheet(list) {
  if (!GOOGLE_SHEET_WEBHOOK_URL) return;
  fetch(GOOGLE_SHEET_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "syncProducts", products: list })
  }).catch(() => {});
}

function getProducts() {
  try {
    const parsed = JSON.parse(localStorage.getItem("intibutta_products") || "null");
    if (isValidIntibuttaCatalog(parsed)) {
      return parsed;
    }
  } catch (e) {}

  localStorage.setItem("intibutta_products", JSON.stringify(defaultStarterProducts));
  return defaultStarterProducts;
}

function getDisplayTitle(prod) {
  if (currentLang === "te" && prod.titleTe) return prod.titleTe;
  return prod.title;
}

let activeFilter = "all";
let currentSearchQuery = "";
let currentSortOrder = "featured";
let currentPage = 1;
const ITEMS_PER_PAGE = 9;

function getNumericPrice(priceStr) {
  return parseInt((priceStr || "0").replace(/[^0-9]/g, ""), 10) || 0;
}

function renderPaginationControls(totalItems) {
  const container = document.getElementById("paginationControls");
  if (!container) return;

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  if (totalPages <= 1) {
    container.innerHTML = "";
    return;
  }

  let html = "";
  html += `<button type="button" onclick="goToStorePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""} style="padding: 8px 14px; border-radius: 10px; border: 1.5px solid #bbf7d0; background: ${currentPage === 1 ? "#f8fafc" : "#fff"}; color: ${currentPage === 1 ? "#94a3b8" : "#15803d"}; font-weight: 700; font-size: 0.84rem; cursor: ${currentPage === 1 ? "not-allowed" : "pointer"};">← Prev</button>`;

  for (let i = 1; i <= totalPages; i++) {
    const isActive = i === currentPage;
    html += `<button type="button" onclick="goToStorePage(${i})" style="padding: 8px 14px; border-radius: 10px; border: 1.5px solid ${isActive ? "#15803d" : "#e2e8f0"}; background: ${isActive ? "#15803d" : "#fff"}; color: ${isActive ? "#fff" : "#1e293b"}; font-weight: 700; font-size: 0.84rem; cursor: pointer;">${i}</button>`;
  }

  html += `<button type="button" onclick="goToStorePage(${currentPage + 1})" ${currentPage === totalPages ? "disabled" : ""} style="padding: 8px 14px; border-radius: 10px; border: 1.5px solid #bbf7d0; background: ${currentPage === totalPages ? "#f8fafc" : "#fff"}; color: ${currentPage === totalPages ? "#94a3b8" : "#15803d"}; font-weight: 700; font-size: 0.84rem; cursor: ${currentPage === totalPages ? "not-allowed" : "pointer"};">Next →</button>`;
  container.innerHTML = html;
}

function goToStorePage(pageNum) {
  currentPage = pageNum;
  renderProductGrid();
  const storeSection = document.getElementById("store");
  if (storeSection) storeSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderProductGrid() {
  const productGrid = document.getElementById("productGrid");
  if (!productGrid) return;

  const products = getProducts();
  productGrid.innerHTML = "";

  let filtered = products.filter(p => {
    if (activeFilter === "all") return true;
    const filterKey = activeFilter.toLowerCase();
    const subCat = (p.subCategory || "").toLowerCase();
    const subCatName = (p.subCategoryName || "").toLowerCase();
    const mainCat = (p.mainCategory || "").toLowerCase();
    const title = (p.title || "").toLowerCase();

    return (
      subCat === filterKey ||
      mainCat === filterKey ||
      subCat.includes(filterKey) ||
      subCatName.includes(filterKey) ||
      title.includes(filterKey)
    );
  });

  if (currentSearchQuery) {
    const q = currentSearchQuery.toLowerCase().trim();
    const underMatch = q.match(/(?:under|below|less than|<)\s*₹?\s*(\d+)/);
    if (underMatch) {
      const maxPrice = parseInt(underMatch[1], 10);
      filtered = filtered.filter(p => getNumericPrice(p.discountPrice) <= maxPrice);
    } else {
      filtered = filtered.filter(p => {
        const searchableText = [
          p.title,
          p.titleTe,
          p.description,
          p.mainCategoryName,
          p.subCategoryName,
          ...(Array.isArray(p.customOptions) ? p.customOptions : [])
        ].join(" ").toLowerCase();
        return searchableText.includes(q);
      });
    }
  }

  if (currentSortOrder === "price_asc") {
    filtered.sort((a, b) => getNumericPrice(a.discountPrice) - getNumericPrice(b.discountPrice));
  } else if (currentSortOrder === "price_desc") {
    filtered.sort((a, b) => getNumericPrice(b.discountPrice) - getNumericPrice(a.discountPrice));
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:#64748b;">No items found in this category or search.</div>`;
    renderPaginationControls(0);
    return;
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  pageItems.forEach(prod => {
    const card = document.createElement("div");
    card.className = "art-card";
    const mainImg = (prod.images && prod.images.length > 0) ? prod.images[0] : "images/logo1.png?v=2";
    const isSoldOut = prod.inStock === false;
    const shownTitle = getDisplayTitle(prod);

    const btnLabel = currentLang === "te"
      ? (isSoldOut ? "వివరాలు చూడండి (అయిపోయింది)" : "బరువు ఎంచుకోండి & ఆర్డర్")
      : (isSoldOut ? "Out of Stock Today" : "Select Weight & Order");

    card.innerHTML = `
      <div class="img-wrapper" style="${isSoldOut ? "opacity: 0.78;" : ""}">
        <span class="card-badge" style="${isSoldOut ? "background:#dc2626; color:#fff;" : ""}">
          ${isSoldOut ? "🚫 Sold Out Today" : (prod.customizable ? "🔪 Custom Cut" : "🌿 Fresh Daily")}
        </span>
        <img src="${mainImg}" alt="${shownTitle}" onerror="this.src='images/logo1.png?v=2'">
      </div>
      <div class="art-info">
        <div class="category-labels">
          <span class="cat-label">${prod.mainCategoryName || prod.mainCategory}</span>
          <span class="subcat-label">• ${prod.subCategoryName || prod.subCategory}</span>
        </div>
        <h3>${shownTitle}</h3>
        
        <div style="display: flex; align-items: center; justify-content: space-between; margin: 4px 0 8px 0; font-size: 0.74rem;">
          <span style="color: #15803d; font-weight: 700; background: #f0fdf4; padding: 2px 7px; border-radius: 6px; border: 1px solid #bbf7d0;">
            📍 Amalapuram
          </span>
          <span style="color: ${isSoldOut ? "#dc2626" : "#ea580c"}; font-weight: 600; font-size: 0.72rem;">
            ${isSoldOut ? "⏳ Next Morning" : "⏰ Morning / Evening"}
          </span>
        </div>

        <div class="price-box">
          <span class="discount-price">${prod.discountPrice}</span>
          <span class="original-price">${prod.originalPrice}</span>
          <span class="discount-badge">${prod.discountBadge}</span>
        </div>
        <button type="button" class="view-details-btn" style="${isSoldOut ? "background:#f1f5f9; color:#64748b; border-color:#cbd5e1;" : ""}">
          ${btnLabel}
        </button>
      </div>
    `;

    card.querySelector(".view-details-btn").addEventListener("click", () => openQuickView(prod));
    card.querySelector(".img-wrapper").addEventListener("click", () => openQuickView(prod));
    productGrid.appendChild(card);
  });

  renderPaginationControls(filtered.length);
}

// ==========================================================================
// QUICK-VIEW PRODUCT MODAL
// ==========================================================================
const productModal = document.getElementById("productModal");
const closeProductModal = document.getElementById("closeProductModal");
const detailMainImg = document.getElementById("detailMainImg");
const thumbnailRow = document.getElementById("thumbnailRow");
const detailCategory = document.getElementById("detailCategory");
const detailTitle = document.getElementById("detailTitle");
const detailOriginalPrice = document.getElementById("detailOriginalPrice");
const detailDiscountPrice = document.getElementById("detailDiscountPrice");
const detailBadge = document.getElementById("detailBadge");
const detailDesc = document.getElementById("detailDesc");

const nutToppingWrapper = document.getElementById("nutToppingWrapper");
const artCustomWrapper = document.getElementById("artCustomWrapper");
const customOptionsContainer = document.getElementById("customOptionsContainer");
const customPersonalNote = document.getElementById("customPersonalNote");
const liveSummaryText = document.getElementById("liveSummaryText");

let currentActiveProduct = null;
let selectedCustomChoices = [];
let selectedPackOption = null;
let selectedModalQty = 1;

function getEffectiveUnitPrice(prod) {
  if (selectedPackOption && selectedPackOption.price > 0) {
    return selectedPackOption.price;
  }
  return parseInt((prod.discountPrice || "0").replace(/[^0-9]/g, ""), 10) || 0;
}

function refreshQuickViewPriceDisplay() {
  if (!currentActiveProduct) return;
  const unitPrice = getEffectiveUnitPrice(currentActiveProduct);
  const totalModalPrice = unitPrice * selectedModalQty;

  if (detailDiscountPrice) {
    detailDiscountPrice.textContent = `₹${totalModalPrice.toLocaleString("en-IN")}`;
  }

  const origNum = parseInt((currentActiveProduct.originalPrice || "0").replace(/[^0-9]/g, ""), 10) || 0;
  if (detailOriginalPrice) {
    if (!selectedPackOption && origNum > unitPrice) {
      detailOriginalPrice.style.display = "inline";
      detailOriginalPrice.textContent = `₹${(origNum * selectedModalQty).toLocaleString("en-IN")}`;
    } else {
      detailOriginalPrice.style.display = "none";
    }
  }
}

function openQuickView(prod) {
  currentActiveProduct = prod;
  selectedCustomChoices = [];
  selectedPackOption = null;
  selectedModalQty = 1;

  const qtyDisplay = document.getElementById("detailQtyDisplay");
  if (qtyDisplay) qtyDisplay.textContent = "1";

  if (detailCategory) detailCategory.textContent = `${prod.mainCategoryName} • ${prod.subCategoryName}`;
  if (detailTitle) detailTitle.textContent = getDisplayTitle(prod);
  if (detailBadge) detailBadge.textContent = prod.discountBadge;
  if (detailDesc) detailDesc.textContent = prod.description;
  if (customPersonalNote) customPersonalNote.value = "";

  const isSoldOut = prod.inStock === false;
  const soldOutBanner = document.getElementById("modalSoldOutBanner");
  const addCartBtn = document.getElementById("addToCartModalBtn");
  const buyNowBtn = document.getElementById("openCheckoutModalBtn");

  if (soldOutBanner) soldOutBanner.style.display = isSoldOut ? "block" : "none";
  if (addCartBtn) addCartBtn.style.display = isSoldOut ? "none" : "block";
  if (buyNowBtn) buyNowBtn.style.display = isSoldOut ? "none" : "block";

  const packSizeWrapper = document.getElementById("packSizeWrapper");
  const packSizeOptionsContainer = document.getElementById("packSizeOptionsContainer");
  if (packSizeWrapper && packSizeOptionsContainer) {
    if (Array.isArray(prod.packSizes) && prod.packSizes.length > 0) {
      packSizeWrapper.style.display = "block";
      packSizeOptionsContainer.innerHTML = "";
      selectedPackOption = prod.packSizes[0];

      prod.packSizes.forEach((ps, idx) => {
        const label = document.createElement("label");
        label.className = "custom-chip-label";
        label.innerHTML = `<input type="radio" name="productPackSize" value="${ps.label}" ${idx === 0 ? "checked" : ""}> <span>${ps.label} — ₹${ps.price}</span>`;
        label.querySelector("input").addEventListener("change", () => {
          selectedPackOption = ps;
          refreshQuickViewPriceDisplay();
          updateLiveCustomSummary();
        });
        packSizeOptionsContainer.appendChild(label);
      });
    } else {
      packSizeWrapper.style.display = "none";
      packSizeOptionsContainer.innerHTML = "";
    }
  }

  refreshQuickViewPriceDisplay();

  if (detailMainImg) {
    detailMainImg.src = (prod.images && prod.images.length > 0) ? prod.images[0] : "images/logo1.png?v=2";
  }

  if (thumbnailRow) {
    thumbnailRow.innerHTML = "";
    if (prod.images) {
      prod.images.forEach((imgSrc, index) => {
        const thumb = document.createElement("img");
        thumb.src = imgSrc;
        thumb.className = `thumb-img ${index === 0 ? "active" : ""}`;
        thumb.addEventListener("click", () => {
          if (detailMainImg) detailMainImg.src = imgSrc;
          document.querySelectorAll(".thumb-img").forEach(t => t.classList.remove("active"));
          thumb.classList.add("active");
        });
        thumbnailRow.appendChild(thumb);
      });
    }
  }

  if (prod.mainCategory === "meat" || (Array.isArray(prod.customOptions) && prod.customOptions.length > 0)) {
    if (nutToppingWrapper) nutToppingWrapper.style.display = "block";
    if (artCustomWrapper) artCustomWrapper.style.display = "none";

    if (customOptionsContainer) {
      customOptionsContainer.innerHTML = "";
      const optionsList = (prod.customOptions && prod.customOptions.length > 0)
        ? prod.customOptions
        : ["Medium Curry Cut (Skinless)", "With-Skin Curry Cut", "Biryani Large Pieces", "Boneless Cubes"];

      optionsList.forEach(opt => {
        const label = document.createElement("label");
        label.className = "custom-chip-label";
        label.innerHTML = `<input type="checkbox" value="${opt}"> <span>${opt}</span>`;
        label.querySelector("input").addEventListener("change", (e) => {
          if (e.target.checked) selectedCustomChoices.push(opt);
          else selectedCustomChoices = selectedCustomChoices.filter(x => x !== opt);
          updateLiveCustomSummary();
        });
        customOptionsContainer.appendChild(label);
      });
    }
  } else {
    if (nutToppingWrapper) nutToppingWrapper.style.display = "none";
    if (artCustomWrapper) artCustomWrapper.style.display = "block";
  }

  updateLiveCustomSummary();
  if (productModal) productModal.classList.add("active");
}

function updateLiveCustomSummary() {
  if (!liveSummaryText) return;
  const personalNote = customPersonalNote ? customPersonalNote.value.trim() : "";
  let parts = [];

  if (selectedPackOption) parts.push(`Pack: ${selectedPackOption.label}`);
  if (selectedModalQty > 1) parts.push(`Qty: ${selectedModalQty}`);

  if (currentActiveProduct && currentActiveProduct.mainCategory === "meat") {
    if (selectedCustomChoices.length > 0) parts.push(`Cut: ${selectedCustomChoices.join(", ")}`);
    else parts.push("Standard Curry Cut");
  } else {
    const selectedPref = document.querySelector('input[name="artLightGlow"]:checked');
    if (selectedPref) parts.push(selectedPref.value);
  }

  if (personalNote) parts.push(`Note: "${personalNote}"`);
  liveSummaryText.textContent = parts.join(" | ");
}

const detailQtyMinusBtn = document.getElementById("detailQtyMinusBtn");
const detailQtyPlusBtn = document.getElementById("detailQtyPlusBtn");
const detailQtyDisplay = document.getElementById("detailQtyDisplay");

if (detailQtyMinusBtn && detailQtyDisplay) {
  detailQtyMinusBtn.addEventListener("click", () => {
    if (selectedModalQty > 1) {
      selectedModalQty -= 1;
      detailQtyDisplay.textContent = selectedModalQty;
      refreshQuickViewPriceDisplay();
      updateLiveCustomSummary();
    }
  });
}

if (detailQtyPlusBtn && detailQtyDisplay) {
  detailQtyPlusBtn.addEventListener("click", () => {
    selectedModalQty += 1;
    detailQtyDisplay.textContent = selectedModalQty;
    refreshQuickViewPriceDisplay();
    updateLiveCustomSummary();
  });
}

if (customPersonalNote) customPersonalNote.addEventListener("input", updateLiveCustomSummary);
document.querySelectorAll('input[name="artLightGlow"]').forEach(radio => {
  radio.addEventListener("change", updateLiveCustomSummary);
});

if (closeProductModal) {
  closeProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");
  });
}

// ==========================================================================
// GPS CURRENT LOCATION PIN FOR AMALAPURAM DELIVERY
// ==========================================================================
const btnGetLocation = document.getElementById("btnGetLocation");
const locationNotice = document.getElementById("locationNotice");
const custStreet = document.getElementById("custStreet");
const custCity = document.getElementById("custCity");
const custPincode = document.getElementById("custPincode");
const custGpsMapLink = document.getElementById("custGpsMapLink");

if (btnGetLocation) {
  btnGetLocation.addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser. Please type your Amalapuram address manually.");
      return;
    }

    btnGetLocation.textContent = "⏳ Finding Pin...";
    btnGetLocation.disabled = true;

    if (locationNotice) {
      locationNotice.style.display = "block";
      locationNotice.style.background = "#e0f2fe";
      locationNotice.style.color = "#0369a1";
      locationNotice.textContent = "🛰️ Getting your exact GPS doorstep pin...";
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const mapsUrl = `https://maps.google.com/?q=${lat},${lon}`;
        if (custGpsMapLink) custGpsMapLink.value = mapsUrl;

        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
          const data = await response.json();
          if (data && data.address) {
            const addr = data.address;
            const road = addr.road || addr.suburb || addr.neighbourhood || "";
            const city = addr.city || addr.town || addr.village || "Amalapuram";
            const postcode = addr.postcode || "533201";

            if (custStreet && road) custStreet.value = `${road}, Near GPS Pin`;
            if (custCity) custCity.value = city;
            if (custPincode) {
              custPincode.value = postcode;
              enforceAmalapuramDeliveryGuard();
            }
          }
        } catch (err) {}

        if (locationNotice) {
          locationNotice.style.background = "#dcfce7";
          locationNotice.style.color = "#15803d";
          locationNotice.innerHTML = `✅ <strong>GPS Pin Saved!</strong> Helps our rider reach your doorstep directly.`;
        }

        btnGetLocation.textContent = "📍 GPS Pin Saved";
        btnGetLocation.style.background = "#dcfce7";
        btnGetLocation.style.color = "#15803d";
        btnGetLocation.disabled = false;
      },
      () => {
        btnGetLocation.textContent = "📍 Drop GPS Pin";
        btnGetLocation.disabled = false;
        if (locationNotice) {
          locationNotice.style.display = "block";
          locationNotice.style.background = "#fee2e2";
          locationNotice.style.color = "#dc2626";
          locationNotice.textContent = "Location access denied. Please type your street & landmark manually.";
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
}

// ==========================================================================
// CHECKOUT & AMALAPURAM SLOT ENGINE
// ==========================================================================
const openCheckoutModalBtn = document.getElementById("openCheckoutModalBtn");
const orderModal = document.getElementById("orderModal");
const closeModal = document.getElementById("closeModal");
const checkoutFormView = document.getElementById("checkoutFormView");
const paymentVerifyingView = document.getElementById("paymentVerifyingView");
const orderSuccessView = document.getElementById("orderSuccessView");
const receiptContent = document.getElementById("receiptContent");
const sendWhatsAppReceiptBtn = document.getElementById("sendWhatsAppReceiptBtn");
const trackThisOrderNowBtn = document.getElementById("trackThisOrderNowBtn");

const modalArtTitle = document.getElementById("modalArtTitle");
const modalArtCategory = document.getElementById("modalArtCategory");
const modalArtPrice = document.getElementById("modalArtPrice");
const modalCustomChoicePreview = document.getElementById("modalCustomChoicePreview");

const deliveryZoneSelect = document.getElementById("deliveryZoneSelect");
const summaryItemPrice = document.getElementById("summaryItemPrice");
const summaryDeliveryFee = document.getElementById("summaryDeliveryFee");
const summaryGrandTotal = document.getElementById("summaryGrandTotal");

const checkoutUpiPanel = document.getElementById("checkoutUpiPanel");
const formUpiQrImg = document.getElementById("formUpiQrImg");
const mainSubmitOrderBtn = document.getElementById("mainSubmitOrderBtn");

let lastPlacedOrderData = null;
let currentCalculatedTotal = 0;
let isAwaitingUpiReturn = false;
let pendingOrderDraft = null;
let desktopFallbackTimer = null;

function enforceAmalapuramDeliveryGuard() {
  const warningEl = document.getElementById("amalapuramZoneWarning");
  if (!deliveryZoneSelect) return true;

  const pin = (custPincode ? custPincode.value : "").replace(/[^0-9]/g, "");
  const isSelfPickup = deliveryZoneSelect.value === "0";
  const isValidPin = AMALAPURAM_LOCAL_PINCODES.includes(pin);

  if (isSelfPickup || pin.length < 6) {
    if (warningEl) warningEl.style.display = "none";
    return true;
  }

  if (pin === "533201" && deliveryZoneSelect.value === "40") {
    deliveryZoneSelect.value = "25";
  } else if (isValidPin && pin !== "533201" && deliveryZoneSelect.value === "25") {
    deliveryZoneSelect.value = "40";
  }

  if (warningEl) {
    warningEl.style.display = isValidPin ? "none" : "block";
  }
  return isValidPin;
}

if (custPincode) {
  custPincode.addEventListener("input", () => {
    enforceAmalapuramDeliveryGuard();
    recalculateCheckoutTotals();
  });
}

function recalculateCheckoutTotals() {
  if (!currentActiveProduct) return;

  enforceAmalapuramDeliveryGuard();
  const itemPriceNum = getEffectiveUnitPrice(currentActiveProduct) * selectedModalQty;
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;

  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemPriceNum >= (Number(freeRule.threshold) || 299)) {
    deliveryFeeNum = 0;
  }

  currentCalculatedTotal = itemPriceNum + deliveryFeeNum;

  if (summaryItemPrice) summaryItemPrice.textContent = `₹${itemPriceNum.toLocaleString("en-IN")}`;
  if (summaryDeliveryFee) summaryDeliveryFee.textContent = deliveryFeeNum === 0 ? "FREE" : `+₹${deliveryFeeNum}`;
  if (summaryGrandTotal) summaryGrandTotal.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;
  if (modalArtPrice) modalArtPrice.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;

  const tempOrderRef = "IB-" + Math.floor(100000 + Math.random() * 900000);
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${encodeURIComponent(STORE_UPI_NAME)}&am=${currentCalculatedTotal}&cu=INR&tn=${encodeURIComponent(tempOrderRef)}`;
  if (formUpiQrImg) {
    formUpiQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(upiDeepLink)}`;
  }
}

if (deliveryZoneSelect) {
  deliveryZoneSelect.addEventListener("change", recalculateCheckoutTotals);
}

document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    const isUpi = e.target.value === "UPI Online";
    if (isUpi) {
      if (checkoutUpiPanel) checkoutUpiPanel.style.display = "block";
      if (mainSubmitOrderBtn) {
        mainSubmitOrderBtn.style.display = "none";
        mainSubmitOrderBtn.disabled = true;
      }
      recalculateCheckoutTotals();
    } else {
      if (checkoutUpiPanel) checkoutUpiPanel.style.display = "none";
      if (mainSubmitOrderBtn) {
        mainSubmitOrderBtn.style.display = "block";
        mainSubmitOrderBtn.disabled = false;
        mainSubmitOrderBtn.textContent = "Confirm & Place Order 🛵";
      }
    }
  });
});

function collectCurrentOrderData(paymentMode) {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const street = document.getElementById("custStreet").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const mapLink = custGpsMapLink ? custGpsMapLink.value : "";

  const slotSelect = document.getElementById("deliverySlotSelect");
  const chosenSlot = slotSelect ? slotSelect.value : "Morning Slot (7:30 AM - 10:30 AM)";

  const orderId = "IB-" + Math.floor(100000 + Math.random() * 900000);
  const categoryInfo = `${currentActiveProduct.mainCategoryName} (${currentActiveProduct.subCategoryName})`;
  const customBlueprint = liveSummaryText ? liveSummaryText.textContent : "Standard Fresh Pack";
  const note = customPersonalNote ? customPersonalNote.value.trim() : "";
  const customMessageInput = document.getElementById("orderCustomMessage");
  const checkoutNote = customMessageInput ? customMessageInput.value.trim() : "";
  const fullAddress = `${street}, ${city} - ${pincode}`;

  const itemPriceNum = getEffectiveUnitPrice(currentActiveProduct) * selectedModalQty;
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;
  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemPriceNum >= (Number(freeRule.threshold) || 299)) {
    deliveryFeeNum = 0;
  }

  const selectedOption = deliveryZoneSelect ? deliveryZoneSelect.options[deliveryZoneSelect.selectedIndex] : null;
  const zoneName = selectedOption ? (selectedOption.getAttribute("data-name") || "Amalapuram") : "Amalapuram";

  return {
    orderId: orderId,
    status: "Pending",
    customDeliveryDate: chosenSlot,
    item: `${selectedModalQty > 1 ? selectedModalQty + "x " : ""}${currentActiveProduct.title}${selectedPackOption ? " (" + selectedPackOption.label + ")" : ""}`,
    category: categoryInfo,
    customSelection: checkoutNote ? `${customBlueprint} | Note: ${checkoutNote}` : customBlueprint,
    customOrderText: checkoutNote,
    giftWrap: false,
    specialNotes: note || checkoutNote || "None",
    itemPrice: `₹${itemPriceNum}`,
    deliveryFee: `₹${deliveryFeeNum}`,
    deliveryZone: zoneName,
    price: `₹${currentCalculatedTotal}`,
    customerName: name,
    phone: phone,
    address: fullAddress,
    googleMapsLink: mapLink,
    payment: paymentMode,
    orderDate: new Date().toLocaleDateString("en-IN")
  };
}

function saveCustomerAddressProfile() {
  const profile = {
    name: (document.getElementById("custName")?.value || "").trim(),
    phone: (document.getElementById("custPhone")?.value || "").trim(),
    street: (document.getElementById("custStreet")?.value || "").trim(),
    city: (document.getElementById("custCity")?.value || "Amalapuram").trim(),
    pincode: (document.getElementById("custPincode")?.value || "533201").trim(),
    mapLink: (custGpsMapLink?.value || "").trim()
  };
  if (profile.name && profile.phone) {
    localStorage.setItem("intibutta_customer_profile", JSON.stringify(profile));
  }
}

function prefillSavedCustomerAddress() {
  try {
    const saved = JSON.parse(localStorage.getItem("intibutta_customer_profile") || "null");
    if (!saved) return;
    if (document.getElementById("custName") && saved.name) document.getElementById("custName").value = saved.name;
    if (document.getElementById("custPhone") && saved.phone) document.getElementById("custPhone").value = saved.phone;
    if (document.getElementById("custStreet") && saved.street) document.getElementById("custStreet").value = saved.street;
    if (document.getElementById("custCity") && saved.city) document.getElementById("custCity").value = saved.city;
    if (document.getElementById("custPincode") && saved.pincode) document.getElementById("custPincode").value = saved.pincode;
    if (custGpsMapLink && saved.mapLink) custGpsMapLink.value = saved.mapLink;
  } catch (err) {}
}

function validateShippingForm() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const street = document.getElementById("custStreet").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();

  if (!name || !phone || !street || !city || !pincode) {
    alert("Please fill in your complete Amalapuram address and 10-digit mobile number!");
    return false;
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile phone number.");
    return false;
  }
  if (!enforceAmalapuramDeliveryGuard()) {
    alert("📍 We currently deliver only in Amalapuram & nearby areas (533201–533222) or via Store Self Pickup.");
    return false;
  }
  return true;
}

function syncOrderToGoogleSheet(orderData) {
  if (!GOOGLE_SHEET_WEBHOOK_URL) return;
  fetch(GOOGLE_SHEET_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData)
  }).catch(err => console.error("Error syncing to Google Sheet:", err));
}

function generateWhatsAppOrderUrl(order) {
  const messageText =
`🥬 *NEW ORDER - INTIBUTTA (ఇంటిబుట్ట)*
━━━━━━━━━━━━━━━━━━
🆔 *Order ID:* ${order.orderId}
⏰ *Delivery Slot:* ${order.customDeliveryDate || "Morning Slot"}
📅 *Date:* ${order.orderDate}

👤 *CUSTOMER:*
• *Name:* ${order.customerName}
• *Phone:* ${order.phone}
• *Address:* ${order.address}
${order.googleMapsLink ? `• *GPS Pin:* ${order.googleMapsLink}\n` : ""}
🛒 *ITEMS ORDERED:*
• ${order.item}
• *Cut / Preferences:* ${order.customSelection}

💰 *TOTAL:* ${order.price} (${order.payment})
━━━━━━━━━━━━━━━━━━
_Please confirm my Amalapuram delivery slot!_`;

  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
}

function finalizeAndShowReceipt(orderData) {
  clearTimeout(desktopFallbackTimer);
  lastPlacedOrderData = orderData;

  const existingOrders = JSON.parse(localStorage.getItem("intibutta_orders") || "[]");
  existingOrders.push(orderData);
  localStorage.setItem("intibutta_orders", JSON.stringify(existingOrders));

  syncOrderToGoogleSheet(orderData);

  const successHeading = document.getElementById("successHeading");
  const successSubtext = document.getElementById("successSubtext");

  if (orderData.payment && orderData.payment.includes("UPI")) {
    if (successHeading) successHeading.textContent = "Payment Verified & Order Confirmed! 🎉";
    if (successSubtext) successSubtext.textContent = "Your fresh items are queued for your selected delivery slot.";
  } else {
    if (successHeading) successHeading.textContent = "Order Confirmed (Cash / UPI on Delivery)! 🛵";
    if (successSubtext) successSubtext.textContent = "We will pack your fresh items right before your chosen delivery slot.";
  }

  const mapLinkSnippet = orderData.googleMapsLink
    ? `<p><strong>📍 GPS Pin:</strong> <a href="${orderData.googleMapsLink}" target="_blank" style="color:#0284c7; text-decoration:underline;">Open Google Maps</a></p>`
    : "";
  const waUrl = generateWhatsAppOrderUrl(orderData);

  if (receiptContent) {
    receiptContent.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; border-bottom:1px solid #e2e8f0; padding-bottom:6px;">
        <span><strong>Order ID:</strong> ${orderData.orderId}</span>
        <span style="color:#15803d; font-weight:700;">${(orderData.payment && orderData.payment.includes("UPI")) ? "🟢 PAID" : "🟡 COD CONFIRMED"}</span>
      </div>
      <p><strong>⏰ Delivery Slot:</strong> <span style="color:#ea580c; font-weight:700;">${orderData.customDeliveryDate}</span></p>
      <p><strong>Items:</strong> ${orderData.item}</p>
      <p><strong>Preferences:</strong> ${orderData.customSelection}</p>
      <p><strong>Items Cost:</strong> ${orderData.itemPrice} | <strong>Delivery:</strong> ${orderData.deliveryFee}</p>
      <p style="font-size:1rem; font-weight:700; color:#15803d;"><strong>Grand Total:</strong> ${orderData.price}</p>
      <p><strong>Deliver To:</strong> ${orderData.customerName}, ${orderData.phone}</p>
      <p><strong>Address:</strong> ${orderData.address}</p>
      ${mapLinkSnippet}
      <div style="margin-top: 14px; padding-top: 12px; border-top: 1px dashed #cbd5e1; text-align: center;">
        <a href="${waUrl}" target="_blank" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: #25D366; color: #ffffff; text-decoration: none; padding: 11px 16px; border-radius: 25px; font-weight: 700; font-size: 0.9rem;">
          💬 Send Order Slip on WhatsApp
        </a>
      </div>
    `;
  }

  if (checkoutFormView) checkoutFormView.style.display = "none";
  if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
  if (orderSuccessView) orderSuccessView.style.display = "block";

  saveCustomerAddressProfile();
  isAwaitingUpiReturn = false;
  pendingOrderDraft = null;
}

function showPaymentToast(msg) {
  const toast = document.getElementById("paymentStatusToast");
  const toastMsg = document.getElementById("paymentStatusToastMsg");
  if (!toast) return;
  if (toastMsg) toastMsg.textContent = msg;
  toast.style.display = "flex";
  setTimeout(() => { toast.style.display = "none"; }, 4500);
}

function triggerDirectUpiPayment(appName) {
  if (!validateShippingForm()) return;

  pendingOrderDraft = collectCurrentOrderData(`Paid via ${appName}`);
  const cleanAmount = currentCalculatedTotal;
  const note = encodeURIComponent(`Order ${pendingOrderDraft.orderId}`);
  const payee = encodeURIComponent(STORE_UPI_NAME);
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${payee}&am=${cleanAmount}&cu=INR&tn=${note}`;

  isAwaitingUpiReturn = true;

  if (checkoutFormView) checkoutFormView.style.display = "none";
  if (paymentVerifyingView) {
    paymentVerifyingView.style.display = "block";
    const h3 = paymentVerifyingView.querySelector("h3");
    const p = paymentVerifyingView.querySelector("p");
    if (h3) h3.textContent = "Connecting to " + appName + "...";
    if (p) p.textContent = "Complete payment in your UPI app. Your receipt will appear right after.";
  }

  window.location.href = upiDeepLink;
}

document.querySelectorAll(".direct-upi-trigger-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    triggerDirectUpiPayment(btn.getAttribute("data-app") || "UPI App");
  });
});

window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && isAwaitingUpiReturn && pendingOrderDraft) {
    isAwaitingUpiReturn = false;
    setTimeout(() => {
      const isConfirmed = confirm(
        `💳 Payment Verification for Order ${pendingOrderDraft.orderId}:\n\n` +
        `Did your UPI payment of ₹${currentCalculatedTotal} succeed?`
      );
      if (isConfirmed) {
        finalizeAndShowReceipt(pendingOrderDraft);
      } else {
        if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
        if (checkoutFormView) checkoutFormView.style.display = "block";
        showPaymentToast("⚠️ Payment cancelled. Retry UPI or choose Cash on Delivery.");
      }
    }, 600);
  }
});

const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateShippingForm()) return;

    const payInput = document.querySelector('input[name="paymentMethod"]:checked');
    const paymentMethod = payInput ? payInput.value : "COD";
    if (paymentMethod === "UPI Online") {
      alert("Please tap one of the UPI buttons (PhonePe / GPay / Paytm) to pay.");
      return;
    }

    const codOrder = collectCurrentOrderData("Cash / UPI on Delivery (COD)");
    finalizeAndShowReceipt(codOrder);
  });
}

if (openCheckoutModalBtn) {
  openCheckoutModalBtn.addEventListener("click", () => {
    if (!currentActiveProduct) return;
    isCartCheckoutMode = false;

    if (productModal) productModal.classList.remove("active");
    if (checkoutFormView) checkoutFormView.style.display = "block";
    if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
    if (orderSuccessView) orderSuccessView.style.display = "none";

    if (modalArtTitle) modalArtTitle.textContent = getDisplayTitle(currentActiveProduct);
    if (modalArtCategory) modalArtCategory.textContent = `${currentActiveProduct.mainCategoryName} • ${currentActiveProduct.subCategoryName}`;
    if (modalCustomChoicePreview) modalCustomChoicePreview.textContent = liveSummaryText ? liveSummaryText.textContent : "";

    const codRadio = document.querySelector('input[name="paymentMethod"][value="COD"]');
    if (codRadio) codRadio.checked = true;
    if (checkoutUpiPanel) checkoutUpiPanel.style.display = "none";
    if (mainSubmitOrderBtn) {
      mainSubmitOrderBtn.style.display = "block";
      mainSubmitOrderBtn.disabled = false;
      mainSubmitOrderBtn.textContent = "Confirm & Place Order 🛵";
    }
    prefillSavedCustomerAddress();
    resetCheckoutPromoState();
    recalculateCheckoutTotals();
    if (orderModal) orderModal.classList.add("active");
  });
}

if (closeModal) {
  closeModal.addEventListener("click", () => {
    if (orderModal) orderModal.classList.remove("active");
  });
}

if (sendWhatsAppReceiptBtn) {
  sendWhatsAppReceiptBtn.addEventListener("click", () => {
    if (!lastPlacedOrderData) return;
    window.open(generateWhatsAppOrderUrl(lastPlacedOrderData), "_blank");
  });
}

if (trackThisOrderNowBtn) {
  trackThisOrderNowBtn.addEventListener("click", () => {
    if (orderModal) orderModal.classList.remove("active");
    if (lastPlacedOrderData) openOrderTrackerWithQuery(lastPlacedOrderData.orderId);
  });
}

const whatsappChatOnlyBtn = document.getElementById("whatsappChatOnlyBtn");
if (whatsappChatOnlyBtn) {
  whatsappChatOnlyBtn.addEventListener("click", () => {
    if (!currentActiveProduct) return;
    const blueprint = liveSummaryText ? liveSummaryText.textContent : "Standard";
    let msg = `*Hi INTIBUTTA (ఇంటిబుట్ట)!* 🥬🍗\n\nI want to order:\n• *Item:* ${currentActiveProduct.title}\n• *Option:* ${blueprint}\n• *Price:* ${detailDiscountPrice ? detailDiscountPrice.textContent : currentActiveProduct.discountPrice}\n\nPlease deliver to my Amalapuram address!`;
    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}

// ==========================================================================
// LIVE ORDER TRACKER
// ==========================================================================
const customerTrackModal = document.getElementById("customerTrackModal");
const openTrackModalBtn = document.getElementById("openTrackModalBtn");
const heroTrackBtn = document.getElementById("heroTrackBtn");
const closeTrackModal = document.getElementById("closeTrackModal");
const trackInputQuery = document.getElementById("trackInputQuery");
const searchTrackBtn = document.getElementById("searchTrackBtn");
const trackErrorMsg = document.getElementById("trackErrorMsg");
const trackResultContainer = document.getElementById("trackResultContainer");

function openCustomerTrackModal() {
  if (trackErrorMsg) trackErrorMsg.style.display = "none";
  if (trackResultContainer) trackResultContainer.style.display = "none";
  if (trackInputQuery) trackInputQuery.value = "";
  if (customerTrackModal) customerTrackModal.classList.add("active");
}

if (openTrackModalBtn) openTrackModalBtn.addEventListener("click", openCustomerTrackModal);
if (heroTrackBtn) heroTrackBtn.addEventListener("click", openCustomerTrackModal);
if (closeTrackModal) closeTrackModal.addEventListener("click", () => customerTrackModal.classList.remove("active"));

function openOrderTrackerWithQuery(queryId) {
  openCustomerTrackModal();
  if (trackInputQuery) trackInputQuery.value = queryId;
  executeOrderTrack(queryId);
}

async function executeOrderTrack(query) {
  const q = (query || (trackInputQuery ? trackInputQuery.value : "")).trim().toLowerCase();
  if (!q) return;

  if (trackErrorMsg) trackErrorMsg.style.display = "none";
  if (searchTrackBtn) {
    searchTrackBtn.textContent = "⏳ Searching...";
    searchTrackBtn.disabled = true;
  }

  let orders = JSON.parse(localStorage.getItem("intibutta_orders") || "[]");

  if (GOOGLE_SHEET_WEBHOOK_URL) {
    try {
      const res = await fetch(`${GOOGLE_SHEET_WEBHOOK_URL}?t=${Date.now()}`);
      const data = await res.json();
      if (data && data.result === "success" && Array.isArray(data.orders)) {
        const mergedMap = new Map();
        orders.forEach(o => { if (o.orderId) mergedMap.set(o.orderId, o); });
        data.orders.forEach(cloudOrder => {
          if (!cloudOrder.orderId) return;
          if (mergedMap.has(cloudOrder.orderId)) {
            const existing = mergedMap.get(cloudOrder.orderId);
            existing.status = cloudOrder.status || existing.status;
            mergedMap.set(cloudOrder.orderId, existing);
          } else {
            mergedMap.set(cloudOrder.orderId, cloudOrder);
          }
        });
        orders = Array.from(mergedMap.values());
        localStorage.setItem("intibutta_orders", JSON.stringify(orders));
      }
    } catch (err) {}
  }

  if (searchTrackBtn) {
    searchTrackBtn.textContent = "Track 🔍";
    searchTrackBtn.disabled = false;
  }

  const matched = orders.slice().reverse().find(o =>
    (o.orderId && o.orderId.toLowerCase() === q) ||
    (o.phone && o.phone.replace(/[^0-9]/g, "") === q.replace(/[^0-9]/g, ""))
  );

  if (!matched) {
    if (trackErrorMsg) trackErrorMsg.style.display = "block";
    if (trackResultContainer) trackResultContainer.style.display = "none";
    return;
  }

  const status = matched.status || "Pending";
  let stageText = "🟡 Order Confirmed — Scheduled for Your Delivery Slot";
  if (status === "Crafting") stageText = "🔪 Packing & Cutting Fresh Items Now";
  else if (status === "Shipped") stageText = "🛵 Out for Delivery in Amalapuram!";
  else if (status === "Delivered") stageText = "✅ Delivered at Doorstep";

  trackResultContainer.innerHTML = `
    <div style="background:#f0fdf4; border:1.5px solid #bbf7d0; border-radius:14px; padding:16px;">
      <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
        <span style="font-weight:700; color:#15803d;">${matched.orderId}</span>
        <span style="font-weight:700; color:#ea580c;">${matched.price}</span>
      </div>
      <div style="text-align:center; padding:8px; background:#fff; border-radius:8px; font-size:0.85rem; font-weight:700; color:#1e293b; margin-bottom:10px;">
        ${stageText}
      </div>
      <div style="font-size:0.84rem; line-height:1.6; color:#334155;">
        <p><strong>⏰ Delivery Slot:</strong> ${matched.customDeliveryDate || "Morning Slot"}</p>
        <p><strong>Items:</strong> ${matched.item}</p>
        <p><strong>Options:</strong> ${matched.customSelection}</p>
        <p><strong>Address:</strong> ${matched.address}</p>
      </div>
    </div>
  `;
  trackResultContainer.style.display = "block";
}

if (searchTrackBtn) searchTrackBtn.addEventListener("click", () => executeOrderTrack());
if (trackInputQuery) {
  trackInputQuery.addEventListener("keypress", (e) => {
    if (e.key === "Enter") executeOrderTrack();
  });
}

// ==========================================================================
// MOBILE DRAWER & CATEGORY BUBBLES
// ==========================================================================
const mobileNavToggle = document.getElementById("mobileNavToggle");
const mobileNavDrawer = document.getElementById("mobileNavDrawer");
const mobileTrackOrderLink = document.getElementById("mobileTrackOrderLink");
const mobileBottomTrackBtn = document.getElementById("mobileBottomTrackBtn");

if (mobileNavToggle && mobileNavDrawer) {
  mobileNavToggle.addEventListener("click", () => mobileNavDrawer.classList.toggle("active"));
  mobileNavDrawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mobileNavDrawer.classList.remove("active"));
  });
}

if (mobileTrackOrderLink) {
  mobileTrackOrderLink.addEventListener("click", () => {
    if (mobileNavDrawer) mobileNavDrawer.classList.remove("active");
    openCustomerTrackModal();
  });
}
if (mobileBottomTrackBtn) mobileBottomTrackBtn.addEventListener("click", openCustomerTrackModal);

const categoryBubbles = document.querySelectorAll(".category-bubble-card");
const currentCategoryHeading = document.getElementById("currentCategoryHeading");

categoryBubbles.forEach(bubble => {
  bubble.addEventListener("click", () => {
    categoryBubbles.forEach(b => b.classList.remove("active"));
    bubble.classList.add("active");

    activeFilter = bubble.getAttribute("data-category-filter");
    currentPage = 1;
    const label = bubble.querySelector(".bubble-label") ? bubble.querySelector(".bubble-label").textContent : "Market";

    if (currentCategoryHeading) {
      currentCategoryHeading.textContent = activeFilter === "all"
        ? (currentLang === "te" ? "నేటి తాజా మార్కెట్" : "Today's Fresh Market")
        : label;
    }
    renderProductGrid();
  });
});

// ==========================================================================
// MULTI-ITEM SHOPPING BASKET
// ==========================================================================
let intibuttaCart = JSON.parse(localStorage.getItem("intibutta_cart") || "[]");
let isCartCheckoutMode = false;

function saveCartToStorage() {
  localStorage.setItem("intibutta_cart", JSON.stringify(intibuttaCart));
  updateFloatingCartBadge();
}

function updateFloatingCartBadge() {
  const pill = document.getElementById("floatingCartBtn");
  const countEl = document.getElementById("floatingCartCount");
  if (!pill || !countEl) return;

  const totalQty = intibuttaCart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;
  pill.style.display = totalQty > 0 ? "flex" : "none";
}

function addCurrentProductToCart() {
  if (!currentActiveProduct) return;

  const unitPrice = getEffectiveUnitPrice(currentActiveProduct);
  const blueprint = liveSummaryText ? liveSummaryText.textContent : "Standard Fresh Pack";
  const note = customPersonalNote ? customPersonalNote.value.trim() : "";

  const existingIndex = intibuttaCart.findIndex(
    item => item.id === currentActiveProduct.id && item.customization === blueprint
  );

  if (existingIndex > -1) {
    intibuttaCart[existingIndex].qty += selectedModalQty;
  } else {
    intibuttaCart.push({
      id: currentActiveProduct.id,
      title: getDisplayTitle(currentActiveProduct),
      category: `${currentActiveProduct.mainCategoryName} (${currentActiveProduct.subCategoryName})`,
      unitPrice: unitPrice,
      qty: selectedModalQty,
      customization: blueprint,
      note: note,
      image: (currentActiveProduct.images && currentActiveProduct.images[0]) || "images/logo1.png?v=2"
    });
  }

  saveCartToStorage();
  if (productModal) productModal.classList.remove("active");
  openCartDrawer();
}

function openCartDrawer() {
  renderCartDrawerItems();
  const drawer = document.getElementById("cartDrawerModal");
  if (drawer) drawer.classList.add("active");
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawerModal");
  if (drawer) drawer.classList.remove("active");
}

function changeCartItemQty(index, delta) {
  if (!intibuttaCart[index]) return;
  intibuttaCart[index].qty += delta;
  if (intibuttaCart[index].qty <= 0) intibuttaCart.splice(index, 1);
  saveCartToStorage();
  renderCartDrawerItems();
}

function getFreeDeliveryRule() {
  try {
    const saved = JSON.parse(localStorage.getItem("intibutta_delivery_rule") || "null");
    if (saved && typeof saved.threshold === "number") return saved;
  } catch (err) {}
  return { enabled: true, threshold: 299 };
}

function updateFreeDeliveryProgressBar(subtotal) {
  const wrap = document.getElementById("freeDeliveryProgressWrap");
  const textEl = document.getElementById("freeDeliveryProgressText");
  const fillEl = document.getElementById("freeDeliveryProgressFill");
  if (!wrap || !textEl || !fillEl) return;

  const rule = getFreeDeliveryRule();
  if (!rule.enabled) {
    wrap.style.display = "none";
    return;
  }

  wrap.style.display = "block";
  const threshold = Number(rule.threshold) || 299;
  const remaining = Math.max(0, threshold - subtotal);
  const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
  fillEl.style.width = pct + "%";

  if (remaining === 0 && subtotal > 0) {
    textEl.style.color = "#15803d";
    textEl.innerHTML = currentLang === "te"
      ? "🎉 మీకు <strong>ఉచిత అమలాపురం డెలివరీ</strong> లభించింది!"
      : "🎉 You unlocked <strong>FREE Amalapuram Delivery!</strong>";
  } else {
    textEl.style.color = "#1e293b";
    textEl.innerHTML = currentLang === "te"
      ? `ఉచిత డెలివరీ కోసం మరో <strong>₹${remaining}</strong> సరుకులు జత చేయండి!`
      : `Add <strong>₹${remaining}</strong> more for <strong>FREE Amalapuram delivery!</strong>`;
  }
}

function renderCartDrawerItems() {
  const container = document.getElementById("cartItemsContainer");
  const subtotalEl = document.getElementById("cartDrawerSubtotal");
  const checkoutBtn = document.getElementById("proceedCartCheckoutBtn");
  if (!container) return;

  if (intibuttaCart.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding: 30px 10px; color:#64748b; font-size:0.9rem;">Your Intibutta basket is empty. Add fresh vegetables, fruits, meat, or groceries!</div>`;
    if (subtotalEl) subtotalEl.textContent = "₹0";
    if (checkoutBtn) checkoutBtn.style.display = "none";
    updateFreeDeliveryProgressBar(0);
    return;
  }

  if (checkoutBtn) checkoutBtn.style.display = "block";
  let subtotal = 0;
  container.innerHTML = "";

  intibuttaCart.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.style.cssText = "display:flex; gap:10px; align-items:center; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:10px;";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.title}" onerror="this.src='images/logo1.png?v=2'" style="width:52px; height:52px; border-radius:8px; object-fit:cover; flex-shrink:0;">
      <div style="flex:1; min-width:0;">
        <div style="font-size:0.86rem; font-weight:700; color:#1e293b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.title}</div>
        <div style="font-size:0.72rem; color:#ea580c; font-weight:600;">${item.customization}</div>
        <div style="font-size:0.82rem; font-weight:700; color:#15803d; margin-top:2px;">₹${item.unitPrice} × ${item.qty} = ₹${lineTotal}</div>
      </div>
      <div style="display:flex; align-items:center; gap:6px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:3px 6px;">
        <button type="button" onclick="changeCartItemQty(${idx}, -1)" style="border:none; background:none; font-weight:800; color:#ea580c; cursor:pointer; padding:2px 6px;">−</button>
        <span style="font-size:0.84rem; font-weight:700; color:#1e293b;">${item.qty}</span>
        <button type="button" onclick="changeCartItemQty(${idx}, 1)" style="border:none; background:none; font-weight:800; color:#15803d; cursor:pointer; padding:2px 6px;">+</button>
      </div>
    `;
    container.appendChild(row);
  });

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  updateFreeDeliveryProgressBar(subtotal);
}

const addToCartModalBtn = document.getElementById("addToCartModalBtn");
if (addToCartModalBtn) addToCartModalBtn.addEventListener("click", addCurrentProductToCart);

const proceedCartCheckoutBtn = document.getElementById("proceedCartCheckoutBtn");
if (proceedCartCheckoutBtn) {
  proceedCartCheckoutBtn.addEventListener("click", () => {
    if (intibuttaCart.length === 0) return;
    isCartCheckoutMode = true;
    closeCartDrawer();

    const totalItems = intibuttaCart.reduce((sum, i) => sum + i.qty, 0);
    const itemsListSummary = intibuttaCart.map(i => `${i.qty}x ${i.title}`).join(", ");
    const customSummary = intibuttaCart.map(i => `${i.title}: ${i.customization}`).join(" | ");

    if (modalArtTitle) modalArtTitle.textContent = `Intibutta Basket (${totalItems} Items)`;
    if (modalArtCategory) modalArtCategory.textContent = itemsListSummary;
    if (modalCustomChoicePreview) modalCustomChoicePreview.textContent = customSummary;

    if (checkoutFormView) checkoutFormView.style.display = "block";
    if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
    if (orderSuccessView) orderSuccessView.style.display = "none";

    const codRadio = document.querySelector('input[name="paymentMethod"][value="COD"]');
    if (codRadio) codRadio.checked = true;
    if (checkoutUpiPanel) checkoutUpiPanel.style.display = "none";
    if (mainSubmitOrderBtn) {
      mainSubmitOrderBtn.style.display = "block";
      mainSubmitOrderBtn.disabled = false;
      mainSubmitOrderBtn.textContent = "Confirm & Place Order 🛵";
    }
    prefillSavedCustomerAddress();
    resetCheckoutPromoState();
    recalculateCheckoutTotals();
    if (orderModal) orderModal.classList.add("active");
  });
}

const _originalRecalculate = recalculateCheckoutTotals;
recalculateCheckoutTotals = function() {
  if (!isCartCheckoutMode) {
    _originalRecalculate();
    applyActiveDiscountToSummary();
    return;
  }

  enforceAmalapuramDeliveryGuard();
  const itemPriceNum = intibuttaCart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;
  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemPriceNum >= (Number(freeRule.threshold) || 299)) {
    deliveryFeeNum = 0;
  }

  currentCalculatedTotal = itemPriceNum + deliveryFeeNum;
  if (summaryItemPrice) summaryItemPrice.textContent = `₹${itemPriceNum.toLocaleString("en-IN")}`;
  if (summaryDeliveryFee) summaryDeliveryFee.textContent = deliveryFeeNum === 0 ? "FREE" : `+₹${deliveryFeeNum}`;
  if (summaryGrandTotal) summaryGrandTotal.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;
  if (modalArtPrice) modalArtPrice.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;

  applyActiveDiscountToSummary();

  const tempOrderRef = "IB-" + Math.floor(100000 + Math.random() * 900000);
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${encodeURIComponent(STORE_UPI_NAME)}&am=${currentCalculatedTotal}&cu=INR&tn=${encodeURIComponent(tempOrderRef)}`;
  if (formUpiQrImg) {
    formUpiQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(upiDeepLink)}`;
  }
};

const _originalCollectOrder = collectCurrentOrderData;
collectCurrentOrderData = function(paymentMode) {
  if (!isCartCheckoutMode) return _originalCollectOrder(paymentMode);

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const street = document.getElementById("custStreet").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const mapLink = custGpsMapLink ? custGpsMapLink.value : "";
  const slotSelect = document.getElementById("deliverySlotSelect");
  const chosenSlot = slotSelect ? slotSelect.value : "Morning Slot (7:30 AM - 10:30 AM)";

  const orderId = "IB-" + Math.floor(100000 + Math.random() * 900000);
  const itemsCombinedTitle = intibuttaCart.map(i => `${i.qty}x ${i.title}`).join(" + ");
  const categoriesCombined = [...new Set(intibuttaCart.map(i => i.category))].join(", ");
  const customCombined = intibuttaCart.map(i => `[${i.title}: ${i.customization}]`).join(" | ");
  const checkoutNote = (document.getElementById("orderCustomMessage")?.value || "").trim();

  const itemSubtotal = intibuttaCart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;
  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemSubtotal >= (Number(freeRule.threshold) || 299)) {
    deliveryFeeNum = 0;
  }
  const selectedOption = deliveryZoneSelect ? deliveryZoneSelect.options[deliveryZoneSelect.selectedIndex] : null;
  const zoneName = selectedOption ? (selectedOption.getAttribute("data-name") || "Amalapuram") : "Amalapuram";

  return {
    orderId: orderId,
    status: "Pending",
    customDeliveryDate: chosenSlot,
    item: itemsCombinedTitle,
    category: categoriesCombined,
    customSelection: checkoutNote ? `${customCombined} | Note: ${checkoutNote}` : customCombined,
    specialNotes: checkoutNote || "Basket Order",
    giftWrap: false,
    itemPrice: `₹${itemSubtotal}`,
    deliveryFee: `₹${deliveryFeeNum}`,
    deliveryZone: zoneName,
    price: `₹${currentCalculatedTotal}`,
    customerName: name,
    phone: phone,
    address: `${street}, ${city} - ${pincode}`,
    googleMapsLink: mapLink,
    payment: paymentMode,
    orderDate: new Date().toLocaleDateString("en-IN")
  };
};

const _originalFinalize = finalizeAndShowReceipt;
finalizeAndShowReceipt = function(orderData) {
  _originalFinalize(orderData);
  if (isCartCheckoutMode) {
    intibuttaCart = [];
    saveCartToStorage();
    isCartCheckoutMode = false;
  }
};

// ==========================================================================
// PROMO CODE SYSTEM
// ==========================================================================
function getStorePromoSettings() {
  const saved = localStorage.getItem("intibutta_promo_settings");
  if (saved) return JSON.parse(saved);
  return {
    enabled: true,
    code: "BUTTA10",
    type: "percent",
    value: 10,
    label: "10% OFF on your first Amalapuram basket"
  };
}

let activeAppliedPromo = null;

function syncStorePromoVisibility() {
  const settings = getStorePromoSettings();
  const couponContainer = document.querySelector(".coupon-box");
  const surpriseOfferPill = document.getElementById("surpriseOfferPill");
  if (couponContainer) couponContainer.style.display = settings.enabled ? "block" : "none";
  if (surpriseOfferPill) surpriseOfferPill.style.display = settings.enabled ? "flex" : "none";
}

function resetCheckoutPromoState() {
  activeAppliedPromo = null;
  const input = document.getElementById("couponInput");
  const feedback = document.getElementById("couponFeedback");
  const discountRow = document.getElementById("discountRow");
  if (input) input.value = "";
  if (feedback) feedback.style.display = "none";
  if (discountRow) discountRow.style.display = "none";
}

function applyActiveDiscountToSummary() {
  const discountRow = document.getElementById("discountRow");
  const discountDisplay = document.getElementById("discountValueDisplay");
  if (!activeAppliedPromo) {
    if (discountRow) discountRow.style.display = "none";
    return;
  }

  let discountAmount = 0;
  if (activeAppliedPromo.type === "percent") {
    discountAmount = Math.round((currentCalculatedTotal * activeAppliedPromo.value) / 100);
  } else if (activeAppliedPromo.type === "flat") {
    discountAmount = activeAppliedPromo.value;
  }

  currentCalculatedTotal = Math.max(0, currentCalculatedTotal - discountAmount);
  if (discountRow && discountDisplay) {
    discountDisplay.textContent = `-₹${discountAmount}`;
    discountRow.style.display = discountAmount > 0 ? "flex" : "none";
  }
  if (summaryGrandTotal) summaryGrandTotal.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;
  if (modalArtPrice) modalArtPrice.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;
}

function applyStorePromo(inputCode) {
  const settings = getStorePromoSettings();
  const feedback = document.getElementById("couponFeedback");
  const cleanInput = (inputCode || "").trim().toUpperCase();

  if (!settings.enabled || !cleanInput || cleanInput !== settings.code.toUpperCase()) {
    activeAppliedPromo = null;
    if (feedback) {
      feedback.textContent = "Invalid or inactive promo code.";
      feedback.style.color = "#dc2626";
      feedback.style.display = "block";
    }
    recalculateCheckoutTotals();
    return;
  }

  activeAppliedPromo = settings;
  const offerText = settings.type === "flat" ? `₹${settings.value} OFF` : `${settings.value}% OFF`;
  if (feedback) {
    feedback.textContent = `✅ Applied! (${offerText})`;
    feedback.style.color = "#15803d";
    feedback.style.display = "block";
  }
  recalculateCheckoutTotals();
}

const couponInput = document.getElementById("couponInput");
const applyCouponBtn = document.getElementById("applyCouponBtn");
if (applyCouponBtn && couponInput) {
  applyCouponBtn.addEventListener("click", () => applyStorePromo(couponInput.value));
}

// ==========================================================================
// CUSTOMER REVIEWS
// ==========================================================================
const defaultStarterReviews = [
  {
    author: "Srinivas K. (Edarapalli)",
    stars: 5,
    item: "Sunday Chicken & Veg Butta",
    comment: "Ordered Saturday night and received fresh skinless chicken and leafy greens at 8:15 AM sharp. Very convenient for Amalapuram!",
    date: "2 days ago"
  },
  {
    author: "Padmavathi R. (Clock Tower Area)",
    stars: 5,
    item: "Fresh Fruits & Kitchen Vegetable Box",
    comment: "Bananas, apples, gongura, and bendakaya were super fresh—just like picking them directly at the morning market.",
    date: "5 days ago"
  }
];

function getStoredReviews() {
  const stored = localStorage.getItem("intibutta_reviews");
  if (stored === null) {
    localStorage.setItem("intibutta_reviews", JSON.stringify(defaultStarterReviews));
    return defaultStarterReviews;
  }
  try { return JSON.parse(stored); } catch (e) { return []; }
}

function renderReviews() {
  const container = document.getElementById("reviewsDisplayGrid");
  if (!container) return;
  const reviews = getStoredReviews();
  container.innerHTML = "";

  reviews.forEach(rev => {
    const card = document.createElement("div");
    card.style.cssText = "background: #fff; padding: 20px; border-radius: 14px; border: 1px solid #e2e8f0; box-shadow: 0 4px 15px rgba(0,0,0,0.03); display: flex; flex-direction: column;";
    const starsHtml = "★".repeat(rev.stars) + "☆".repeat(5 - rev.stars);
    const itemTag = rev.item ? `<span style="font-size: 0.72rem; background: #f0fdf4; color: #15803d; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-bottom: 8px; display: inline-block;">${rev.item}</span>` : "";

    card.innerHTML = `
      <div style="color: #f59e0b; font-size: 1.1rem; margin-bottom: 6px;">${starsHtml}</div>
      ${itemTag}
      <p style="font-size: 0.88rem; color: #475569; line-height: 1.5; margin-bottom: 12px; flex-grow: 1;">"${rev.comment}"</p>
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-top: 1px solid #f1f5f9; padding-top: 8px;">
        <strong style="font-size: 0.84rem; color: #1e293b;">${rev.author}</strong>
        <span style="font-size: 0.74rem; color: #94a3b8;">${rev.date || "Amalapuram Buyer"}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

const toggleReviewFormBtn = document.getElementById("toggleReviewFormBtn");
const reviewSubmissionForm = document.getElementById("reviewSubmissionForm");
const cancelReviewBtn = document.getElementById("cancelReviewBtn");
const starRatingPicker = document.getElementById("starRatingPicker");
const reviewStarValue = document.getElementById("reviewStarValue");

if (toggleReviewFormBtn && reviewSubmissionForm) {
  toggleReviewFormBtn.addEventListener("click", () => {
    const isHidden = reviewSubmissionForm.style.display === "none";
    reviewSubmissionForm.style.display = isHidden ? "block" : "none";
    toggleReviewFormBtn.textContent = isHidden ? "▲ Close Form" : "✍️ Write a Review";
  });
}
if (cancelReviewBtn && reviewSubmissionForm) {
  cancelReviewBtn.addEventListener("click", () => {
    reviewSubmissionForm.style.display = "none";
    if (toggleReviewFormBtn) toggleReviewFormBtn.textContent = "✍️ Write a Review";
  });
}
if (starRatingPicker && reviewStarValue) {
  const stars = starRatingPicker.querySelectorAll("span");
  stars.forEach(s => {
    s.addEventListener("click", () => {
      const selected = parseInt(s.getAttribute("data-star"), 10);
      reviewStarValue.value = selected;
      stars.forEach(st => {
        st.style.color = parseInt(st.getAttribute("data-star"), 10) <= selected ? "#f59e0b" : "#cbd5e1";
      });
    });
  });
}
if (reviewSubmissionForm) {
  reviewSubmissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reviewAuthor").value.trim();
    const item = document.getElementById("reviewItemPurchased").value.trim();
    const comment = document.getElementById("reviewComment").value.trim();
    const stars = parseInt(reviewStarValue.value, 10) || 5;
    if (!name || !comment) return;

    const newReview = { author: name, stars, item, comment, date: "Just now" };
    const existing = getStoredReviews();
    existing.unshift(newReview);
    localStorage.setItem("intibutta_reviews", JSON.stringify(existing));

    fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "addReview", review: newReview })
    }).catch(() => {});

    renderReviews();
    reviewSubmissionForm.reset();
    reviewSubmissionForm.style.display = "none";
    if (toggleReviewFormBtn) toggleReviewFormBtn.textContent = "✍️ Write a Review";
    alert("✨ Thank you! Your review has been posted.");
  });
}

// Search & Sort Listeners
const storeSearchInput = document.getElementById("storeSearchInput");
const clearStoreSearchBtn = document.getElementById("clearStoreSearchBtn");
const storeSortSelect = document.getElementById("storeSortSelect");

if (storeSearchInput) {
  storeSearchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    currentPage = 1;
    if (clearStoreSearchBtn) clearStoreSearchBtn.style.display = currentSearchQuery ? "block" : "none";
    renderProductGrid();
  });
}
if (clearStoreSearchBtn && storeSearchInput) {
  clearStoreSearchBtn.addEventListener("click", () => {
    storeSearchInput.value = "";
    currentSearchQuery = "";
    currentPage = 1;
    clearStoreSearchBtn.style.display = "none";
    renderProductGrid();
  });
}
if (storeSortSelect) {
  storeSortSelect.addEventListener("change", (e) => {
    currentSortOrder = e.target.value;
    currentPage = 1;
    renderProductGrid();
  });
}

// Cloud Sync: If Google Sheet Products tab is empty, seed the 9 sample INTIBUTTA items into it automatically
async function syncStorefrontFromCloud() {
  if (!GOOGLE_SHEET_WEBHOOK_URL) return;
  try {
    const res = await fetch(`${GOOGLE_SHEET_WEBHOOK_URL}?t=${Date.now()}`);
    const data = await res.json();
    if (data && data.result === "success") {
      if (isValidIntibuttaCatalog(data.products)) {
        localStorage.setItem("intibutta_products", JSON.stringify(data.products));
        renderProductGrid();
      } else if (Array.isArray(data.products) && data.products.length === 0) {
        localStorage.setItem("intibutta_products", JSON.stringify(defaultStarterProducts));
        renderProductGrid();
        seedStarterCatalogToSheet(defaultStarterProducts);
      }
      if (Array.isArray(data.reviews)) {
        localStorage.setItem("intibutta_reviews", JSON.stringify(data.reviews));
        renderReviews();
      }
      if (data.promo && typeof data.promo === "object") {
        localStorage.setItem("intibutta_promo_settings", JSON.stringify(data.promo));
        syncStorePromoVisibility();
      }
      if (data.deliveryRule) {
        localStorage.setItem("intibutta_delivery_rule", JSON.stringify(data.deliveryRule));
      }
    }
  } catch (err) {}
}

// Initialize Everything
applyStoreLanguage();
renderProductGrid();
renderReviews();
updateFloatingCartBadge();
syncStorePromoVisibility();
syncStorefrontFromCloud();