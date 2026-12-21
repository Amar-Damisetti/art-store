const STORE_WHATSAPP_NUMBER = "919491396383";
const STORE_UPI_ID = "7842161638@ibl";
const STORE_UPI_NAME = "INTIBUTTA";
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzHfZ1iBj5eNPNeZi_hBTSLijoKjAnsFTbd0m54dS5fFxYAhYDdD9M2w4ezQJjI5vFVUg/exec";
const AMALAPURAM_LOCAL_PINCODES = ["533201", "533202", "533210", "533211", "533212", "533213", "533214", "533215", "533220", "533221", "533222"];

let currentLang = localStorage.getItem("intibutta_lang") || "en";

const I18N_DICT = {
  en: {
    pwaTitle: "Install INTIBUTTA App",
    pwaSub: "Morning & evening Amalapuram delivery",
    pwaInstallBtn: "Install",
    brandTitle: "INTIBUTTA",
    brandTagline: "ఇంటిబుట్ట • AMALAPURAM FRESH",
    navHome: "Home",
    navCategories: "Categories",
    navShop: "Daily Market",
    navSlots: "Delivery Timings",
    navReviews: "Reviews",
    navTrack: "📍 Track Order",
    navTrackShort: "Track",
    mobNavHome: "🏠 Home",
    mobNavCat: "🥬 Vegetables, Fruits, Meat & Groceries",
    mobNavShop: "🛒 Today's Fresh Stock",
    mobNavSlots: "🛵 Morning & Evening Slots",
    mobNavRev: "⭐ Customer Reviews",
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
    sortFeatured: "✨ Sort: Daily Essentials",
    sortLowHigh: "💰 Price: Low to High",
    sortHighLow: "💎 Price: High to Low",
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
    revRatingLabel: "Your Rating *",
    revNameLabel: "Your Name *",
    revItemsLabel: "Items Ordered",
    revCommentLabel: "Your Review *",
    btnCancel: "Cancel",
    btnPostReview: "Post Review ⭐",
    footerTitle: "INTIBUTTA — ఇంటిబుట్ట",
    footerLoc: "Amalapuram, Konaseema District, AP (533201)",
    footerCopy: "© 2026 INTIBUTTA. Fresh Vegetables, Fruits, Meat & Daily Groceries.",
    qvLocalBadge: "📍 Amalapuram Local Delivery (533201 & nearby areas) • Morning & Evening Slots",
    qvWeightLabel: "⚖️ Select Weight / Pack Size:",
    qvQtyLabel: "🔢 Quantity:",
    qvCutLabel: "🔪 Select Cut Style / Cleaning Preference:",
    qvFreshPrefLabel: "🌿 Freshness Preference:",
    qvPrefRegular: "✅ Standard Fresh",
    qvPrefFirm: "🌱 Firm / Next-Day Use",
    qvNoteLabel: "✍️ Kitchen / Cutting Note (Optional):",
    qvSelectedLabel: "Selected Option:",
    qvSoldOutMsg: "🚫 Out of Stock for Today — Message on WhatsApp for tomorrow morning's batch!",
    qvAddBasketBtn: "🛒 Add to Intibutta (Combine Items)",
    qvBuyNowBtn: "⚡ Order Now (Single Item Checkout)",
    qvWhatsappBtn: "💬 Quick Order on WhatsApp",
    coTag: "INTIBUTTA AMALAPURAM CHECKOUT",
    coTitle: "Delivery Slot & Order Summary",
    coStep1Slot: "⏰ 1. Choose Preferred Delivery Slot *",
    coSlotMorning: "🌅 Morning Fresh Slot (7:30 AM – 10:30 AM)",
    coSlotEvening: "🌆 Evening Market Slot (5:00 PM – 8:00 PM)",
    coStep2Addr: "2. Contact & Amalapuram Address",
    coGpsBtn: "📍 Drop GPS Pin",
    coNameLabel: "Full Name *",
    coPhoneLabel: "Mobile Number *",
    coStreetLabel: "Door No., Street / Colony, Landmark *",
    coCityLabel: "Town / Village *",
    coPinLabel: "Pincode *",
    coStep3Area: "3. Amalapuram Delivery Area",
    coAreaWarn: "📍 <strong>Amalapuram Service Area Only:</strong> We currently deliver fresh vegetables, fruits, meat & groceries across Amalapuram & nearby villages (533201–533222).",
    coZoneTown: "🛵 Amalapuram Town (Within 5 km) — +₹25",
    coZoneVillage: "🏍️ Nearby Villages (Edarapalli, Indupalli, Bandarulanka) — +₹40",
    coZonePickup: "🏬 Self Pickup (Amalapuram) — ₹0 Free",
    coItemsSubtotal: "Items Subtotal:",
    coDelFee: "Delivery Fee:",
    coPromoLabel: "Have a Promo Code?",
    coApplyBtn: "Apply",
    coDiscount: "Coupon Discount:",
    coGrandTotal: "Grand Total:",
    coStep4Pay: "4. Payment Method",
    coPayCod: "Cash / UPI at Doorstep (COD)",
    coPayUpi: "Pay Now via UPI (PhonePe / GPay / Paytm)",
    coUpiTapHint: "Tap your UPI app to pay now:",
    coUpiScanHint: "Scan QR code with any UPI app",
    coSubmitBtn: "Confirm & Place Order 🛵",
    coVerifyingTitle: "Verifying Your Payment...",
    coVerifyingSub: "Generating your INTIBUTTA order receipt.",
    coWhatsappBtn: "💬 WhatsApp",
    coTrackBtn: "📍 Track",
    trTag: "LIVE DELIVERY TRACKER",
    trTitle: "Track Your Intibutta",
    trSearchBtn: "Track 🔍",
    trNotFound: "No active orders found matching that ID or phone number.",
    couponPill: "Offer Code",
    vouchTitle: "Amalapuram Special Offer!",
    vouchUseCode: "USE CODE AT CHECKOUT",
    vouchCopyBtn: "📋 Copy Code & Shop",
    vouchCopied: '✅ Code copied! Paste & click "Apply" at checkout.'
  },
  te: {
    pwaTitle: "ఇంటిబుట్ట యాప్ ఇన్‌స్టాల్ చేయండి",
    pwaSub: "అమలాపురంలో ఉదయం & సాయంత్రం డెలివరీ",
    pwaInstallBtn: "ఇన్‌స్టాల్",
    brandTitle: "ఇంటిబుట్ట",
    brandTagline: "INTIBUTTA • అమలాపురం తాజా మార్కెట్",
    navHome: "హోమ్",
    navCategories: "విభాగాలు",
    navShop: "నేటి మార్కెట్",
    navSlots: "డెలివరీ సమయాలు",
    navReviews: "అభిప్రాయాలు",
    navTrack: "📍 ఆర్డర్ ట్రాక్",
    navTrackShort: "ట్రాక్",
    mobNavHome: "🏠 హోమ్",
    mobNavCat: "🥬 కూరగాయలు, పండ్లు, మాంసం & కిరాణా",
    mobNavShop: "🛒 నేటి తాజా సరుకులు",
    mobNavSlots: "🛵 ఉదయం & సాయంత్రం స్లాట్లు",
    mobNavRev: "⭐ కస్టమర్ అభిప్రాయాలు",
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
    sortFeatured: "✨ వరుస: ముఖ్యమైనవి",
    sortLowHigh: "💰 ధర: తక్కువ నుండి ఎక్కువ",
    sortHighLow: "💎 ధర: ఎక్కువ నుండి తక్కువ",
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
    revRatingLabel: "మీ రేటింగ్ *",
    revNameLabel: "మీ పేరు *",
    revItemsLabel: "కొన్న సరుకులు",
    revCommentLabel: "మీ అభిప్రాయం *",
    btnCancel: "రద్దు చేయండి",
    btnPostReview: "అభిప్రాయం పంపండి ⭐",
    footerTitle: "ఇంటిబుట్ట — INTIBUTTA",
    footerLoc: "అమలాపురం, కోనసీమ జిల్లా, ఆంధ్రప్రదేశ్ (533201)",
    footerCopy: "© 2026 ఇంటిబుట్ట (INTIBUTTA). తాజా కూరగాయలు, పండ్లు, మాంసం & కిరాణా సరుకులు.",
    qvLocalBadge: "📍 అమలాపురం లోకల్ డెలివరీ (533201 & పరిసర ప్రాంతాలు) • ఉదయం & సాయంత్రం స్లాట్లు",
    qvWeightLabel: "⚖️ బరువు / ప్యాక్ సైజు ఎంచుకోండి:",
    qvQtyLabel: "🔢 పరిమాణం (Quantity):",
    qvCutLabel: "🔪 కటింగ్ రకం ఎంచుకోండి:",
    qvFreshPrefLabel: "🌿 తాజాదనం ఎంపిక:",
    qvPrefRegular: "✅ సాధారణ తాజా ఎంపిక",
    qvPrefFirm: "🌱 రేపటి వంట కోసం (గట్టివి)",
    qvNoteLabel: "✍️ వంట / కటింగ్ సూచన (ఐచ్ఛికం):",
    qvSelectedLabel: "మీరు ఎంచుకున్నవి:",
    qvSoldOutMsg: "🚫 నేటి స్టాక్ అయిపోయింది — రేపు ఉదయం బ్యాచ్ కోసం WhatsApp లో మెసేజ్ చేయండి!",
    qvAddBasketBtn: "🛒 ఇంటిబుట్టలో వేయండి (మరిన్ని జత చేయండి)",
    qvBuyNowBtn: "⚡ ఇప్పుడే ఆర్డర్ చేయండి",
    qvWhatsappBtn: "💬 WhatsApp లో ఆర్డర్ చేయండి",
    coTag: "ఇంటిబుట్ట అమలాపురం చెకౌట్",
    coTitle: "డెలివరీ స్లాట్ & ఆర్డర్ వివరాలు",
    coStep1Slot: "⏰ 1. డెలివరీ స్లాట్ ఎంచుకోండి *",
    coSlotMorning: "🌅 ఉదయం స్లాట్ (7:30 AM – 10:30 AM)",
    coSlotEvening: "🌆 సాయంత్రం స్లాట్ (5:00 PM – 8:00 PM)",
    coStep2Addr: "2. మీ పేరు & అమలాపురం చిరునామా",
    coGpsBtn: "📍 GPS లొకేషన్ పిన్",
    coNameLabel: "పూర్తి పేరు *",
    coPhoneLabel: "మొబైల్ నంబర్ *",
    coStreetLabel: "ఇంటి నంబర్, వీధి / కాలనీ, గుర్తు *",
    coCityLabel: "పట్టణం / గ్రామం *",
    coPinLabel: "పిన్‌కోడ్ *",
    coStep3Area: "3. అమలాపురం డెలివరీ ప్రాంతం",
    coAreaWarn: "📍 <strong>అమలాపురం ప్రాంతానికి మాత్రమే:</strong> మేము ప్రస్తుతం అమలాపురం & సమీప గ్రామాలకు (533201–533222) మాత్రమే డెలివరీ చేస్తున్నాము.",
    coZoneTown: "🛵 అమలాపురం టౌన్ (5 కి.మీ లోపు) — +₹25",
    coZoneVillage: "🏍️ సమీప గ్రామాలు (ఎడరపల్లి, ఇందుపల్లి, బండారులంక) — +₹40",
    coZonePickup: "🏬 నేరుగా స్టోర్ నుండి తీసుకోవడం — ₹0 ఉచితం",
    coItemsSubtotal: "సరుకుల మొత్తం ధర:",
    coDelFee: "డెలివరీ ఛార్జీ:",
    coPromoLabel: "ఆఫర్ కోడ్ ఉందా?",
    coApplyBtn: "వర్తించు",
    coDiscount: "కూపన్ తగ్గింపు:",
    coGrandTotal: "మొత్తం చెల్లించాల్సిన ధర:",
    coStep4Pay: "4. చెల్లింపు విధానం",
    coPayCod: "డెలివరీ సమయంలో నగదు / UPI (COD)",
    coPayUpi: "ఇప్పుడే UPI ద్వారా చెల్లించండి (PhonePe / GPay)",
    coUpiTapHint: "చెల్లించడానికి మీ UPI యాప్‌పై నొక్కండి:",
    coUpiScanHint: "ఏదైనా UPI యాప్‌తో QR స్కాన్ చేయండి",
    coSubmitBtn: "ఆర్డర్ నిర్ధారించండి 🛵",
    coVerifyingTitle: "చెల్లింపు పరిశీలించబడుతోంది...",
    coVerifyingSub: "మీ ఇంటిబుట్ట రసీదు సిద్ధమవుతోంది.",
    coWhatsappBtn: "💬 వాట్సాప్",
    coTrackBtn: "📍 ట్రాక్",
    trTag: "లైవ్ డెలివరీ ట్రాకర్",
    trTitle: "మీ ఇంటిబుట్ట ఆర్డర్ ట్రాక్ చేయండి",
    trSearchBtn: "ట్రాక్ 🔍",
    trNotFound: "ఈ ఆర్డర్ ID లేదా ఫోన్ నంబర్‌తో ఆర్డర్లు ఏవీ కనుగొనబడలేదు.",
    couponPill: "ఆఫర్ కోడ్",
    vouchTitle: "అమలాపురం ప్రత్యేక ఆఫర్!",
    vouchUseCode: "చెకౌట్ వద్ద ఈ కోడ్ వాడండి",
    vouchCopyBtn: "📋 కోడ్ కాపీ చేసి షాపింగ్ చేయండి",
    vouchCopied: '✅ కోడ్ కాపీ అయింది! ఆర్డర్ ఫారమ్‌లో పేస్ట్ చేసి "వర్తించు" నొక్కండి.'
  }
};

