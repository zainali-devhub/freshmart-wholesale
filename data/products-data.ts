export type ProductCategoryId =
  | "all"
  | "groceries"
  | "beverages"
  | "snacks"
  | "licensed"

export type ProductAvailability = "In Stock" | "Trade Order" | "Seasonal"

export interface WholesaleProduct {
  id: string
  sku: string
  name: string
  category: Exclude<ProductCategoryId, "all">
  categoryLabel: string
  departmentEnquiryId: string
  packSize: string
  unitsPerCase: number
  moqCases: number
  palletCases: number
  availability: ProductAvailability
  storageClass: string
  tradeChannel: string
  image: string
  imageAlt: string
  description: string
  specs: string[]
  ageRestricted?: boolean
}

export const productCategoryTabs: { id: ProductCategoryId; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "groceries", label: "Groceries & Catering" },
  { id: "beverages", label: "Soft Drinks & Beverages" },
  { id: "snacks", label: "Snacks & Confectionery" },
  { id: "licensed", label: "Licensed & Tobacco (18+)" },
]

export const wholesaleProducts: WholesaleProduct[] = [
  {
    id: "fm-grc-oil-20l",
    sku: "FM-GRC-101",
    name: "Refined Rapeseed Commercial Frying Oil",
    category: "groceries",
    categoryLabel: "Groceries & Catering",
    departmentEnquiryId: "pantry-catering",
    packSize: "1 × 20L Sealed Catering Tin / Drum",
    unitsPerCase: 1,
    moqCases: 4,
    palletCases: 40,
    availability: "In Stock",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Takeaways, Restaurants & Catering",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "High-bay wholesale warehouse racks stacked with wrapped catering bulk stock",
    description:
      "High-smoke-point commercial frying oil packed in heavy-duty 20L trade drums suited to chip shops, takeaways, and high-output hospitality kitchens.",
    specs: [
      "Tamper-evident cap seal inspected prior to pallet wrapping",
      "Suitable for commercial deep fryers and batch prep",
      "Available in single-drum additions or full 40-drum pallets",
    ],
  },
  {
    id: "fm-grc-basmati-20kg",
    sku: "FM-GRC-104",
    name: "Aged Long-Grain Catering Basmati Rice",
    category: "groceries",
    categoryLabel: "Groceries & Catering",
    departmentEnquiryId: "pantry-catering",
    packSize: "1 × 20kg Commercial Sacks (or 4 × 5kg)",
    unitsPerCase: 1,
    moqCases: 5,
    palletCases: 50,
    availability: "In Stock",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Hospitality, Grocers & Takeaway Kitchens",
    image: "/images/fm-cash-carry-aisle.jpg",
    imageAlt: "Bright commercial wholesale grocery aisle with packaged dry staples and shelf cases",
    description:
      "Consistent commercial-grade aged basmati rice supplied in stitched woven catering sacks or retail-ready multi-bag outers.",
    specs: [
      "Clean grain grading suited to high-volume restaurant service",
      "Packed dry on wrapped pallets for transit protection",
      "Can be combined with oils, flour & pulses on one order",
    ],
  },
  {
    id: "fm-grc-plum-tomatoes",
    sku: "FM-GRC-109",
    name: "Italian Chopped & Plum Catering Tomatoes",
    category: "groceries",
    categoryLabel: "Groceries & Catering",
    departmentEnquiryId: "pantry-catering",
    packSize: "6 × 2.55kg (A10 Trade Tins)",
    unitsPerCase: 6,
    moqCases: 4,
    palletCases: 64,
    availability: "In Stock",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Foodservice, Pizzerias & Catering",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "Commercial catering pallets stacked inside wholesale warehouse",
    description:
      "Heavyweight A10 foodservice tins packed in sturdy 6-tin trays built for sauces, curries, pasta bases, and pizza kitchens.",
    specs: [
      "Thickened natural tomato juice consistency",
      "Dent-checked trays prior to shrink-wrap",
      "Long ambient store shelf stability",
    ],
  },
  {
    id: "fm-bev-cola-330",
    sku: "FM-BEV-201",
    name: "Classic Sparkling Cola 330ml Can Trays",
    category: "beverages",
    categoryLabel: "Soft Drinks & Beverages",
    departmentEnquiryId: "beverages",
    packSize: "24 × 330ml Shrink-Wrapped Tray",
    unitsPerCase: 24,
    moqCases: 10,
    palletCases: 99,
    availability: "In Stock",
    storageClass: "Ambient Beverage",
    tradeChannel: "Convenience Stores, Takeaways & Forecourts",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Wholesale shelves stocked with soft drink cases and bottled beverages",
    description:
      "Core high-turn 330ml carbonated cans packed in clear-film 24-can trays ready for store chillers or takeaway meal deals.",
    specs: [
      "High-turnover standard UK retail can format",
      "Palletised 11 layers high for clean forklift unloading",
      "Mixable with lemon-lime & orange 24-can flavours",
    ],
  },
  {
    id: "fm-bev-water-500",
    sku: "FM-BEV-205",
    name: "Still Spring Water 500ml Trade Cases",
    category: "beverages",
    categoryLabel: "Soft Drinks & Beverages",
    departmentEnquiryId: "beverages",
    packSize: "24 × 500ml PET Bottles",
    unitsPerCase: 24,
    moqCases: 10,
    palletCases: 72,
    availability: "In Stock",
    storageClass: "Ambient Beverage",
    tradeChannel: "Retail, Catering, Events & Forecourts",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Bottled beverages and multipack cases lined along wholesale shelves",
    description:
      "Clean screw-cap 500ml still spring water in heavy-duty 24-bottle wholesale packs for everyday grab-and-go retail counters.",
    specs: [
      "Ideal everyday companion for lunchtime meal deals",
      "Durable shrink film handles dense multi-case stacking",
      "Consistent year-round stock allocation",
    ],
  },
  {
    id: "fm-bev-energy-250",
    sku: "FM-BEV-212",
    name: "Isotonic & Functional Energy Drink Cases",
    category: "beverages",
    categoryLabel: "Soft Drinks & Beverages",
    departmentEnquiryId: "beverages",
    packSize: "24 × 250ml Slimline Cans",
    unitsPerCase: 24,
    moqCases: 6,
    palletCases: 108,
    availability: "Trade Order",
    storageClass: "Ambient Beverage",
    tradeChannel: "Convenience Stores & Forecourts",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Commercial drinks aisle displaying soft drinks and energy multipacks",
    description:
      "Chiller-ready slimline energy trays designed for maximum shelf density in convenience fridges and roadside retail.",
    specs: [
      "Compact shelf footprint for high revenue per facing",
      "Available with sugar-free and mixed-fruit variants",
      "Mixed pallet compatibility with 330ml carbonated lines",
    ],
  },
  {
    id: "fm-snk-crisps-32",
    sku: "FM-SNK-301",
    name: "Assorted Grab-Bag Salted & Flavoured Crisps",
    category: "snacks",
    categoryLabel: "Snacks & Confectionery",
    departmentEnquiryId: "snacks-retail",
    packSize: "32 × 45g Foil Grab Bags per Carton",
    unitsPerCase: 32,
    moqCases: 6,
    palletCases: 42,
    availability: "In Stock",
    storageClass: "Ambient Retail",
    tradeChannel: "Convenience, Newsagents & Takeaways",
    image: "/images/fm-snacks-confectionery.jpg",
    imageAlt: "Bright retail wall stocked with colourful packaged crisps and savoury snacks",
    description:
      "High-margin savoury grab-bag crisps boxed cleanly in rigid cardboard outers to prevent bag crushing during delivery.",
    specs: [
      "Shelf-ready perforated carton display option",
      "Core Ready Salted, Cheese & Onion and Salt & Vinegar lines",
      "Top-stacked lightly on mixed convenience pallets",
    ],
  },
  {
    id: "fm-snk-choc-outers",
    sku: "FM-SNK-306",
    name: "Milk Chocolate Impulse Countline Bars",
    category: "snacks",
    categoryLabel: "Snacks & Confectionery",
    departmentEnquiryId: "snacks-retail",
    packSize: "24 × 45g Counter Display Outer",
    unitsPerCase: 24,
    moqCases: 5,
    palletCases: 120,
    availability: "In Stock",
    storageClass: "Cool Ambient (<20°C)",
    tradeChannel: "Till Counters, Forecourts & Mini-Markets",
    image: "/images/fm-snacks-confectionery.jpg",
    imageAlt: "Wholesale snack and confectionery shelf stock in crisp commercial lighting",
    description:
      "Fast-turn till-point chocolate bars presented in clean counter display trays for impulse purchase beside shop tills.",
    specs: [
      "Pop-up cardboard retail counter display",
      "Temperature-aware ambient bay storage",
      "Clear best-before date visibility on outer carton",
    ],
  },
  {
    id: "fm-snk-biscuit-multipack",
    sku: "FM-SNK-311",
    name: "Tea-Time Digestives & Wrapped Mini Biscuits",
    category: "snacks",
    categoryLabel: "Snacks & Confectionery",
    departmentEnquiryId: "snacks-retail",
    packSize: "12 × 300g Packets (or 100 × 2-Pack Portions)",
    unitsPerCase: 12,
    moqCases: 4,
    palletCases: 60,
    availability: "Seasonal",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Cafés, Office Catering & Independent Grocers",
    image: "/images/fm-cash-carry-aisle.jpg",
    imageAlt: "Clean wholesale grocery shelving displaying biscuits, cereals, and ambient cartons",
    description:
      "Everyday wrapped biscuit packets for grocery shelves plus individually wrapped two-biscuit catering portions for cafés.",
    specs: [
      "Long ambient shelf window for slower-moving outlets",
      "Sturdy cardboard outers reduce transit breakage",
      "Pairs easily with commercial tea & instant coffee tins",
    ],
  },
  {
    id: "fm-lic-spirits-70cl",
    sku: "FM-LIC-401",
    name: "Duty-Paid Vodka & Gin House Pour Cases (70cl)",
    category: "licensed",
    categoryLabel: "Licensed & Tobacco (18+)",
    departmentEnquiryId: "tobacco-convenience",
    packSize: "6 × 70cl Glass Bottles per Sealed Case",
    unitsPerCase: 6,
    moqCases: 3,
    palletCases: 80,
    availability: "In Stock",
    storageClass: "Secure Licensed Store (18+)",
    tradeChannel: "Licensed Off-Licences & Hospitality Bars",
    image: "/images/fm-licensed-trade.jpg",
    imageAlt: "Illuminated commercial shelves holding rows of licensed glass spirit bottles",
    description:
      "Commercial UK duty-paid house-pour spirit cases supplied exclusively to licensed premises and verified trade merchants.",
    specs: [
      "UK duty-paid documentation & business invoice",
      "Divider-lined cartons protecting 70cl glass bottles",
      "Requires valid trade account verification prior to release",
    ],
    ageRestricted: true,
  },
  {
    id: "fm-lic-rtd-mixers",
    sku: "FM-LIC-404",
    name: "Tonic, Ginger Ale & Pre-Mixed Spirit Cases",
    category: "licensed",
    categoryLabel: "Licensed & Tobacco (18+)",
    departmentEnquiryId: "tobacco-convenience",
    packSize: "24 × 200ml Glass or 12 × 250ml RTD Cans",
    unitsPerCase: 24,
    moqCases: 5,
    palletCases: 90,
    availability: "In Stock",
    storageClass: "Secure Licensed Store (18+)",
    tradeChannel: "Off-Licences, Bars & Licensed Venues",
    image: "/images/fm-licensed-trade.jpg",
    imageAlt: "Backlit commercial beverage bottle tiers inside licensed trade display",
    description:
      "Small-format bar mixer bottles alongside pre-mixed RTD alcoholic cans packed for convenience chillers and back-bar fridges.",
    specs: [
      "Zero wasted mixer volume with 200ml bar-standard bottles",
      "Can be co-ordered with soft drinks & snacks",
      "Age-restricted compliance applied on RTD lines",
    ],
    ageRestricted: true,
  },
  {
    id: "fm-lic-tobacco-master",
    sku: "FM-LIC-409",
    name: "Track-and-Trace Compliant Tobacco Outers",
    category: "licensed",
    categoryLabel: "Licensed & Tobacco (18+)",
    departmentEnquiryId: "tobacco-convenience",
    packSize: "Plain Master Outers (10 × 20s / Rolling Packs)",
    unitsPerCase: 10,
    moqCases: 2,
    palletCases: 120,
    availability: "Trade Order",
    storageClass: "Controlled Regulated Vault (18+)",
    tradeChannel: "EO/FID Registered UK Retailers Only",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "Controlled commercial wholesale dispatch cartons wrapped neatly on racking",
    description:
      "Regulated tobacco and rolling wholesale outers under SIC 46390 distributed strictly to verified UK commercial buyers holding valid Economic Operator & Facility IDs.",
    specs: [
      "Mandatory UK Track & Trace EO/FID scan check at dispatch",
      "Strictly zero direct-to-consumer or public sales",
      "Plain sealed outer cartons with commercial B2B paperwork",
    ],
    ageRestricted: true,
  },
]