function applyStoreLanguage() {
  const dict = I18N_DICT[currentLang] || I18N_DICT.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  const switchLabel = document.getElementById("langSwitchLabel");
  if (switchLabel) switchLabel.textContent = currentLang === "en" ? "తెలుగు" : "English";

  const isTe = currentLang === "te";
  const placeholders = {
    storeSearchInput: isTe ? "🔍 వంకాయ, పండ్లు, చికెన్, చేపలు, బియ్యం వెతకండి..." : "🔍 Search brinjal, fruits, chicken, fish, rice, or 'under 100'...",
    customPersonalNote: isTe ? "ఉదా: 'మీడియం ముక్కలు కట్ చేయండి' లేదా 'లేత వంకాయలు'" : "e.g. 'Medium curry pieces' or 'Tender brinjals'",
    orderCustomMessage: isTe ? "ఏదైనా అదనపు సూచన (ఉదా: 'గేటు వద్ద కాల్ చేయండి')..." : "Any extra instruction (e.g. 'Call at gate', 'Pack chicken & vegetables separately')...",
    custName: isTe ? "మీ పూర్తి పేరు" : "Name",
    custPhone: isTe ? "10 అంకెల మొబైల్ నంబర్" : "10-digit number",
    custStreet: isTe ? "ఉదా: గడియార స్తంభం దగ్గర, ఎడరపల్లి, అమలాపురం" : "e.g. Near Clock Tower, Edarapalli, Amalapuram",
    couponInput: isTe ? "ఉదా: BUTTA10" : "e.g. BUTTA10",
    trackInputQuery: isTe ? "ఆర్డర్ ID (ఉదా: IB-123456) లేదా ఫోన్ నంబర్" : "Enter Order ID (e.g. IB-123456) or Mobile",
    reviewAuthor: isTe ? "ఉదా: శ్రీనివాస్ కె." : "e.g. Srinivas K.",
    reviewItemPurchased: isTe ? "ఉదా: చికెన్ & కూరగాయల బుట్ట" : "e.g. Sunday Chicken & Veg Butta",
    reviewComment: isTe ? "కూరగాయల తాజాదనం & డెలివరీ ఎలా ఉంది?" : "How was the freshness & delivery timing?"
  };
  Object.entries(placeholders).forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = text;
  });

  const headingEl = document.getElementById("currentCategoryHeading");
  if (headingEl && activeFilter === "all") {
    headingEl.textContent = isTe ? "నేటి తాజా మార్కెట్" : "Today's Fresh Market";
  }
}

function toggleStoreLanguage() {
  currentLang = currentLang === "en" ? "te" : "en";
  localStorage.setItem("intibutta_lang", currentLang);
  applyStoreLanguage();
  applyStoreAvailabilityUI();
  renderProductGrid();
  if (currentActiveProduct && productModal && productModal.classList.contains("active")) {
    openQuickView(currentActiveProduct);
  }
}

const defaultStarterProducts = [
  {
    id: "ib_veg_1",
    title: "Konaseema Tender Brinjal & Ladies Finger Mix (Vankaya & Bendakaya)",
    titleTe: "లేత వంకాయలు & బెండకాయల ప్యాక్",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    mainCategoryNameTe: "తాజా కూరగాయలు",
    subCategory: "vegetables",
    subCategoryName: "Daily Vegetables",
    subCategoryNameTe: "రోజువారీ కూరగాయలు",
    originalPrice: "₹90",
    discountPrice: "₹68",
    discountBadge: "MORNING PICK",
    description: "Seedless, glossy purple brinjals ideal for Gutti Vankaya paired with crisp, tender ladies finger harvested early morning from local Konaseema farms.",
    descriptionTe: "గుత్తి వంకాయకు అనువైన లేత నల్ల వంకాయలు మరియు ఉదయం కోనసీమ తోటల నుండి కోసిన తాజా లేత బెండకాయల ప్యాక్.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "1 kg Combo (500g each)", price: 68 }, { label: "2 kg Family Combo (1kg each)", price: 130 }],
    images: ["https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_veg_2",
    title: "Intibutta Weekly Kitchen Vegetable Saver Box (5 kg)",
    titleTe: "ఇంటిబుట్ట వారాంతపు కూరగాయల పెట్టె (5 కిలోలు)",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    mainCategoryNameTe: "తాజా కూరగాయలు",
    subCategory: "vegetables",
    subCategoryName: "Weekly Saver Box",
    subCategoryNameTe: "వారాంతపు ప్యాక్",
    originalPrice: "₹340",
    discountPrice: "₹265",
    discountBadge: "SAVE ₹75",
    description: "Complete 5-day kitchen vegetable box: 1.5kg Kurnool Onions, 1kg Potatoes, 1kg Country Tomatoes, 500g Carrots, 500g Ridge Gourd (Beerakaya), 250g Green Chillies & 250g Ginger-Garlic.",
    descriptionTe: "5 రోజులకు సరిపడా పూర్తి కూరగాయల బుట్ట: 1.5 కిలో ఉల్లిపాయలు, 1 కిలో బంగాళదుంపలు, 1 కిలో నాటు టమాటాలు, 500గ్రా క్యారెట్, 500గ్రా బీరకాయలు, పచ్చిమిర్చి & అల్లం-వెల్లుల్లి.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "5 kg Standard Box", price: 265 }, { label: "8 kg Joint Family Box", price: 410 }],
    images: ["https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_fruit_1",
    title: "Konaseema Chakkerakeli Bananas & Sweet Apples Basket",
    titleTe: "కోనసీమ చక్కెరకేళి అరటిపండ్లు & ఆపిల్స్ బుట్ట",
    mainCategory: "fruits",
    mainCategoryName: "Fresh Fruits",
    mainCategoryNameTe: "తాజా పండ్లు",
    subCategory: "fruits",
    subCategoryName: "Daily Fruits",
    subCategoryNameTe: "రోజువారీ పండ్లు",
    originalPrice: "₹180",
    discountPrice: "₹145",
    discountBadge: "FARM SWEET",
    description: "Naturally ripened Konaseema Chakkerakeli bananas paired with crisp, juicy Shimla apples and sweet pomegranates for the whole family.",
    descriptionTe: "సహజంగా పండిన కోనసీమ చక్కెరకేళి అరటిపండ్లు మరియు తియ్యని సిమ్లా ఆపిల్స్ కుటుంబం అందరి కోసం.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "1 Dozen Bananas + 500g Apples", price: 145 }, { label: "Family Fruit Basket (3 kg)", price: 280 }],
    images: ["https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_leafy_1",
    title: "Red-Stem Gongura, Palak & Curry Leaves Morning Bundle",
    titleTe: "ఎర్ర గోంగూర, పాలకూర & కరివేపాకు కట్టలు",
    mainCategory: "vegetables",
    mainCategoryName: "Fresh Vegetables",
    mainCategoryNameTe: "తాజా కూరగాయలు",
    subCategory: "leafy",
    subCategoryName: "Leafy Greens",
    subCategoryNameTe: "ఆకుకూరలు",
    originalPrice: "₹65",
    discountPrice: "₹48",
    discountBadge: "FARM FRESH",
    description: "Tangy Andhra red-stem Gongura, tender spinach bunches, aromatic curry leaves, and fresh coriander rinsed clean and packed in breathable paper wraps.",
    descriptionTe: "పుల్లటి ఎర్ర గోంగూర, లేత పాలకూర కట్టలు, సువాసనగల కరివేపాకు మరియు తాజా కొత్తిమీర కట్టలు.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "4-Bunch Daily Pack", price: 48 }, { label: "8-Bunch Double Pack", price: 90 }],
    images: ["https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_1",
    title: "Farm-Fresh Skinless Broiler Chicken (Cut After Order)",
    titleTe: "తాజా స్కిన్‌లెస్ బ్రాయిలర్ చికెన్ (ఆర్డర్ తర్వాతే కటింగ్)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    mainCategoryNameTe: "తాజా మాంసం & చేపలు",
    subCategory: "meat",
    subCategoryName: "Fresh Chicken",
    subCategoryNameTe: "తాజా చికెన్",
    originalPrice: "₹280",
    discountPrice: "₹240",
    discountBadge: "CUT ON ORDER",
    description: "Hygienically dressed and cut only after you place your order so it reaches your Amalapuram doorstep chilled and fresh—never pre-cut or stored overnight.",
    descriptionTe: "మీరు ఆర్డర్ చేసిన తర్వాతే శుభ్రంగా డ్రెస్సింగ్ చేసి కట్ చేయబడుతుంది. నిల్వ ఉంచిన మాంసం కాదు—నేరుగా మీ ఇంటికి తాజాగా వస్తుంది.",
    inStock: true,
    customizable: true,
    customOptions: ["Medium Curry Cut (Skinless)", "With-Skin Curry Cut", "Biryani Large Joint Pieces", "Boneless Breast Cubes", "Include Cleaned Liver & Gizzard"],
    packSizes: [{ label: "500g", price: 125 }, { label: "1 kg", price: 240 }, { label: "2 kg (Sunday Feast Pack)", price: 470 }],
    images: ["https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_2",
    title: "Godavari Fresh Rohu / Korameenu Fish Steaks (Cleaned & Cut)",
    titleTe: "తాజా గోదావరి చేప ముక్కలు (శుభ్రం చేసి కట్ చేసినవి)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    mainCategoryNameTe: "తాజా మాంసం & చేపలు",
    subCategory: "meat",
    subCategoryName: "Fresh Seafood",
    subCategoryNameTe: "తాజా చేపలు",
    originalPrice: "₹360",
    discountPrice: "₹310",
    discountBadge: "GODAVARI CATCH",
    description: "Freshwater fish sourced early morning in Konaseema, descaled, washed with rock salt & turmeric, and sliced into uniform pulusu or fry pieces.",
    descriptionTe: "ఉదయం కోనసీమ చెరువుల నుండి తెచ్చిన తాజా చేపలను రాళ్ల ఉప్పు & పసుపుతో శుభ్రం చేసి పులుసు లేదా వేపుడు ముక్కలుగా కట్ చేస్తాము.",
    inStock: true,
    customizable: true,
    customOptions: ["Pulusu Curry Cut (With Head & Tail)", "Tawa Fry Ring Slices", "Boneless Fish Fillets"],
    packSizes: [{ label: "500g Cleaned Weight", price: 165 }, { label: "1 kg Cleaned Weight", price: 310 }],
    images: ["https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_meat_3",
    title: "Tender Potlam Goat Mutton (Sunday & Festival Special)",
    titleTe: "లేత పొట్టేలు మటన్ (తాజా ఉదయం కటింగ్)",
    mainCategory: "meat",
    mainCategoryName: "Fresh Meat & Seafood",
    mainCategoryNameTe: "తాజా మాంసం & చేపలు",
    subCategory: "meat",
    subCategoryName: "Fresh Mutton",
    subCategoryNameTe: "తాజా మటన్",
    originalPrice: "₹920",
    discountPrice: "₹840",
    discountBadge: "PREMIUM CUT",
    description: "Young, tender goat meat sourced fresh each morning in Amalapuram. Cleanly trimmed and portioned to your exact curry or biryani cut.",
    descriptionTe: "అమలాపురంలో ఉదయం సేకరించిన లేత పొట్టేలు మటన్. మీ కూర లేదా బిర్యానీ అవసరానికి తగినట్లు కట్ చేసి అందిస్తాము.",
    inStock: true,
    customizable: true,
    customOptions: ["Medium Curry Cut (Bone-in)", "Biryani Nalli & Chaap Pieces", "Minced Mutton Keema", "Boneless Mutton"],
    packSizes: [{ label: "500g", price: 430 }, { label: "1 kg", price: 840 }],
    images: ["https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_groc_1",
    title: "Godavari Aged Sona Masoori Rice (Old Crop)",
    titleTe: "పాత గోదావరి సోనా మసూరి బియ్యం",
    mainCategory: "groceries",
    mainCategoryName: "Daily Groceries",
    mainCategoryNameTe: "కిరాణా సరుకులు",
    subCategory: "groceries",
    subCategoryName: "Rice & Grains",
    subCategoryNameTe: "బియ్యం & ధాన్యాలు",
    originalPrice: "₹350",
    discountPrice: "₹299",
    discountBadge: "BESTSELLER",
    description: "12-month aged, non-sticky, aromatic Sona Masoori rice milled cleanly for soft everyday steamed rice and pulihora.",
    descriptionTe: "12 నెలల పాత పంట సోనా మసూరి బియ్యం. అన్నం పొడిపొడిగా మరియు మృదువుగా ఉంటుంది.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "5 kg Bag", price: 299 }, { label: "10 kg Bag", price: 585 }, { label: "26 kg Full Sack", price: 1470 }],
    images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"]
  },
  {
    id: "ib_groc_2",
    title: "Complete Monthly Kitchen Dal, Oil & Tamarind Basket",
    titleTe: "నెలవారీ పప్పులు, వంట నూనె & చింతపండు బుట్ట",
    mainCategory: "groceries",
    mainCategoryName: "Daily Groceries",
    mainCategoryNameTe: "కిరాణా సరుకులు",
    subCategory: "groceries",
    subCategoryName: "Grocery Combos",
    subCategoryNameTe: "కిరాణా కాంబో",
    originalPrice: "₹680",
    discountPrice: "₹569",
    discountBadge: "SAVE ₹111",
    description: "All-in-one pantry refill: 1L Sunflower Oil, 1kg Toor Dal (Kandi Pappu), 500g Minapa Gullu (Urad Dal), 500g Pesarapappu, 250g Seedless Tamarind & 1kg Crystal Salt.",
    descriptionTe: "ఇంటి కిరాణా పూర్తి ప్యాక్: 1 లీటర్ సన్‌ఫ్లవర్ నూనె, 1 కిలో కందిపప్పు, 500గ్రా మినపగుళ్లు, 500గ్రా పెసరపప్పు, 250గ్రా చింతపండు & 1 కిలో ఉప్పు.",
    inStock: true,
    customizable: false,
    customOptions: [],
    packSizes: [{ label: "Standard Pantry Pack", price: 569 }],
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
    if (isValidIntibuttaCatalog(parsed)) return parsed;
  } catch (e) {}
  localStorage.setItem("intibutta_products", JSON.stringify(defaultStarterProducts));
  return defaultStarterProducts;
}

function getDisplayTitle(prod) {
  return (currentLang === "te" && prod.titleTe) ? prod.titleTe : prod.title;
}

function getDisplayDescription(prod) {
  return (currentLang === "te" && prod.descriptionTe) ? prod.descriptionTe : prod.description;
}

function getDisplayCategoryLine(prod) {
  if (currentLang === "te") {
    const mainTe = prod.mainCategoryNameTe || {
      vegetables: "తాజా కూరగాయలు",
      fruits: "తాజా పండ్లు",
      leafy: "ఆకుకూరలు",
      meat: "తాజా మాంసం & చేపలు",
      groceries: "కిరాణా సరుకులు"
    }[(prod.mainCategory || "").toLowerCase()] || prod.mainCategoryName;
    return `${mainTe} • ${prod.subCategoryNameTe || prod.subCategoryName}`;
  }
  return `${prod.mainCategoryName || prod.mainCategory} • ${prod.subCategoryName || prod.subCategory}`;
}

let activeFilter = "all";
let currentSearchQuery = "";
let currentSortOrder = "featured";
let currentPage = 1;
const ITEMS_PER_PAGE = 6;

function renderPaginationControls(totalItems) {
  const container = document.getElementById("paginationControls");
  if (!container) return;

  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  if (totalItems === 0) {
    container.style.display = "none";
    container.innerHTML = "";
    return;
  }

  container.style.display = "flex";
  container.style.flexWrap = "nowrap";
  container.style.overflowX = "auto";
  container.style.justifyContent = "center";
  container.style.gap = "6px";

  const isTe = currentLang === "te";
  const prevLabel = isTe ? "← మునుపటి" : "← Prev";
  const nextLabel = isTe ? "తదుపరి →" : "Next →";
  const btnBase = "flex: 0 0 auto; white-space: nowrap; padding: 7px 11px; border-radius: 9px; font-weight: 700; font-size: 0.8rem; cursor: pointer;";

  let html = `<button type="button" onclick="goToStorePage(${currentPage - 1})" ${currentPage === 1 ? "disabled" : ""} style="${btnBase} border: 1.5px solid #bbf7d0; background: ${currentPage === 1 ? "#f1f5f9" : "#ffffff"}; color: ${currentPage === 1 ? "#94a3b8" : "#15803d"}; cursor: ${currentPage === 1 ? "not-allowed" : "pointer"};">${prevLabel}</button>`;

  for (let i = 1; i <= totalPages; i++) {
    const isActive = i === currentPage;
    html += `<button type="button" onclick="goToStorePage(${i})" style="${btnBase} border: 1.5px solid ${isActive ? "#15803d" : "#cbd5e1"}; background: ${isActive ? "#15803d" : "#ffffff"}; color: ${isActive ? "#ffffff" : "#1e293b"};">${i}</button>`;
  }

  html += `<button type="button" onclick="goToStorePage(${currentPage + 1})" ${currentPage >= totalPages ? "disabled" : ""} style="${btnBase} border: 1.5px solid #bbf7d0; background: ${currentPage >= totalPages ? "#f1f5f9" : "#ffffff"}; color: ${currentPage >= totalPages ? "#94a3b8" : "#15803d"}; cursor: ${currentPage >= totalPages ? "not-allowed" : "pointer"};">${nextLabel}</button>`;

  container.innerHTML = html;
}

function goToStorePage(pageNum) {
  currentPage = pageNum;
  renderProductGrid();
  const storeSection = document.getElementById("store");
  if (storeSection) storeSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getNumericPrice(priceStr) {
  return parseInt((priceStr || "0").replace(/[^0-9]/g, ""), 10) || 0;
}

function renderProductGrid() {
  const productGrid = document.getElementById("productGrid");
  if (!productGrid) return;
  const products = getProducts();
  productGrid.innerHTML = "";

  let filtered = products.filter(p => {
    if (activeFilter === "all") return true;
    const k = activeFilter.toLowerCase();
    return (p.subCategory || "").toLowerCase().includes(k) || (p.mainCategory || "").toLowerCase().includes(k) || (p.subCategoryName || "").toLowerCase().includes(k) || (p.title || "").toLowerCase().includes(k);
  });

  if (currentSearchQuery) {
    const q = currentSearchQuery.toLowerCase().trim();
    const underMatch = q.match(/(?:under|below|less than|<)\s*₹?\s*(\d+)/);
    if (underMatch) {
      const maxPrice = parseInt(underMatch[1], 10);
      filtered = filtered.filter(p => getNumericPrice(p.discountPrice) <= maxPrice);
    } else {
      filtered = filtered.filter(p => [p.title, p.titleTe, p.description, p.descriptionTe, p.mainCategoryName, p.subCategoryName, ...(Array.isArray(p.customOptions) ? p.customOptions : [])].join(" ").toLowerCase().includes(q));
    }
  }

  if (currentSortOrder === "price_asc") filtered.sort((a, b) => getNumericPrice(a.discountPrice) - getNumericPrice(b.discountPrice));
  else if (currentSortOrder === "price_desc") filtered.sort((a, b) => getNumericPrice(b.discountPrice) - getNumericPrice(a.discountPrice));

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:#64748b;">${currentLang === "te" ? "ఈ విభాగంలో సరుకులు లేవు." : "No items found in this category or search."}</div>`;
    renderPaginationControls(0);
    return;
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = 1;
  const pageItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const isTe = currentLang === "te";

  pageItems.forEach(prod => {
    const card = document.createElement("div");
    card.className = "art-card";
    const mainImg = (prod.images && prod.images.length > 0) ? prod.images[0] : "images/logo1.png?v=2";
    const isSoldOut = prod.inStock === false;
    const shownTitle = getDisplayTitle(prod);
    const badgeText = isTe ? (isSoldOut ? "🚫 స్టాక్ అయిపోయింది" : (prod.customizable ? "🔪 కస్టమ్ కటింగ్" : "🌿 తాజా సరుకు")) : (isSoldOut ? "🚫 Sold Out Today" : (prod.customizable ? "🔪 Custom Cut" : "🌿 Fresh Daily"));
    const slotText = isTe ? (isSoldOut ? "⏳ రేపు ఉదయం" : "⏰ ఉదయం / సాయంత్రం") : (isSoldOut ? "⏳ Next Morning" : "⏰ Morning / Evening");
    const btnLabel = isTe ? (isSoldOut ? "వివరాలు చూడండి (అయిపోయింది)" : "బరువు ఎంచుకోండి & ఆర్డర్") : (isSoldOut ? "Out of Stock Today" : "Select Weight & Order");

    card.innerHTML = `
      <div class="img-wrapper" style="${isSoldOut ? "opacity: 0.78;" : ""}">
        <span class="card-badge" style="${isSoldOut ? "background:#dc2626; color:#fff;" : ""}">${badgeText}</span>
        <img src="${mainImg}" alt="${shownTitle}" onerror="this.src='images/logo1.png?v=2'">
      </div>
      <div class="art-info">
        <div class="category-labels"><span class="cat-label">${getDisplayCategoryLine(prod)}</span></div>
        <h3>${shownTitle}</h3>
        <div style="display: flex; align-items: center; justify-content: space-between; margin: 4px 0 8px 0; font-size: 0.74rem;">
          <span style="color: #15803d; font-weight: 700; background: #f0fdf4; padding: 2px 7px; border-radius: 6px; border: 1px solid #bbf7d0;">${isTe ? "📍 అమలాపురం" : "📍 Amalapuram"}</span>
          <span style="color: ${isSoldOut ? "#dc2626" : "#ea580c"}; font-weight: 600; font-size: 0.72rem;">${slotText}</span>
        </div>
        <div class="price-box">
          <span class="discount-price">${prod.discountPrice}</span>
          <span class="original-price">${prod.originalPrice}</span>
          <span class="discount-badge">${prod.discountBadge}</span>
        </div>
        <button type="button" class="view-details-btn" style="${isSoldOut ? "background:#f1f5f9; color:#64748b; border-color:#cbd5e1;" : ""}">${btnLabel}</button>
      </div>
    `;
    card.querySelector(".view-details-btn").addEventListener("click", () => openQuickView(prod));
    card.querySelector(".img-wrapper").addEventListener("click", () => openQuickView(prod));
    productGrid.appendChild(card);
  });
  renderPaginationControls(filtered.length);
}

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
  if (selectedPackOption && selectedPackOption.price > 0) return selectedPackOption.price;
  return parseInt((prod.discountPrice || "0").replace(/[^0-9]/g, ""), 10) || 0;
}

function refreshQuickViewPriceDisplay() {
  if (!currentActiveProduct) return;
  const unitPrice = getEffectiveUnitPrice(currentActiveProduct);
  if (detailDiscountPrice) detailDiscountPrice.textContent = `₹${(unitPrice * selectedModalQty).toLocaleString("en-IN")}`;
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
  if (document.getElementById("detailQtyDisplay")) document.getElementById("detailQtyDisplay").textContent = "1";
  if (detailCategory) detailCategory.textContent = getDisplayCategoryLine(prod);
  if (detailTitle) detailTitle.textContent = getDisplayTitle(prod);
  if (detailBadge) detailBadge.textContent = prod.discountBadge;
  if (detailDesc) detailDesc.textContent = getDisplayDescription(prod);
  if (customPersonalNote) customPersonalNote.value = "";

  const isSoldOut = prod.inStock === false;
  if (document.getElementById("modalSoldOutBanner")) document.getElementById("modalSoldOutBanner").style.display = isSoldOut ? "block" : "none";
  if (document.getElementById("addToCartModalBtn")) document.getElementById("addToCartModalBtn").style.display = isSoldOut ? "none" : "block";
  if (document.getElementById("openCheckoutModalBtn")) document.getElementById("openCheckoutModalBtn").style.display = isSoldOut ? "none" : "block";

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
  if (detailMainImg) detailMainImg.src = (prod.images && prod.images.length > 0) ? prod.images[0] : "images/logo1.png?v=2";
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
      const optionsList = (prod.customOptions && prod.customOptions.length > 0) ? prod.customOptions : ["Medium Curry Cut (Skinless)", "With-Skin Curry Cut", "Biryani Large Pieces", "Boneless Cubes"];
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

  applyStoreLanguage();
  updateLiveCustomSummary();
  if (productModal) productModal.classList.add("active");
}

function updateLiveCustomSummary() {
  if (!liveSummaryText) return;
  const personalNote = customPersonalNote ? customPersonalNote.value.trim() : "";
  const isTe = currentLang === "te";
  let parts = [];
  if (selectedPackOption) parts.push(`${isTe ? "ప్యాక్" : "Pack"}: ${selectedPackOption.label}`);
  if (selectedModalQty > 1) parts.push(`${isTe ? "పరిమాణం" : "Qty"}: ${selectedModalQty}`);
  if (currentActiveProduct && currentActiveProduct.mainCategory === "meat") {
    parts.push(selectedCustomChoices.length > 0 ? `${isTe ? "కటింగ్" : "Cut"}: ${selectedCustomChoices.join(", ")}` : (isTe ? "సాధారణ కర్రీ కట్" : "Standard Curry Cut"));
  } else {
    const selectedPref = document.querySelector('input[name="artLightGlow"]:checked');
    if (selectedPref) parts.push(isTe ? (selectedPref.value.includes("Firm") ? "రేపటి వంట కోసం (గట్టివి)" : "సాధారణ తాజా ఎంపిక") : selectedPref.value);
  }
  if (personalNote) parts.push(`${isTe ? "సూచన" : "Note"}: "${personalNote}"`);
  liveSummaryText.textContent = parts.join(" | ");
}

if (document.getElementById("detailQtyMinusBtn")) {
  document.getElementById("detailQtyMinusBtn").addEventListener("click", () => {
    if (selectedModalQty > 1) {
      selectedModalQty -= 1;
      document.getElementById("detailQtyDisplay").textContent = selectedModalQty;
      refreshQuickViewPriceDisplay();
      updateLiveCustomSummary();
    }
  });
}
if (document.getElementById("detailQtyPlusBtn")) {
  document.getElementById("detailQtyPlusBtn").addEventListener("click", () => {
    selectedModalQty += 1;
    document.getElementById("detailQtyDisplay").textContent = selectedModalQty;
    refreshQuickViewPriceDisplay();
    updateLiveCustomSummary();
  });
}
if (customPersonalNote) customPersonalNote.addEventListener("input", updateLiveCustomSummary);
document.querySelectorAll('input[name="artLightGlow"]').forEach(r => r.addEventListener("change", updateLiveCustomSummary));
if (closeProductModal) closeProductModal.addEventListener("click", () => productModal.classList.remove("active"));

const btnGetLocation = document.getElementById("btnGetLocation");
const locationNotice = document.getElementById("locationNotice");
const custStreet = document.getElementById("custStreet");
const custCity = document.getElementById("custCity");
const custPincode = document.getElementById("custPincode");
const custGpsMapLink = document.getElementById("custGpsMapLink");

if (btnGetLocation) {
  btnGetLocation.addEventListener("click", () => {
    const isTe = currentLang === "te";
    if (!navigator.geolocation) return alert(isTe ? "GPS సపోర్ట్ లేదు." : "Geolocation not supported.");
    btnGetLocation.textContent = isTe ? "⏳ పిన్ వెతుకుతోంది..." : "⏳ Finding Pin...";
    btnGetLocation.disabled = true;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const mapsUrl = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
        if (custGpsMapLink) custGpsMapLink.value = mapsUrl;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
          const data = await res.json();
          if (data && data.address) {
            if (custStreet && data.address.road) custStreet.value = `${data.address.road}, Near GPS Pin`;
            if (custCity) custCity.value = data.address.city || data.address.town || "Amalapuram";
            if (custPincode && data.address.postcode) { custPincode.value = data.address.postcode; enforceAmalapuramDeliveryGuard(); }
          }
        } catch (err) {}
        if (locationNotice) {
          locationNotice.style.display = "block";
          locationNotice.style.background = "#dcfce7";
          locationNotice.style.color = "#15803d";
          locationNotice.innerHTML = isTe ? `✅ <strong>GPS పిన్ సేవ్ అయింది!</strong>` : `✅ <strong>GPS Pin Saved!</strong>`;
        }
        btnGetLocation.textContent = isTe ? "📍 GPS పిన్ సేవ్ అయింది" : "📍 GPS Pin Saved";
        btnGetLocation.disabled = false;
      },
      () => {
        btnGetLocation.textContent = isTe ? "📍 GPS లొకేషన్ పిన్" : "📍 Drop GPS Pin";
        btnGetLocation.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

const openCheckoutModalBtn = document.getElementById("openCheckoutModalBtn");
const orderModal = document.getElementById("orderModal");
const closeModal = document.getElementById("closeModal");
const checkoutFormView = document.getElementById("checkoutFormView");
const paymentVerifyingView = document.getElementById("paymentVerifyingView");
const orderSuccessView = document.getElementById("orderSuccessView");
const receiptContent = document.getElementById("receiptContent");
const deliveryZoneSelect = document.getElementById("deliveryZoneSelect");
const summaryItemPrice = document.getElementById("summaryItemPrice");
const summaryDeliveryFee = document.getElementById("summaryDeliveryFee");
const summaryGrandTotal = document.getElementById("summaryGrandTotal");
const modalArtPrice = document.getElementById("modalArtPrice");
const checkoutUpiPanel = document.getElementById("checkoutUpiPanel");
const formUpiQrImg = document.getElementById("formUpiQrImg");
const mainSubmitOrderBtn = document.getElementById("mainSubmitOrderBtn");

let lastPlacedOrderData = null;
let currentCalculatedTotal = 0;
let isAwaitingUpiReturn = false;
let pendingOrderDraft = null;

function enforceAmalapuramDeliveryGuard() {
  const warningEl = document.getElementById("amalapuramZoneWarning");
  if (!deliveryZoneSelect) return true;
  const pin = (custPincode ? custPincode.value : "").replace(/[^0-9]/g, "");
  if (deliveryZoneSelect.value === "0" || pin.length < 6) {
    if (warningEl) warningEl.style.display = "none";
    return true;
  }
  const isValidPin = AMALAPURAM_LOCAL_PINCODES.includes(pin);
  if (pin === "533201" && deliveryZoneSelect.value === "40") deliveryZoneSelect.value = "25";
  else if (isValidPin && pin !== "533201" && deliveryZoneSelect.value === "25") deliveryZoneSelect.value = "40";
  if (warningEl) warningEl.style.display = isValidPin ? "none" : "block";
  return isValidPin;
}

if (custPincode) custPincode.addEventListener("input", () => { enforceAmalapuramDeliveryGuard(); recalculateCheckoutTotals(); });

function recalculateCheckoutTotals() {
  if (!currentActiveProduct) return;
  enforceAmalapuramDeliveryGuard();
  const itemPriceNum = getEffectiveUnitPrice(currentActiveProduct) * selectedModalQty;
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;
  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemPriceNum >= (Number(freeRule.threshold) || 299)) deliveryFeeNum = 0;

  currentCalculatedTotal = itemPriceNum + deliveryFeeNum;
  const freeLabel = currentLang === "te" ? "ఉచితం (FREE)" : "FREE";
  if (summaryItemPrice) summaryItemPrice.textContent = `₹${itemPriceNum.toLocaleString("en-IN")}`;
  if (summaryDeliveryFee) summaryDeliveryFee.textContent = deliveryFeeNum === 0 ? freeLabel : `+₹${deliveryFeeNum}`;
  if (summaryGrandTotal) summaryGrandTotal.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;
  if (modalArtPrice) modalArtPrice.textContent = `₹${currentCalculatedTotal.toLocaleString("en-IN")}`;

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${encodeURIComponent(STORE_UPI_NAME)}&am=${currentCalculatedTotal}&cu=INR&tn=INTIBUTTA`;
  if (formUpiQrImg) formUpiQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(upiDeepLink)}`;
}

if (deliveryZoneSelect) deliveryZoneSelect.addEventListener("change", recalculateCheckoutTotals);

document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    const isUpi = e.target.value === "UPI Online";
    if (checkoutUpiPanel) checkoutUpiPanel.style.display = isUpi ? "block" : "none";
    if (mainSubmitOrderBtn) {
      mainSubmitOrderBtn.style.display = isUpi ? "none" : "block";
      mainSubmitOrderBtn.disabled = isUpi;
    }
    if (isUpi) recalculateCheckoutTotals();
  });
});

function collectCurrentOrderData(paymentMode) {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const street = document.getElementById("custStreet").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const slotSelect = document.getElementById("deliverySlotSelect");
  const chosenSlot = slotSelect ? slotSelect.value : "Morning Slot (7:30 AM - 10:30 AM)";
  const customBlueprint = liveSummaryText ? liveSummaryText.textContent : "Standard Fresh Pack";
  const checkoutNote = (document.getElementById("orderCustomMessage")?.value || "").trim();
  const itemPriceNum = getEffectiveUnitPrice(currentActiveProduct) * selectedModalQty;
  let deliveryFeeNum = parseInt(deliveryZoneSelect ? deliveryZoneSelect.value : "25", 10) || 0;
  const freeRule = getFreeDeliveryRule();
  if (freeRule.enabled && deliveryFeeNum > 0 && itemPriceNum >= (Number(freeRule.threshold) || 299)) deliveryFeeNum = 0;

  return {
    orderId: "IB-" + Math.floor(100000 + Math.random() * 900000),
    status: "Pending",
    customDeliveryDate: chosenSlot,
    item: `${selectedModalQty > 1 ? selectedModalQty + "x " : ""}${currentActiveProduct.title}${selectedPackOption ? " (" + selectedPackOption.label + ")" : ""}`,
    category: `${currentActiveProduct.mainCategoryName} (${currentActiveProduct.subCategoryName})`,
    customSelection: checkoutNote ? `${customBlueprint} | Note: ${checkoutNote}` : customBlueprint,
    specialNotes: checkoutNote || "None",
    itemPrice: `₹${itemPriceNum}`,
    deliveryFee: `₹${deliveryFeeNum}`,
    deliveryZone: "Amalapuram",
    price: `₹${currentCalculatedTotal}`,
    customerName: name,
    phone: phone,
    address: `${street}, ${city} - ${pincode}`,
    googleMapsLink: custGpsMapLink ? custGpsMapLink.value : "",
    payment: paymentMode,
    orderDate: new Date().toLocaleDateString("en-IN")
  };
}

function validateShippingForm() {
  const isTe = currentLang === "te";
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const street = document.getElementById("custStreet").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  if (!name || !phone || !street || !city || !pincode) {
    alert(isTe ? "దయచేసి మీ పూర్తి అమలాపురం చిరునామా మరియు 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి!" : "Please fill in your complete Amalapuram address and 10-digit mobile number!");
    return false;
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    alert(isTe ? "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి." : "Please enter a valid 10-digit mobile phone number.");
    return false;
  }
  if (!enforceAmalapuramDeliveryGuard()) {
    alert(isTe ? "📍 మేము ప్రస్తుతం అమలాపురం & సమీప గ్రామాలకు (533201–533222) మాత్రమే డెలివరీ చేస్తున్నాము." : "📍 We currently deliver only in Amalapuram & nearby areas (533201–533222).");
    return false;
  }
  return true;
}

function generateWhatsAppOrderUrl(order) {
  const messageText = `🥬 *NEW ORDER - INTIBUTTA (ఇంటిబుట్ట)*\n🆔 *Order ID:* ${order.orderId}\n⏰ *Delivery Slot:* ${order.customDeliveryDate}\n👤 *Name:* ${order.customerName} (${order.phone})\n📍 *Address:* ${order.address}\n🛒 *Items:* ${order.item}\n💰 *Total:* ${order.price} (${order.payment})`;
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
}

function finalizeAndShowReceipt(orderData) {
  lastPlacedOrderData = orderData;
  const existingOrders = JSON.parse(localStorage.getItem("intibutta_orders") || "[]");
  existingOrders.push(orderData);
  localStorage.setItem("intibutta_orders", JSON.stringify(existingOrders));

  if (GOOGLE_SHEET_WEBHOOK_URL) {
    fetch(GOOGLE_SHEET_WEBHOOK_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/json" }, body: JSON.stringify(orderData) }).catch(() => {});
  }

  const isTe = currentLang === "te";
  if (document.getElementById("successHeading")) document.getElementById("successHeading").textContent = isTe ? "ఆర్డర్ నిర్ధారించబడింది! 🎉" : "Order Confirmed! 🎉";
  if (document.getElementById("successSubtext")) document.getElementById("successSubtext").textContent = isTe ? "మీరు ఎంచుకున్న స్లాట్‌లో తాజా సరుకులు పంపబడతాయి." : "Your fresh items are queued for your selected delivery slot.";

  if (receiptContent) {
    receiptContent.innerHTML = `
      <p><strong>${isTe ? "ఆర్డర్ ID" : "Order ID"}:</strong> ${orderData.orderId}</p>
      <p><strong>⏰ ${isTe ? "డెలివరీ స్లాట్" : "Delivery Slot"}:</strong> ${orderData.customDeliveryDate}</p>
      <p><strong>${isTe ? "సరుకులు" : "Items"}:</strong> ${orderData.item}</p>
      <p><strong>${isTe ? "మొత్తం బిల్లు" : "Grand Total"}:</strong> ${orderData.price}</p>
      <p><strong>${isTe ? "చిరునామా" : "Address"}:</strong> ${orderData.address}</p>
      <div style="margin-top: 12px; text-align: center;">
        <a href="${generateWhatsAppOrderUrl(orderData)}" target="_blank" style="display: block; background: #25D366; color: #fff; text-decoration: none; padding: 10px; border-radius: 20px; font-weight: 700;">💬 ${isTe ? "వాట్సాప్‌లో ఆర్డర్ పంపండి" : "Send Order Slip on WhatsApp"}</a>
      </div>
    `;
  }
  if (checkoutFormView) checkoutFormView.style.display = "none";
  if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
  if (orderSuccessView) orderSuccessView.style.display = "block";
}

document.querySelectorAll(".direct-upi-trigger-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validateShippingForm()) return;
    pendingOrderDraft = collectCurrentOrderData(`Paid via ${btn.getAttribute("data-app") || "UPI"}`);
    isAwaitingUpiReturn = true;
    if (checkoutFormView) checkoutFormView.style.display = "none";
    if (paymentVerifyingView) paymentVerifyingView.style.display = "block";
    window.location.href = `upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${encodeURIComponent(STORE_UPI_NAME)}&am=${currentCalculatedTotal}&cu=INR&tn=${encodeURIComponent(pendingOrderDraft.orderId)}`;
  });
});

window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && isAwaitingUpiReturn && pendingOrderDraft) {
    isAwaitingUpiReturn = false;
    setTimeout(() => {
      if (confirm(currentLang === "te" ? `₹${currentCalculatedTotal} UPI చెల్లింపు పూర్తయిందా?` : `Did your UPI payment of ₹${currentCalculatedTotal} succeed?`)) {
        finalizeAndShowReceipt(pendingOrderDraft);
      } else {
        if (paymentVerifyingView) paymentVerifyingView.style.display = "none";
        if (checkoutFormView) checkoutFormView.style.display = "block";
      }
    }, 500);
  }
});

if (document.getElementById("orderForm")) {
  document.getElementById("orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateShippingForm()) return;
    finalizeAndShowReceipt(collectCurrentOrderData("Cash / UPI on Delivery (COD)"));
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
    if (document.getElementById("modalArtTitle")) document.getElementById("modalArtTitle").textContent = getDisplayTitle(currentActiveProduct);
    if (document.getElementById("modalArtCategory")) document.getElementById("modalArtCategory").textContent = getDisplayCategoryLine(currentActiveProduct);
    if (document.getElementById("modalCustomChoicePreview")) document.getElementById("modalCustomChoicePreview").textContent = liveSummaryText ? liveSummaryText.textContent : "";
    applyStoreLanguage();
    resetCheckoutPromoState();
    recalculateCheckoutTotals();
    if (orderModal) orderModal.classList.add("active");
  });
}
if (closeModal) closeModal.addEventListener("click", () => orderModal.classList.remove("active"));
if (document.getElementById("sendWhatsAppReceiptBtn")) document.getElementById("sendWhatsAppReceiptBtn").addEventListener("click", () => { if (lastPlacedOrderData) window.open(generateWhatsAppOrderUrl(lastPlacedOrderData), "_blank"); });
if (document.getElementById("trackThisOrderNowBtn")) document.getElementById("trackThisOrderNowBtn").addEventListener("click", () => { orderModal.classList.remove("active"); if (lastPlacedOrderData) openOrderTrackerWithQuery(lastPlacedOrderData.orderId); });
if (document.getElementById("whatsappChatOnlyBtn")) {
  document.getElementById("whatsappChatOnlyBtn").addEventListener("click", () => {
    if (!currentActiveProduct) return;
    const msg = `*Hi INTIBUTTA (ఇంటిబుట్ట)!* 🥬🍗\nI want to order: *${currentActiveProduct.title}* (${liveSummaryText ? liveSummaryText.textContent : ""})`;
    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}

const customerTrackModal = document.getElementById("customerTrackModal");
const trackInputQuery = document.getElementById("trackInputQuery");
const trackErrorMsg = document.getElementById("trackErrorMsg");
const trackResultContainer = document.getElementById("trackResultContainer");

function openCustomerTrackModal() {
  if (trackErrorMsg) trackErrorMsg.style.display = "none";
  if (trackResultContainer) trackResultContainer.style.display = "none";
  if (trackInputQuery) trackInputQuery.value = "";
  applyStoreLanguage();
  if (customerTrackModal) customerTrackModal.classList.add("active");
}
if (document.getElementById("openTrackModalBtn")) document.getElementById("openTrackModalBtn").addEventListener("click", openCustomerTrackModal);
if (document.getElementById("heroTrackBtn")) document.getElementById("heroTrackBtn").addEventListener("click", openCustomerTrackModal);
if (document.getElementById("closeTrackModal")) document.getElementById("closeTrackModal").addEventListener("click", () => customerTrackModal.classList.remove("active"));

function openOrderTrackerWithQuery(id) { openCustomerTrackModal(); if (trackInputQuery) trackInputQuery.value = id; executeOrderTrack(id); }

async function executeOrderTrack(query) {
  const q = (query || (trackInputQuery ? trackInputQuery.value : "")).trim().toLowerCase();
  if (!q) return;
  const isTe = currentLang === "te";
  let orders = JSON.parse(localStorage.getItem("intibutta_orders") || "[]");
  const matched = orders.slice().reverse().find(o => (o.orderId && o.orderId.toLowerCase() === q) || (o.phone && o.phone.replace(/[^0-9]/g, "") === q.replace(/[^0-9]/g, "")));
  if (!matched) {
    if (trackErrorMsg) trackErrorMsg.style.display = "block";
    if (trackResultContainer) trackResultContainer.style.display = "none";
    return;
  }
  trackResultContainer.innerHTML = `<div style="background:#f0fdf4; border:1.5px solid #bbf7d0; border-radius:14px; padding:16px;"><strong>${matched.orderId}</strong> — ${matched.price}<br><p style="margin-top:6px;"><strong>${isTe ? "సరుకులు" : "Items"}:</strong> ${matched.item}</p><p><strong>${isTe ? "స్థితి" : "Status"}:</strong> ${matched.status || "Pending"}</p></div>`;
  trackResultContainer.style.display = "block";
}
if (document.getElementById("searchTrackBtn")) document.getElementById("searchTrackBtn").addEventListener("click", () => executeOrderTrack());

const mobileNavToggle = document.getElementById("mobileNavToggle");
const mobileNavDrawer = document.getElementById("mobileNavDrawer");
if (mobileNavToggle && mobileNavDrawer) {
  mobileNavToggle.addEventListener("click", () => mobileNavDrawer.classList.toggle("active"));
  mobileNavDrawer.querySelectorAll("a").forEach(l => l.addEventListener("click", () => mobileNavDrawer.classList.remove("active")));
}
if (document.getElementById("mobileTrackOrderLink")) document.getElementById("mobileTrackOrderLink").addEventListener("click", () => { mobileNavDrawer.classList.remove("active"); openCustomerTrackModal(); });
if (document.getElementById("mobileBottomTrackBtn")) document.getElementById("mobileBottomTrackBtn").addEventListener("click", openCustomerTrackModal);

document.querySelectorAll(".category-bubble-card").forEach(bubble => {
  bubble.addEventListener("click", () => {
    document.querySelectorAll(".category-bubble-card").forEach(b => b.classList.remove("active"));
    bubble.classList.add("active");
    activeFilter = bubble.getAttribute("data-category-filter");
    currentPage = 1;
    const label = bubble.querySelector(".bubble-label") ? bubble.querySelector(".bubble-label").textContent : "Market";
    if (document.getElementById("currentCategoryHeading")) {
      document.getElementById("currentCategoryHeading").textContent = activeFilter === "all" ? (currentLang === "te" ? "నేటి తాజా మార్కెట్" : "Today's Fresh Market") : label;
    }
    renderProductGrid();
  });
});

let intibuttaCart = JSON.parse(localStorage.getItem("intibutta_cart") || "[]");
let isCartCheckoutMode = false;

function saveCartToStorage() {
  localStorage.setItem("intibutta_cart", JSON.stringify(intibuttaCart));
  const pill = document.getElementById("floatingCartBtn");
  const countEl = document.getElementById("floatingCartCount");
  const totalQty = intibuttaCart.reduce((s, i) => s + i.qty, 0);
  if (countEl) countEl.textContent = totalQty;
  if (pill) pill.style.display = totalQty > 0 ? "flex" : "none";
}

function addCurrentProductToCart() {
  if (!currentActiveProduct) return;
  intibuttaCart.push({
    id: currentActiveProduct.id,
    title: currentActiveProduct.title,
    titleTe: currentActiveProduct.titleTe || "",
    category: currentActiveProduct.mainCategoryName,
    unitPrice: getEffectiveUnitPrice(currentActiveProduct),
    qty: selectedModalQty,
    customization: liveSummaryText ? liveSummaryText.textContent : "Standard",
    image: (currentActiveProduct.images && currentActiveProduct.images[0]) || "images/logo1.png?v=2"
  });
  saveCartToStorage();
  if (productModal) productModal.classList.remove("active");
  openCartDrawer();
}

function openCartDrawer() {
  applyStoreLanguage();
  renderCartDrawerItems();
  if (document.getElementById("cartDrawerModal")) document.getElementById("cartDrawerModal").classList.add("active");
}
function closeCartDrawer() {
  if (document.getElementById("cartDrawerModal")) document.getElementById("cartDrawerModal").classList.remove("active");
}
function changeCartItemQty(index, delta) {
  if (!intibuttaCart[index]) return;
  intibuttaCart[index].qty += delta;
  if (intibuttaCart[index].qty <= 0) intibuttaCart.splice(index, 1);
  saveCartToStorage();
  renderCartDrawerItems();
}

function getFreeDeliveryRule() {
  try { return JSON.parse(localStorage.getItem("intibutta_delivery_rule") || '{"enabled":true,"threshold":299}'); } catch (e) { return { enabled: true, threshold: 299 }; }
}

function renderCartDrawerItems() {
  const container = document.getElementById("cartItemsContainer");
  const subtotalEl = document.getElementById("cartDrawerSubtotal");
  if (!container) return;
  let subtotal = 0;
  container.innerHTML = "";
  intibuttaCart.forEach((item, idx) => {
    subtotal += item.unitPrice * item.qty;
    const name = (currentLang === "te" && item.titleTe) ? item.titleTe : item.title;
    const row = document.createElement("div");
    row.style.cssText = "display:flex; gap:10px; align-items:center; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px; padding:10px;";
    row.innerHTML = `<div style="flex:1;"><strong>${name}</strong><div style="font-size:0.75rem; color:#ea580c;">${item.customization}</div><div style="font-size:0.82rem; color:#15803d; font-weight:700;">₹${item.unitPrice} × ${item.qty}</div></div><button type="button" onclick="changeCartItemQty(${idx}, -1)" style="padding:4px 10px;">−</button><span>${item.qty}</span><button type="button" onclick="changeCartItemQty(${idx}, 1)" style="padding:4px 10px;">+</button>`;
    container.appendChild(row);
  });
  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
}

if (document.getElementById("addToCartModalBtn")) document.getElementById("addToCartModalBtn").addEventListener("click", addCurrentProductToCart);
if (document.getElementById("proceedCartCheckoutBtn")) {
  document.getElementById("proceedCartCheckoutBtn").addEventListener("click", () => {
    if (intibuttaCart.length === 0) return;
    isCartCheckoutMode = true;
    closeCartDrawer();
    if (checkoutFormView) checkoutFormView.style.display = "block";
    if (orderSuccessView) orderSuccessView.style.display = "none";
    applyStoreLanguage();
    recalculateCheckoutTotals();
    if (orderModal) orderModal.classList.add("active");
  });
}

function getStorePromoSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("intibutta_promo_settings") || "null");
    if (saved && typeof saved === "object") {
      return {
        enabled: saved.enabled !== false,
        code: saved.code || "BUTTA10",
        type: saved.type || "percent",
        value: Number(saved.value) || 10,
        label: saved.label || ""
      };
    }
  } catch (e) {}
  return {
    enabled: true,
    code: "BUTTA10",
    type: "percent",
    value: 10,
    label: "10% OFF on your first Amalapuram basket"
  };
}

function syncStorePromoVisibility() {
  const settings = getStorePromoSettings();
  const isEnabled = settings.enabled === true;
  const couponContainer = document.querySelector(".coupon-box");
  const surpriseOfferPill = document.getElementById("surpriseOfferPill");

  if (couponContainer) couponContainer.style.display = isEnabled ? "block" : "none";
  if (surpriseOfferPill) surpriseOfferPill.style.display = isEnabled ? "flex" : "none";
}

let activeAppliedPromo = null;

function resetCheckoutPromoState() {
  activeAppliedPromo = null;
  const input = document.getElementById("couponInput");
  const fb = document.getElementById("couponFeedback");
  const row = document.getElementById("discountRow");
  if (input) input.value = "";
  if (fb) fb.style.display = "none";
  if (row) row.style.display = "none";
}

function applyActiveDiscountToSummary() {
  const discountRow = document.getElementById("discountRow");
  const discountDisplay = document.getElementById("discountValueDisplay");
  if (!activeAppliedPromo || activeAppliedPromo.enabled !== true) {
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

function applyStorePromo(code) {
  const s = getStorePromoSettings();
  const fb = document.getElementById("couponFeedback");
  const isTe = currentLang === "te";
  const clean = (code || "").trim().toUpperCase();

  if (s.enabled !== true || !clean || clean !== s.code.toUpperCase()) {
    activeAppliedPromo = null;
    if (fb) {
      fb.textContent = isTe ? "చెల్లని లేదా నిలిపివేయబడిన కూపన్ కోడ్." : "Invalid or inactive promo code.";
      fb.style.color = "#dc2626";
      fb.style.display = "block";
    }
    recalculateCheckoutTotals();
    return;
  }

  activeAppliedPromo = s;
  const offerText = s.type === "flat" ? `₹${s.value} OFF` : `${s.value}% OFF`;
  if (fb) {
    fb.textContent = isTe ? `✅ కూపన్ వర్తించబడింది! (${offerText})` : `✅ Applied! (${offerText})`;
    fb.style.color = "#15803d";
    fb.style.display = "block";
  }
  recalculateCheckoutTotals();
}

if (document.getElementById("applyCouponBtn")) {
  document.getElementById("applyCouponBtn").addEventListener("click", () => {
    applyStorePromo(document.getElementById("couponInput").value);
  });
}

function renderReviews() {
  const container = document.getElementById("reviewsDisplayGrid");
  if (!container) return;
  let reviews = [];
  try {
    const raw = localStorage.getItem("intibutta_reviews");
    reviews = raw === null ? [] : JSON.parse(raw);
  } catch (e) {
    reviews = [];
  }

  if (!Array.isArray(reviews) || reviews.length === 0) {
    container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:#64748b;">No customer reviews yet. Be the first to share your feedback!</div>`;
    return;
  }

  container.innerHTML = reviews.map(r => {
    const stars = "★".repeat(Number(r.stars) || 5);
    return `<div style="background:#fff; padding:18px; border-radius:14px; border:1px solid #e2e8f0;"><div style="color:#f59e0b;">${stars}</div><p style="font-size:0.88rem; margin:8px 0;">"${r.comment}"</p><strong>${r.author}</strong></div>`;
  }).join("");
}


const toggleReviewFormBtn = document.getElementById("toggleReviewFormBtn");
const reviewSubmissionForm = document.getElementById("reviewSubmissionForm");
const cancelReviewBtn = document.getElementById("cancelReviewBtn");
const reviewStarValue = document.getElementById("reviewStarValue");

if (toggleReviewFormBtn && reviewSubmissionForm) {
  toggleReviewFormBtn.addEventListener("click", () => {
    const isHidden = reviewSubmissionForm.style.display === "none" || !reviewSubmissionForm.style.display;
    reviewSubmissionForm.style.display = isHidden ? "block" : "none";
  });
}

if (cancelReviewBtn && reviewSubmissionForm) {
  cancelReviewBtn.addEventListener("click", () => {
    reviewSubmissionForm.style.display = "none";
    reviewSubmissionForm.reset();
    if (reviewStarValue) reviewStarValue.value = "5";
    document.querySelectorAll("#starRatingPicker span").forEach((s) => {
      s.style.color = "#f59e0b";
    });
  });
}

document.querySelectorAll("#starRatingPicker span").forEach((starEl) => {
  starEl.addEventListener("click", () => {
    const picked = parseInt(starEl.getAttribute("data-star") || "5", 10);
    if (reviewStarValue) reviewStarValue.value = String(picked);
    document.querySelectorAll("#starRatingPicker span").forEach((s) => {
      const val = parseInt(s.getAttribute("data-star") || "5", 10);
      s.style.color = val <= picked ? "#f59e0b" : "#cbd5e1";
    });
  });
});

if (reviewSubmissionForm) {
  reviewSubmissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = (document.getElementById("reviewAuthor")?.value || "").trim();
    const item = (document.getElementById("reviewItemPurchased")?.value || "").trim();
    const comment = (document.getElementById("reviewComment")?.value || "").trim();
    const stars = parseInt(reviewStarValue?.value || "5", 10) || 5;
    if (!author || !comment) return;

    const existing = JSON.parse(localStorage.getItem("intibutta_reviews") || "[]");
    const newReview = {
      author,
      item: item || "INTIBUTTA Fresh Order",
      comment,
      stars,
      date: new Date().toLocaleDateString("en-IN")
    };
    existing.unshift(newReview);
    localStorage.setItem("intibutta_reviews", JSON.stringify(existing));
    localStorage.setItem("intibutta_reviews_ping", String(Date.now()));

    if (typeof GOOGLE_SHEET_WEBHOOK_URL !== "undefined" && GOOGLE_SHEET_WEBHOOK_URL) {
      fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "syncReviews", reviews: existing })
      }).catch(() => {});
    }

    reviewSubmissionForm.reset();
    reviewSubmissionForm.style.display = "none";
    if (reviewStarValue) reviewStarValue.value = "5";
    document.querySelectorAll("#starRatingPicker span").forEach((s) => {
      s.style.color = "#f59e0b";
    });
    renderReviews();
  });
}

if (document.getElementById("storeSearchInput")) {
  document.getElementById("storeSearchInput").addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    currentPage = 1;
    renderProductGrid();
  });
}
if (document.getElementById("storeSortSelect")) {
  document.getElementById("storeSortSelect").addEventListener("change", (e) => {
    currentSortOrder = e.target.value;
    currentPage = 1;
    renderProductGrid();
  });
}

function getStoreAvailability() {
  try {
    const saved = JSON.parse(localStorage.getItem("intibutta_store_status") || "null");
    if (saved && typeof saved === "object") {
      return {
        isOpen: saved.isOpen !== false,
        message: saved.message || "We are closed today — no deliveries available. Orders resume tomorrow morning!"
      };
    }
  } catch (e) {}
  return {
    isOpen: true,
    message: "We are closed today — no deliveries available. Orders resume tomorrow morning!"
  };
}

function applyStoreAvailabilityUI() {
  const status = getStoreAvailability();
  const isTe = currentLang === "te";
  const overlay = document.getElementById("storeClosedOverlay");
  const modalTitle = document.getElementById("storeClosedModalTitle");
  const overlayText = document.getElementById("storeClosedOverlayText");
  const buyNowBtn = document.getElementById("openCheckoutModalBtn");
  const addCartBtn = document.getElementById("addToCartModalBtn");
  const cartCheckoutBtn = document.getElementById("proceedCartCheckoutBtn");

  // Dim background page sections when store is closed
  const pageSections = document.querySelectorAll("header, main, section, footer");

  if (!status.isOpen) {
    pageSections.forEach((el) => {
      if (!el.closest("#storeClosedOverlay")) {
        el.style.opacity = "0.35";
        el.style.pointerEvents = "none";
      }
    });

    if (overlay) overlay.style.display = "flex";
    if (modalTitle) {
      modalTitle.textContent = isTe ? "ఈరోజు ఇంటిబుట్ట మూసివేయబడింది" : "Store Closed Today";
    }
    if (overlayText) {
      overlayText.textContent = isTe
        ? `ఈరోజు డెలివరీ అందుబాటులో లేదు — ${status.message}`
        : status.message;
    }

    const closedLabel = isTe ? "🔴 ఈరోజు స్టోర్ మూసివేయబడింది" : "🔴 Store Closed Today";
    if (buyNowBtn) {
      buyNowBtn.disabled = true;
      buyNowBtn.textContent = closedLabel;
    }
    if (addCartBtn) addCartBtn.disabled = true;
    if (cartCheckoutBtn) {
      cartCheckoutBtn.disabled = true;
      cartCheckoutBtn.textContent = closedLabel;
    }
  } else {
    pageSections.forEach((el) => {
      el.style.opacity = "1";
      el.style.pointerEvents = "";
    });

    if (overlay) overlay.style.display = "none";
    if (buyNowBtn) {
      buyNowBtn.disabled = false;
      buyNowBtn.textContent = isTe ? "⚡ ఇప్పుడే ఆర్డర్ చేయండి" : "⚡ Order Now (Single Item Checkout)";
    }
    if (addCartBtn) addCartBtn.disabled = false;
    if (cartCheckoutBtn) {
      cartCheckoutBtn.disabled = false;
      cartCheckoutBtn.textContent = isTe ? "ఆర్డర్ పూర్తి చేయండి 🛵" : "Proceed to Checkout 🛵";
    }
  }
}

let lastProductsSnapshot = JSON.stringify(getProducts());

async function syncStorefrontFromCloud() {
  if (!GOOGLE_SHEET_WEBHOOK_URL) return;
  try {
    const res = await fetch(`${GOOGLE_SHEET_WEBHOOK_URL}?t=${Date.now()}`, { cache: "no-store" });
    const data = await res.json();
    if (data && data.result === "success") {
      if (isValidIntibuttaCatalog(data.products)) {
        const nextProductsStr = JSON.stringify(data.products);
        if (nextProductsStr !== lastProductsSnapshot) {
          lastProductsSnapshot = nextProductsStr;
          localStorage.setItem("intibutta_products", nextProductsStr);
          renderProductGrid();
        }
      } else if (Array.isArray(data.products) && data.products.length === 0) {
        const starterStr = JSON.stringify(defaultStarterProducts);
        if (starterStr !== lastProductsSnapshot) {
          lastProductsSnapshot = starterStr;
          localStorage.setItem("intibutta_products", starterStr);
          renderProductGrid();
        }
        seedStarterCatalogToSheet(defaultStarterProducts);
      }
      if (data.promo && typeof data.promo === "object") {
        localStorage.setItem("intibutta_promo_settings", JSON.stringify(data.promo));
        syncStorePromoVisibility();
      }
      if (data.storeStatus && typeof data.storeStatus === "object") {
        localStorage.setItem("intibutta_store_status", JSON.stringify(data.storeStatus));
        applyStoreAvailabilityUI();
      }
      if (data.deliveryRule && typeof data.deliveryRule === "object") {
        localStorage.setItem("intibutta_delivery_rule", JSON.stringify(data.deliveryRule));
      }
      if (Array.isArray(data.reviews)) {
        const nextReviewsStr = JSON.stringify(data.reviews);
        if (localStorage.getItem("intibutta_reviews") !== nextReviewsStr) {
          localStorage.setItem("intibutta_reviews", nextReviewsStr);
          renderReviews();
        }
      }
    }
  } catch (err) {}
}


window.addEventListener("storage", (e) => {
  if (e.key === "intibutta_reviews" || e.key === "intibutta_reviews_ping") {
    renderReviews();
  }
});

setInterval(() => {
  if (document.visibilityState === "visible") {
    syncStorefrontFromCloud();
  }
}, 10000);


window.addEventListener("storage", (e) => {
  if (e.key === "intibutta_promo_settings") {
    syncStorePromoVisibility();
  }
});

applyStoreLanguage();
renderProductGrid();
renderReviews();
saveCartToStorage();
syncStorePromoVisibility();
applyStoreAvailabilityUI();
syncStorefrontFromCloud();

// Automatically freeze background page scrolling whenever any full-screen view is open
setInterval(() => {
  const anyModalOpen = document.querySelector(".modal-overlay.active, #productModal.active, #checkoutModal.active, #cartDrawerModal.active");
  document.body.style.overflow = anyModalOpen ? "hidden" : "";
}, 150);

// Remove/hide Self Pickup options from the Amalapuram order form so customers use doorstep delivery
function hideSelfPickupInOrderForm() {
  const checkoutRoot = document.getElementById("checkoutModal") || document.body;
  const candidates = checkoutRoot.querySelectorAll("label, option, button, div, span");

  candidates.forEach((el) => {
    const text = (el.textContent || "").trim().toLowerCase();
    const val = (el.value || "").toString().toLowerCase();
    const isPickupMatch =
      text.includes("self pickup") ||
      text.includes("store pickup") ||
      text.includes("pick up") ||
      val.includes("pickup");

    if (!isPickupMatch) return;

    if (el.tagName === "OPTION") {
      if (el.selected) {
        const selectEl = el.parentElement;
        if (selectEl) {
          const firstValid = Array.from(selectEl.options).find((o) => o !== el && !o.disabled);
          if (firstValid) selectEl.value = firstValid.value;
        }
      }
      el.remove();
      return;
    }

    const radioOrCheckbox = el.querySelector('input[type="radio"], input[type="checkbox"]') || (el.matches('input[type="radio"], input[type="checkbox"]') ? el : null);
    if (radioOrCheckbox) {
      if (radioOrCheckbox.checked) {
        radioOrCheckbox.checked = false;
        const groupName = radioOrCheckbox.name;
        if (groupName) {
          const fallback = checkoutRoot.querySelector(`input[name="${groupName}"]:not([value*="pickup" i])`);
          if (fallback) {
            fallback.checked = true;
            fallback.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
      }
      const wrapper = el.closest("label, .custom-chip-label, .delivery-option, .option-card") || el;
      wrapper.style.display = "none";
      return;
    }

    if (text.length < 45) {
      el.style.display = "none";
    }
  });
}

setInterval(hideSelfPickupInOrderForm, 300);

let intibuttaModalHistoryPushed = false;
let closingFromPopstate = false;

function getActiveIntibuttaModals() {
  return Array.from(document.querySelectorAll(".modal-overlay.active, #productModal.active, #checkoutModal.active, #cartDrawerModal.active"));
}

function syncModalBackHistory() {
  const openModals = getActiveIntibuttaModals();
  if (openModals.length > 0 && !intibuttaModalHistoryPushed) {
    history.pushState({ intibuttaModal: true }, "", window.location.href);
    intibuttaModalHistoryPushed = true;
  } else if (openModals.length === 0) {
    intibuttaModalHistoryPushed = false;
  }
}

window.addEventListener("popstate", () => {
  const openModals = getActiveIntibuttaModals();
  if (openModals.length > 0) {
    closingFromPopstate = true;
    intibuttaModalHistoryPushed = false;
    openModals.forEach((modal) => {
      modal.classList.remove("active");
      modal.style.display = "none";
    });
    document.body.style.overflow = "";
    setTimeout(() => {
      closingFromPopstate = false;
    }, 50);
  } else {
    intibuttaModalHistoryPushed = false;
  }
});

setInterval(() => {
  const anyModalOpen = document.querySelector(".modal-overlay.active, #productModal.active, #checkoutModal.active, #cartDrawerModal.active");
  document.body.style.overflow = anyModalOpen ? "hidden" : "";
  if (!closingFromPopstate) {
    syncModalBackHistory();
  }
}, 150);

function removeCardAmalapuramAndSlots() {
  document.querySelectorAll(".art-card").forEach((card) => {
    card.querySelectorAll("div, span, p").forEach((el) => {
      if (el.closest(".img-wrapper, .price-box, .category-labels, .view-details-btn")) return;
      const t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (t === "📍 Amalapuram" || t === "Amalapuram" || t === "⏰ Morning / Evening" || (t.includes("Morning") && t.includes("Evening") && t.length < 30)) {
        const target = el.parentElement && el.parentElement.children.length <= 2 && !el.parentElement.classList.contains("art-info")
          ? el.parentElement
          : el;
        target.style.display = "none";
      }
    });
  });
}

setInterval(removeCardAmalapuramAndSlots, 250);
/* ==========================================================================
   ADMIN PANEL: DAILY PRICE & STOCK QUICK-EDIT + SALES & PACKING LIST EXPORT
   ========================================================================== */
(function initAdminOperationsSuite() {
  const MORNING_CUTOFF_HOUR = 8;

  function getWebhook() {
    return typeof GOOGLE_SHEET_WEBHOOK_URL !== "undefined" ? GOOGLE_SHEET_WEBHOOK_URL : "";
  }

  function parseNumeric(val) {
    return parseInt(String(val || "0").replace(/[^0-9]/g, ""), 10) || 0;
  }

  // 1. Build Today's Sales KPIs + Grouped Packing List
  function computeTodaySalesAndPacking() {
    let orders = [];
    try {
      orders = JSON.parse(localStorage.getItem("intibutta_orders") || "[]");
    } catch (_) {}

    const todayStr = new Date().toLocaleDateString("en-IN");
    const todayOrders = orders.filter((o) => !o.orderDate || String(o.orderDate).trim() === todayStr);
    const activeOrders = todayOrders.length > 0 ? todayOrders : orders;

    let totalRevenue = 0;
    let pendingCount = 0;
    let codCount = 0;
    let upiCount = 0;
    const packingMap = {};

    activeOrders.forEach((ord) => {
      totalRevenue += parseNumeric(ord.price);
      const status = String(ord.status || "Pending").toLowerCase();
      if (status !== "delivered" && status !== "cancelled") pendingCount += 1;

      const pay = String(ord.payment || "").toLowerCase();
      if (pay.includes("upi") || pay.includes("paid")) upiCount += 1;
      else codCount += 1;

      // Group items & weights for morning/evening kitchen & butcher packing
      const rawItem = String(ord.item || "Item").trim();
      const slot = String(ord.customDeliveryDate || "All Slots").includes("Evening") ? "Evening" : "Morning";
      const key = `${rawItem}__${slot}`;
      if (!packingMap[key]) {
        packingMap[key] = { item: rawItem, slot, orderCount: 0, totalQty: 0 };
      }
      const qtyMatch = rawItem.match(/^(\d+)x\s+/i);
      const qty = qtyMatch ? parseInt(qtyMatch[1], 10) : 1;
      packingMap[key].orderCount += 1;
      packingMap[key].totalQty += qty;
    });

    return {
      isTodayFiltered: todayOrders.length > 0,
      totalOrders: activeOrders.length,
      totalRevenue,
      pendingCount,
      codCount,
      upiCount,
      packingRows: Object.values(packingMap)
    };
  }

  function exportPackingCsv(rows) {
    const csvLines = [["Item & Pack Weight", "Delivery Slot", "Orders Count", "Total Units / Packs"].join(",")];
    rows.forEach((r) => {
      csvLines.push([
        `"${r.item.replace(/"/g, '""')}"`,
        `"${r.slot}"`,
        r.orderCount,
        r.totalQty
      ].join(","));
    });
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `INTIBUTTA-Packing-List-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function printPackingSlip(summary) {
    const win = window.open("", "_blank", "width=720,height=800");
    if (!win) return;
    const rowsHtml = summary.packingRows.length
      ? summary.packingRows.map((r) => `<tr><td style="padding:8px;border:1px solid #cbd5e1;">${r.item}</td><td style="padding:8px;border:1px solid #cbd5e1;">${r.slot}</td><td style="padding:8px;border:1px solid #cbd5e1;text-align:center;">${r.orderCount}</td><td style="padding:8px;border:1px solid #cbd5e1;text-align:center;font-weight:bold;">${r.totalQty}</td></tr>`).join("")
      : `<tr><td colspan="4" style="padding:12px;text-align:center;">No active orders to pack yet.</td></tr>`;

    win.document.write(`
      <html><head><title>INTIBUTTA Batch Packing List</title></head>
      <body style="font-family:Arial,sans-serif;padding:24px;color:#1e293b;">
        <h2 style="margin:0 0 4px;">INTIBUTTA — Batch Packing & Prep List</h2>
        <p style="margin:0 0 16px;color:#475569;">Date: ${new Date().toLocaleDateString("en-IN")} • Total Orders: ${summary.totalOrders} • Pending: ${summary.pendingCount} • COD: ${summary.codCount} | UPI: ${summary.upiCount}</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="padding:8px;border:1px solid #cbd5e1;text-align:left;">Item & Weight</th>
              <th style="padding:8px;border:1px solid #cbd5e1;text-align:left;">Slot</th>
              <th style="padding:8px;border:1px solid #cbd5e1;">Orders</th>
              <th style="padding:8px;border:1px solid #cbd5e1;">Total Packs</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <script>window.onload = function() { window.print(); };<\/script>
      </body></html>
    `);
    win.document.close();
  }

  // 2. Render Sales Summary + Quick Price & Stock Table inside Admin Panel
  function renderAdminOpsSuite() {
    const adminContainer = document.querySelector("#adminDashboard, #adminPanelModal .modal-box, .admin-panel-body, #adminContent");
    if (!adminContainer) return;

    // Remove legacy stock-only panel if present
    const legacyPanel = document.getElementById("adminProductStockPanel");
    if (legacyPanel) legacyPanel.remove();

    let suite = document.getElementById("adminOpsSuiteContainer");
    if (!suite) {
      suite = document.createElement("div");
      suite.id = "adminOpsSuiteContainer";
      adminContainer.appendChild(suite);
    }

    const products = typeof getProducts === "function" ? getProducts() : [];
    const summary = computeTodaySalesAndPacking();

    const sig = JSON.stringify({
      p: products.map((x) => [x.id, x.discountPrice, x.inStock]),
      o: [summary.totalOrders, summary.pendingCount, summary.codCount, summary.upiCount]
    });
    if (suite.dataset.renderedSig === sig) return;
    suite.dataset.renderedSig = sig;

    const packingBodyHtml = summary.packingRows.length
      ? summary.packingRows.map((r) => `
          <tr>
            <td><strong>${r.item}</strong></td>
            <td>${r.slot}</td>
            <td>${r.orderCount}</td>
            <td><strong>${r.totalQty}</strong></td>
          </tr>
        `).join("")
      : `<tr><td colspan="4" style="text-align:center;color:#64748b;">No orders recorded yet.</td></tr>`;

    const quickEditRowsHtml = products.map((prod) => {
      const numPrice = parseNumeric(prod.discountPrice);
      const isSoldOut = prod.inStock === false;
      return `
        <tr data-prod-id="${prod.id}">
          <td>
            <div style="font-weight:700;color:#1e293b;">${prod.title}</div>
            <div style="font-size:0.72rem;color:#64748b;">${prod.mainCategoryName || ""}</div>
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:6px;">
              <span>₹</span>
              <input type="number" class="admin-price-input" value="${numPrice}" min="1" aria-label="Price for ${prod.title}">
              <button type="button" class="admin-save-row-btn" data-action="save-price">Save</button>
            </div>
          </td>
          <td>
            <button type="button" class="admin-stock-toggle-btn ${isSoldOut ? "sold-out" : "in-stock"}" data-action="toggle-stock">
              ${isSoldOut ? "Sold Out" : "In Stock"}
            </button>
          </td>
        </tr>
      `;
    }).join("");

    suite.innerHTML = `
      <div class="admin-ops-card">
        <div class="admin-ops-header">
          <h4>📊 ${summary.isTodayFiltered ? "Today's" : "Store"} Sales Summary & Batch Packing</h4>
          <div class="admin-export-actions">
            <button type="button" class="admin-action-btn" id="adminExportCsvBtn">⬇️ Export Packing CSV</button>
            <button type="button" class="admin-action-btn primary" id="adminPrintPackingBtn">🖨️ Print Batch List</button>
          </div>
        </div>
        <div class="admin-kpi-grid">
          <div class="admin-kpi-box">
            <span class="admin-kpi-label">Total Orders</span>
            <span class="admin-kpi-val">${summary.totalOrders} (₹${summary.totalRevenue.toLocaleString("en-IN")})</span>
          </div>
          <div class="admin-kpi-box">
            <span class="admin-kpi-label">Pending Delivery</span>
            <span class="admin-kpi-val" style="color:#ea580c;">${summary.pendingCount}</span>
          </div>
          <div class="admin-kpi-box">
            <span class="admin-kpi-label">COD Orders</span>
            <span class="admin-kpi-val" style="color:#1e293b;">${summary.codCount}</span>
          </div>
          <div class="admin-kpi-box">
            <span class="admin-kpi-label">UPI Paid Orders</span>
            <span class="admin-kpi-val">${summary.upiCount}</span>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="admin-packing-table">
            <thead>
              <tr>
                <th>Item & Pack Weight</th>
                <th>Slot</th>
                <th>Orders</th>
                <th>Total Packs</th>
              </tr>
            </thead>
            <tbody>${packingBodyHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="admin-ops-card">
        <div class="admin-ops-header">
          <h4>⚡ One-Click Daily Price & Stock Quick-Edit</h4>
          <span style="font-size:0.75rem;color:#64748b;">Updates storefront & Google Sheet immediately</span>
        </div>
        <div style="overflow-x:auto;">
          <table class="admin-quick-edit-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Today's Price</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody id="adminQuickEditBody">${quickEditRowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("adminExportCsvBtn").addEventListener("click", () => exportPackingCsv(summary.packingRows));
    document.getElementById("adminPrintPackingBtn").addEventListener("click", () => printPackingSlip(summary));

    document.getElementById("adminQuickEditBody").addEventListener("click", async (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const tr = btn.closest("tr");
      const prodId = tr ? tr.dataset.prodId : "";
      if (!prodId) return;

      const list = typeof getProducts === "function" ? getProducts() : [];
      const item = list.find((p) => String(p.id) === String(prodId));
      if (!item) return;

      if (btn.dataset.action === "save-price") {
        const input = tr.querySelector(".admin-price-input");
        const newPriceNum = parseNumeric(input ? input.value : 0);
        if (newPriceNum <= 0) return;

        const oldBase = parseNumeric(item.discountPrice) || newPriceNum;
        item.discountPrice = `₹${newPriceNum}`;
        if (Array.isArray(item.packSizes) && item.packSizes.length > 0 && oldBase > 0) {
          const ratio = newPriceNum / oldBase;
          item.packSizes = item.packSizes.map((ps, i) => ({
            label: ps.label,
            price: i === 0 ? newPriceNum : Math.max(1, Math.round(ps.price * ratio))
          }));
        }

        localStorage.setItem("intibutta_products", JSON.stringify(list));
        if (typeof renderProductGrid === "function") renderProductGrid();

        btn.textContent = "Saved ✓";
        setTimeout(() => { btn.textContent = "Save"; }, 1200);

        const hook = getWebhook();
        if (hook) {
          fetch(hook, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "quickUpdateProduct",
              productId: item.id,
              discountPrice: item.discountPrice,
              packSizes: item.packSizes,
              inStock: item.inStock !== false
            })
          }).catch(() => {});
        }
      }

      if (btn.dataset.action === "toggle-stock") {
        const nextInStock = item.inStock === false;
        item.inStock = nextInStock;
        localStorage.setItem("intibutta_products", JSON.stringify(list));
        if (typeof renderProductGrid === "function") renderProductGrid();
        suite.dataset.renderedSig = "";
        renderAdminOpsSuite();

        const hook = getWebhook();
        if (hook) {
          fetch(hook, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "quickUpdateProduct",
              productId: item.id,
              inStock: nextInStock
            })
          }).catch(() => {});
        }
      }
    });
  }

  // 3. Morning Slot Cut-Off Timer
  function enforceMorningSlotCutoff() {
    if (new Date().getHours() < MORNING_CUTOFF_HOUR) return;
    const checkoutRoot = document.getElementById("checkoutModal") || document.getElementById("orderModal") || document.body;
    checkoutRoot.querySelectorAll("option, label, input[type='radio']").forEach((el) => {
      const labelText = (el.textContent || el.value || "").toLowerCase();
      if (!labelText.includes("morning") || labelText.includes("morning / evening")) return;
      if (el.tagName === "OPTION") {
        el.disabled = true;
        if (!el.textContent.includes("Closed")) {
          el.textContent = `${el.textContent.trim()} (Closed for today — book Evening)`;
        }
        if (el.selected && el.parentElement) {
          const eveningOpt = Array.from(el.parentElement.options).find((o) => !o.disabled);
          if (eveningOpt) el.parentElement.value = eveningOpt.value;
        }
      }
    });
  }

  setInterval(() => {
    renderAdminOpsSuite();
    enforceMorningSlotCutoff();
  }, 400);
})();
/* ==========================================================================
   ZERO-CODE REBRANDING ENGINE (READS Store_Config TAB FROM GOOGLE SHEET)
   ========================================================================== */
(function initZeroCodeStoreConfig() {
  const CONFIG_CACHE_KEY = "intibutta_store_config_v1";

  function applyStoreConfigToPage(cfg) {
    if (!cfg || typeof cfg !== "object") return;

    // 1. Store Name, Telugu Subtitle & Page Title
    if (cfg.storeName) {
      const name = String(cfg.storeName).trim();
      document.title = `${name} — Fresh Daily Market`;
      document.querySelectorAll(".brand-title-large, [data-i18n='brandTitle']").forEach((el) => {
        el.textContent = name;
      });
      if (typeof I18N_DICT !== "undefined") {
        I18N_DICT.en.brandTitle = name;
        I18N_DICT.en.pwaTitle = `Install ${name} App`;
      }
      window.DYNAMIC_UPI_NAME = String(cfg.upiName || name).trim();
    }

    if (cfg.teluguSubtitle) {
      const sub = String(cfg.teluguSubtitle).trim();
      document.querySelectorAll(".brand-tagline-sub, [data-i18n='brandTagline']").forEach((el) => {
        el.textContent = sub;
      });
      if (typeof I18N_DICT !== "undefined") {
        I18N_DICT.en.brandTagline = sub;
      }
    }

    // 2. Store Logo URL
    if (cfg.logoUrl) {
      const logo = String(cfg.logoUrl).trim();
      document.querySelectorAll(".brand-logo-img").forEach((img) => {
        if (img.src !== logo) img.src = logo;
      });
    }

    // 3. WhatsApp Number & UPI ID
    if (cfg.whatsappNumber) {
      const wa = String(cfg.whatsappNumber).replace(/[^0-9]/g, "");
      if (wa) {
        window.DYNAMIC_WHATSAPP_NUMBER = wa;
        document.querySelectorAll("a[href*='wa.me/']").forEach((a) => {
          a.href = a.href.replace(/wa\.me\/[0-9]+/, `wa.me/${wa}`);
        });
      }
    }

    if (cfg.upiId) {
      window.DYNAMIC_UPI_ID = String(cfg.upiId).trim();
    }

    // 4. Delivery Pincodes, Area Fees & Free-Delivery Threshold
    if (cfg.allowedPincodes) {
      const pins = String(cfg.allowedPincodes)
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      if (pins.length > 0 && typeof AMALAPURAM_LOCAL_PINCODES !== "undefined") {
        AMALAPURAM_LOCAL_PINCODES.length = 0;
        pins.forEach((p) => AMALAPURAM_LOCAL_PINCODES.push(p));
      }
    }

    const zoneSelect = document.getElementById("deliveryZoneSelect");
    if (zoneSelect && (cfg.townFee !== undefined || cfg.villageFee !== undefined)) {
      const townFee = Number(cfg.townFee ?? 25);
      const villageFee = Number(cfg.villageFee ?? 40);
      const city = String(cfg.cityLocation || "Local").trim();
      Array.from(zoneSelect.options).forEach((opt) => {
        if (opt.value === "25" || opt.dataset.zone === "town") {
          opt.dataset.zone = "town";
          opt.value = String(townFee);
          opt.textContent = `🛵 ${city} Town — +₹${townFee}`;
        } else if (opt.value === "40" || opt.dataset.zone === "village") {
          opt.dataset.zone = "village";
          opt.value = String(villageFee);
          opt.textContent = `🏍️ Nearby Villages — +₹${villageFee}`;
        }
      });
    }

    if (cfg.freeDeliveryThreshold !== undefined && cfg.freeDeliveryThreshold !== "") {
      const threshold = Number(cfg.freeDeliveryThreshold) || 299;
      localStorage.setItem("intibutta_delivery_rule", JSON.stringify({ enabled: true, threshold }));
    }

    // 5. Morning & Evening Slot Timings
    if (cfg.morningSlot) {
      const mSlot = `🌅 Morning Slot (${String(cfg.morningSlot).trim()})`;
      document.querySelectorAll("[data-i18n='morningSlotTitle'], [data-i18n='coSlotMorning']").forEach((el) => {
        el.textContent = mSlot;
      });
    }

    if (cfg.eveningSlot) {
      const eSlot = `🌆 Evening Slot (${String(cfg.eveningSlot).trim()})`;
      document.querySelectorAll("[data-i18n='eveningSlotTitle'], [data-i18n='coSlotEvening']").forEach((el) => {
        el.textContent = eSlot;
      });
    }
  }

  // Apply cached config immediately on load so there is zero flash of old branding
  try {
    const cached = JSON.parse(localStorage.getItem(CONFIG_CACHE_KEY) || "null");
    if (cached) applyStoreConfigToPage(cached);
  } catch (_) {}

  // Fetch latest Store_Config from Google Sheet Web App
  async function fetchLiveStoreConfig() {
    const url = typeof GOOGLE_SHEET_WEBHOOK_URL !== "undefined" ? GOOGLE_SHEET_WEBHOOK_URL : "";
    if (!url) return;
    try {
      const res = await fetch(`${url}?action=getConfig&t=${Date.now()}`);
      const data = await res.json();
      if (data && data.storeConfig) {
        localStorage.setItem(CONFIG_CACHE_KEY, JSON.stringify(data.storeConfig));
        applyStoreConfigToPage(data.storeConfig);
      }
    } catch (_) {}
  }

  fetchLiveStoreConfig();
})();
/* ==========================================================================
   INTIBUTTA — REPEAT-CUSTOMER AUTO-FILL (localStorage)
   Saves Name, Phone, Amalapuram Locality/Address, Pincode & Delivery Slot
   ========================================================================== */
(function initRepeatCustomerAutofill() {
  const PROFILE_KEY = "intibutta_customer_profile";

  function getSavedProfile() {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function findCheckoutFields(root = document) {
    const scope =
      root.querySelector("#orderModal.active, #checkoutModal.active, #cartDrawerModal.active") ||
      root.querySelector("#orderModal, #checkoutModal, #cartDrawerModal") ||
      root;

    const nameEl =
      scope.querySelector("#custName, #customerName, #orderName, #buyerName, input[name*='name' i], input[placeholder*='Name' i], input[placeholder*='పేరు' i]");
    const phoneEl =
      scope.querySelector("#custPhone, #customerPhone, #orderPhone, #buyerPhone, input[type='tel'], input[name*='phone' i], input[name*='mobile' i], input[placeholder*='Phone' i], input[placeholder*='Mobile' i], input[placeholder*='ఫోన్' i]");
    const localityEl =
      scope.querySelector("#custLocality, #locality, #area, #village, select[name*='locality' i], select[name*='area' i], input[name*='locality' i]");
    const addressEl =
      scope.querySelector("#custAddress, #customerAddress, #orderAddress, #address, textarea[name*='address' i], input[name*='address' i], textarea[placeholder*='Address' i], input[placeholder*='Address' i], textarea[placeholder*='చిరునామా' i]");
    const pincodeEl =
      scope.querySelector("#custPincode, #pincode, #zip, input[name*='pin' i], input[placeholder*='Pincode' i], input[placeholder*='533201' i]");
    const slotEl =
      scope.querySelector("#deliverySlot, #orderSlot, #slotSelect, select[name*='slot' i], select[id*='slot' i]");
    const slotRadioEl =
      scope.querySelector("input[type='radio'][name*='slot' i]:checked");

    return { nameEl, phoneEl, localityEl, addressEl, pincodeEl, slotEl, slotRadioEl, scope };
  }

  function saveCustomerProfile() {
    const { nameEl, phoneEl, localityEl, addressEl, pincodeEl, slotEl, slotRadioEl } = findCheckoutFields();
    const existing = getSavedProfile() || {};

    const name = (nameEl?.value || existing.name || "").trim();
    const phone = (phoneEl?.value || existing.phone || "").trim();
    const locality = (localityEl?.value || existing.locality || "").trim();
    const address = (addressEl?.value || existing.address || "").trim();
    const pincode = (pincodeEl?.value || existing.pincode || "").trim();
    const slot = (slotEl?.value || slotRadioEl?.value || existing.slot || "").trim();

    if (!name && !phone && !address && !locality) return;

    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify({
        name,
        phone,
        locality,
        address,
        pincode,
        slot,
        updatedAt: new Date().toISOString()
      })
    );
  }

  function applySavedCustomerProfile() {
    const saved = getSavedProfile();
    if (!saved) return;

    const { nameEl, phoneEl, localityEl, addressEl, pincodeEl, slotEl, scope } = findCheckoutFields();

    if (nameEl && !nameEl.value && saved.name) {
      nameEl.value = saved.name;
      nameEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (phoneEl && !phoneEl.value && saved.phone) {
      phoneEl.value = saved.phone;
      phoneEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (localityEl && saved.locality) {
      const hasOption =
        localityEl.tagName !== "SELECT" ||
        Array.from(localityEl.options).some((opt) => opt.value === saved.locality);
      if (hasOption) {
        localityEl.value = saved.locality;
        localityEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    if (addressEl && !addressEl.value && saved.address) {
      addressEl.value = saved.address;
      addressEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (pincodeEl && !pincodeEl.value && saved.pincode) {
      pincodeEl.value = saved.pincode;
      pincodeEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (slotEl && saved.slot) {
      const hasSlot = Array.from(slotEl.options).some((opt) => opt.value === saved.slot);
      if (hasSlot) {
        slotEl.value = saved.slot;
        slotEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
    } else if (saved.slot) {
      const matchingRadio = scope.querySelector(
        `input[type="radio"][name*="slot" i][value="${CSS.escape(saved.slot)}"]`
      );
      if (matchingRadio && !matchingRadio.checked) {
        matchingRadio.checked = true;
        matchingRadio.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  }

  // Save whenever any form submits or an order/WhatsApp/UPI confirm button is clicked
  document.addEventListener("submit", () => saveCustomerProfile(), true);

  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("button, a");
      if (!btn) return;
      const label = (btn.textContent || "").toLowerCase();
      if (
        label.includes("place order") ||
        label.includes("confirm order") ||
        label.includes("whatsapp") ||
        label.includes("upi") ||
        label.includes("ఆర్డర్")
      ) {
        saveCustomerProfile();
      }
      // Re-run autofill shortly after opening any product/order/cart modal
      setTimeout(applySavedCustomerProfile, 120);
      setTimeout(applySavedCustomerProfile, 350);
    },
    true
  );

  // Also watch for modals opening dynamically
  const observer = new MutationObserver(() => {
    applySavedCustomerProfile();
  });

  if (document.body) {
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "style"]
    });
    applySavedCustomerProfile();
  }
})();
/* ==========================================================================
   INTIBUTTA — LIVE-SYNCED TRACK ORDER POPUP + BUTTON ANIMATION
   ========================================================================== */
(function initTrackOrderPopup() {
  // Paste your Google Apps Script /exec URL here if not already on window
  const FALLBACK_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzHfZ1iBj5eNPNeZi_hBTSLijoKjAnsFTbd0m54dS5fFxYAhYDdD9M2w4ezQJjI5vFVUg/exec";

  function getApiUrl() {
    return (
      window.APPS_SCRIPT_URL ||
      window.SCRIPT_URL ||
      window.GOOGLE_SCRIPT_URL ||
      window.API_URL ||
      FALLBACK_APPS_SCRIPT_URL ||
      ""
    );
  }

  let livePollTimer = null;
  let lastTrackedQuery = "";
  let lastRenderedStatus = "";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

    function formatOrderStatus(rawStatus) {
    const key = String(rawStatus || "Pending").trim().toLowerCase();
    const map = {
      pending: "Pending",
      crafting: "Packing / Cutting",
      packing: "Packing / Cutting",
      shipped: "Out for Delivery",
      delivered: "Delivered"
    };
    return map[key] || rawStatus || "Confirmed";
  }

  function renderOrderCard(ord, fallbackQuery) {
    const id = ord.id || ord.orderId || ord.OrderID || ord["Order ID"] || fallbackQuery;
    const rawStatus = ord.status || ord.Status || ord.orderStatus || "Confirmed";
    const status = formatOrderStatus(rawStatus);
    const slot = ord.customDeliveryDate || ord.slot || ord.Slot || ord.deliverySlot || "";
    const total = ord.price || ord.total || ord.Total || ord.amount || "";

    return `
      <div class="track-status-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:0.76rem;font-weight:700;color:#15803d;text-transform:uppercase;letter-spacing:0.4px;">
            <span class="track-live-dot"></span>Live Order Status
          </span>
          <span style="font-size:0.78rem;color:#475569;font-weight:600;">#${escapeHtml(id)}</span>
        </div>
        <div style="font-size:1.12rem;font-weight:800;color:#0f172a;margin-bottom:4px;">
          ${escapeHtml(status)}
        </div>
        ${slot ? `<div style="font-size:0.84rem;color:#334155;">Slot: <strong>${escapeHtml(slot)}</strong></div>` : ""}
        ${total ? `<div style="font-size:0.84rem;color:#334155;">Total: <strong>${escapeHtml(String(total).startsWith("₹") ? total : "₹" + total)}</strong></div>` : ""}
      </div>
    `;
  }

  async function lookupOrderEverywhere(query) {
    const clean = query.trim().toLowerCase();
    const apiUrl = getApiUrl();

    if (apiUrl) {
      try {
        const sep = apiUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${apiUrl}${sep}t=${Date.now()}`, { cache: "no-store" });
        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.orders)
          ? data.orders
          : Array.isArray(data?.data)
          ? data.data
          : data?.order
          ? [data.order]
          : [];

        const match = list.find((o) => {
          const oid = String(o.id || o.orderId || o.OrderID || o["Order ID"] || "").trim().toLowerCase();
          const ph = String(o.phone || o.mobile || o.Phone || o.Mobile || "").trim().toLowerCase();
          return oid === clean || (clean.length >= 6 && ph.includes(clean));
        });
        if (match) return match;
      } catch (_) {}
    }

    for (const key of ["intibutta_orders", "orders", "admin_orders"]) {
      try {
        const arr = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(arr)) {
          const match = arr.find((o) => {
            const oid = String(o.id || o.orderId || o.OrderID || "").trim().toLowerCase();
            const ph = String(o.phone || o.mobile || o.Phone || "").trim().toLowerCase();
            return oid === clean || (clean.length >= 6 && ph.includes(clean));
          });
          if (match) return match;
        }
      } catch (_) {}
    }
    return null;
  }


  function ensurePopupExists() {
    if (document.getElementById("trackPopupBackdrop")) {
      return document.getElementById("trackPopupBackdrop");
    }

    const backdrop = document.createElement("div");
    backdrop.id = "trackPopupBackdrop";
    backdrop.className = "track-popup-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    backdrop.innerHTML = `
      <div class="track-popup-card" onclick="event.stopPropagation()">
        <div class="track-popup-header">
          <div class="track-popup-title-wrap">
            <div class="track-popup-icon">📦</div>
            <div>
              <h3 class="track-popup-title">Track Your Order</h3>
              <p class="track-popup-subtitle">Enter your Order ID or mobile number</p>
            </div>
          </div>
          <button type="button" class="track-popup-close" id="closeTrackPopupBtn" aria-label="Close">&times;</button>
        </div>

        <form id="intibuttaTrackForm" style="display:flex;flex-direction:column;gap:10px;">
          <input
            type="text"
            id="intibuttaTrackInput"
            placeholder="e.g. IB-1042 or 9876543210"
            autocomplete="off"
            required
          />
          <button type="submit" id="intibuttaTrackSubmit">Track Order →</button>
        </form>

        <div id="intibuttaTrackResult" style="margin-top:14px;font-size:0.9rem;color:#334155;"></div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const closeBtn = document.getElementById("closeTrackPopupBtn");
    const form = document.getElementById("intibuttaTrackForm");
    const input = document.getElementById("intibuttaTrackInput");
    const submitBtn = document.getElementById("intibuttaTrackSubmit");
    const resultBox = document.getElementById("intibuttaTrackResult");

    function stopLivePolling() {
      if (livePollTimer) {
        clearInterval(livePollTimer);
        livePollTimer = null;
      }
    }

    function closePopup() {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
      stopLivePolling();
    }

    async function runTrackLookup(query, isSilentRefresh = false) {
      if (!isSilentRefresh) {
        submitBtn.classList.add("is-tracking");
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="track-spinner"></span>Checking Live Status...`;
      }

      const found = await lookupOrderEverywhere(query);

      if (!isSilentRefresh) {
        submitBtn.classList.remove("is-tracking");
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Track Order →`;
      }

      if (found) {
        const currentStatus = String(found.status || found.Status || found.orderStatus || "");
        if (!isSilentRefresh || currentStatus !== lastRenderedStatus) {
          lastRenderedStatus = currentStatus;
          resultBox.innerHTML = renderOrderCard(found, query);
        }
      } else if (!isSilentRefresh) {
        lastRenderedStatus = "";
        resultBox.innerHTML = `
          <div style="padding:12px;border-radius:12px;background:#fefce8;border:1px solid #fef08a;color:#854d0e;">
            No order found for <strong>${escapeHtml(query)}</strong>. Please check the Order ID and try again.
          </div>
        `;
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const query = (input.value || "").trim();
      if (!query) {
        input.focus();
        return;
      }
      lastTrackedQuery = query;
      lastRenderedStatus = "";
      stopLivePolling();

      await runTrackLookup(query, false);

      // Keep checking every 2 seconds while popup stays open so admin updates appear right away
      livePollTimer = setInterval(() => {
        if (backdrop.classList.contains("open") && lastTrackedQuery) {
          runTrackLookup(lastTrackedQuery, true);
        }
      }, 2000);
    });

    // Instant cross-tab update when admin.html updates localStorage on the same browser
    window.addEventListener("storage", (e) => {
      if (
        backdrop.classList.contains("open") &&
        lastTrackedQuery &&
        (e.key === "intibutta_orders" || e.key === "orders" || e.key === "intibutta_status_ping")
      ) {
        runTrackLookup(lastTrackedQuery, true);
      }
    });

    closeBtn.addEventListener("click", closePopup);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closePopup();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closePopup();
    });

    return backdrop;
  }

  function openTrackPopup(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const backdrop = ensurePopupExists();
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    const input = document.getElementById("intibuttaTrackInput");
    if (input) {
      setTimeout(() => {
        input.focus();
        input.click();
      }, 60);
    }
  }

  window.openTrackOrder = openTrackPopup;
  window.openTrackModal = openTrackPopup;
  window.toggleTrackOrder = openTrackPopup;
  window.showTrackOrder = openTrackPopup;
  window.openTrackOrderPopup = openTrackPopup;

  document.addEventListener(
    "click",
    (e) => {
      const backdrop = document.getElementById("trackPopupBackdrop");
      const trigger = e.target.closest("a, button");
      if (!trigger || (backdrop && backdrop.contains(trigger))) return;

      const text = (trigger.textContent || "").trim().toLowerCase();
      const onclick = (trigger.getAttribute("onclick") || "").toLowerCase();
      const href = (trigger.getAttribute("href") || "").toLowerCase();

      if (
        text.includes("track order") ||
        text.includes("ఆర్డర్ ట్రాక్") ||
        onclick.includes("track") ||
        href.includes("track")
      ) {
        openTrackPopup(e);
      }
    },
    true
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensurePopupExists);
  } else {
    ensurePopupExists();
  }
})();
