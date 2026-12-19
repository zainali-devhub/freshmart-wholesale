export interface WholesalePillar {
  value: string
  label: string
  detail: string
}

export interface WholesaleDepartment {
  id: string
  title: string
  eyebrow: string
  summary: string
  image: string
  imageAlt: string
  packFormat: string
  storageClass: string
  highlights: string[]
}

export interface BuyerSector {
  id: string
  label: string
  eyebrow: string
  title: string
  summary: string
  keyLines: string[]
  supplyBenefits: string[]
}

export interface OrderFormat {
  id: string
  title: string
  badge: string
  description: string
  idealFor: string
}

export interface SupplyStep {
  step: string
  title: string
  description: string
  meta: string
}

export interface QualityStandard {
  title: string
  code: string
  description: string
}

export const freshmartPillars: WholesalePillar[] = [
  {
    value: "Willenhall",
    label: "West Midlands Base",
    detail: "Registered wholesale operations at WV13 1BE serving UK trade buyers",
  },
  {
    value: "SIC 46390",
    label: "Food, Drinks & Tobacco",
    detail: "Non-specialised B2B wholesale supply across core retail & catering lines",
  },
  {
    value: "Case & Pallet",
    label: "Flexible Order Volumes",
    detail: "From mixed trade cartons to bulk catering and full-pallet orders",
  },
  {
    value: "Trade-Led",
    label: "Direct B2B Quotations",
    detail: "Clear wholesale pricing matched to your product list and frequency",
  },
]

export const wholesaleDepartments: WholesaleDepartment[] = [
  {
    id: "pantry-catering",
    title: "Packaged Groceries & Catering Bulk",
    eyebrow: "Grocery & Catering",
    summary:
      "Bulk cooking oils, sealed rice & flour sacks, tinned sauces, condiments, and dry grocery cartons supplied in trade-ready cases for kitchens and stores.",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "High-bay wholesale warehouse racks stacked with wrapped grocery and catering pallets",
    packFormat: "Case Lots & Bulk Packs",
    storageClass: "Ambient Dry Store",
    highlights: [
      "Commercial catering sizes built for high-turnover kitchens",
      "Core everyday grocery staples for independent stores",
      "Clean palletised batch handling and carton protection",
    ],
  },
  {
    id: "beverages",
    title: "Soft Drinks, Juices & Bottled Water",
    eyebrow: "Beverage Wholesale",
    summary:
      "Full-case and pallet supply of canned soft drinks, multipack water, fruit juices, and hospitality mixers for retail chillers and dining venues.",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Commercial shelving filled with soft drinks bottles, juices, and 12-pack cases",
    packFormat: "24-Pack Cases & Layers",
    storageClass: "Ambient Beverage",
    highlights: [
      "High-velocity drink formats suited to retail & takeaways",
      "Single-line or mixed-flavour pallet configurations",
      "Sturdy shrink-wrapped trays for clean bay unloading",
    ],
  },
  {
    id: "snacks-retail",
    title: "Snacks, Crisps & Confectionery Outers",
    eyebrow: "Retail & Impulse",
    summary:
      "Packaged crisps, biscuits, confectionery multipacks, and counter display cartons curated for convenience retailers, cafés, and local grocers.",
    image: "/images/fm-snacks-confectionery.jpg",
    imageAlt: "Vibrant packaged crisps, snacks, and confectionery shelf wall",
    packFormat: "Display Outers & Cartons",
    storageClass: "Ambient Retail",
    highlights: [
      "Shelf-ready outer cases for fast retail merchandising",
      "Consistent counter-stock replenishment for busy shops",
      "Transparent case-quantity quoting across mixed orders",
    ],
  },
  {
    id: "tobacco-convenience",
    title: "Licensed Tobacco & Regulated Convenience",
    eyebrow: "Verified Trade (18+)",
    summary:
      "Wholesale master cartons and regulated convenience lines supplied strictly to verified UK retail and licensed commercial accounts under SIC 46390.",
    image: "/images/fm-licensed-trade.jpg",
    imageAlt: "Rows of bottled licensed spirits and commercial beverages on illuminated shelving",
    packFormat: "Master Cartons & Outers",
    storageClass: "Regulated Trade B2B",
    highlights: [
      "Supplied strictly to verified UK trade & retail buyers (18+)",
      "Secure sealed outer handling and compliant B2B documentation",
      "Combined ordering alongside soft drinks and convenience stock",
    ],
  },
]

export const buyerSectors: BuyerSector[] = [
  {
    id: "hospitality",
    label: "Restaurants & Takeaways",
    eyebrow: "Foodservice Supply",
    title: "Dependable Kitchen Staples for Dining Venues & Takeaways",
    summary:
      "Keep your kitchen stocked with bulk cooking oils, dry grains, sauces, and canned beverage cases without over-ordering storeroom space.",
    keyLines: [
      "Bulk cooking oils, tinned sauces, rice & flour sacks",
      "Commercial condiments, frying essentials & dry goods",
      "Soft drink cans & bottled water cases for meal service",
    ],
    supplyBenefits: [
      "Practical catering case sizes matched to kitchen volume",
      "Consolidated staple ordering through one UK wholesaler",
      "Scheduled repeat enquiries aligned to weekly trade",
    ],
  },
  {
    id: "grocers",
    label: "Independent Grocers",
    eyebrow: "Retail Stockists",
    title: "Core Everyday Grocery, Drink & Snack Lines for Local Stores",
    summary:
      "Supplying independent food shops and mini-markets across the West Midlands and UK with fast-moving packaged groceries, drinks, and snacks.",
    keyLines: [
      "Everyday pantry tins, teas, coffees, sugar & dry staples",
      "High-demand soft drinks, juices & multipack water",
      "Shelf-ready confectionery and savoury snack display outers",
    ],
    supplyBenefits: [
      "Mixed-case flexibility across multiple aisles in one order",
      "Clear wholesale trade pricing agreed before confirmation",
      "Direct B2B coordination from our Willenhall base",
    ],
  },
  {
    id: "convenience-licensed",
    label: "Convenience & Licensed Retail",
    eyebrow: "Forecourts & Local Shops",
    title: "High-Turnover Beverage, Impulse & Regulated Convenience Stock",
    summary:
      "Supporting UK convenience stores, newsagents, and forecourts with soft drinks, confectionery outers, and verified B2B tobacco supply.",
    keyLines: [
      "24-pack soft drinks, energy drinks & multipack water",
      "Counter impulse snacks, crisps & confectionery outers",
      "Licensed tobacco master cartons for verified trade buyers (18+)",
    ],
    supplyBenefits: [
      "Single-source replenishment across key convenience categories",
      "Strict B2B verification on age-restricted product lines",
      "Scalable case-to-pallet trade quotations",
    ],
  },
  {
    id: "cafes-catering",
    label: "Cafés & Commercial Caterers",
    eyebrow: "Hospitality & Events",
    title: "Beverage Trays, Counter Snacks & Bulk Pantry Essentials",
    summary:
      "Serving cafés, bakeries, and event caterers with dependable drink cases, packaged counter snacks, and bulk commercial pantry lines.",
    keyLines: [
      "Tea, coffee, sugar packs & dry catering essentials",
      "Single-serve juices, canned drinks & still/sparkling water",
      "Portion-packed biscuits, snacks & retail counter packs",
    ],
    supplyBenefits: [
      "Compact outer cartons suited to busy café storerooms",
      "Simple quote-based ordering for seasonal or event demand",
      "Reliable Midlands dispatch support",
    ],
  },
]

export const orderFormats: OrderFormat[] = [
  {
    id: "mixed-cases",
    title: "Mixed Trade Cases",
    badge: "Flexible Start",
    description:
      "Combine packaged groceries, soft drinks, and snack cartons in one tailored trade quote — ideal for local stores and cafés.",
    idealFor: "Independent shops, cafés & compact kitchens",
  },
  {
    id: "full-cases",
    title: "Full-Case Multi-Packs",
    badge: "Core Wholesale",
    description:
      "Order complete manufacturer-sealed cases and catering packs with clear per-case trade pricing.",
    idealFor: "Restaurants, takeaways & convenience retailers",
  },
  {
    id: "half-full-pallets",
    title: "Half & Full Pallet Orders",
    badge: "Volume Trade",
    description:
      "Scale up to wrapped single-line or mixed-SKU pallets for maximum stock efficiency across high-demand lines.",
    idealFor: "Supermarkets, cash-and-carry buyers & distributors",
  },
  {
    id: "standing-orders",
    title: "Scheduled Repeat Supply",
    badge: "Recurring",
    description:
      "Arrange weekly or fortnightly wholesale replenishment tailored around your store shelf movement.",
    idealFor: "Established B2B trade accounts",
  },
]

export const supplySteps: SupplyStep[] = [
  {
    step: "01",
    title: "Share Your Stock List",
    description:
      "Tell us which food, beverage, snack, or licensed convenience categories you need along with case or pallet quantities.",
    meta: "Simple online intake",
  },
  {
    step: "02",
    title: "Trade Verification & Quote",
    description:
      "Our team verifies B2B account details (including 18+ compliance where applicable) and prepares clear wholesale pricing.",
    meta: "Transparent pricing",
  },
  {
    step: "03",
    title: "Order Picking & Dispatch",
    description:
      "Once confirmed, your order is picked cleanly, checked for carton integrity, and prepared for dispatch.",
    meta: "Careful handling",
  },
  {
    step: "04",
    title: "Consistent Restocking",
    description:
      "Reorder easily or move onto a recurring trade schedule as your shelves and kitchen turn stock.",
    meta: "Ongoing B2B support",
  },
]

export const freshmartAdvantages = [
  {
    title: "Complete SIC 46390 Trade Range",
    description:
      "Source packaged groceries, catering bulk, soft drinks, snacks, and licensed tobacco lines via one UK supplier.",
  },
  {
    title: "Willenhall West Midlands Hub",
    description:
      "Positioned at WV13 1BE right beside Wolverhampton, Walsall, and Birmingham commercial routes.",
  },
  {
    title: "Flexible Case-to-Pallet Ordering",
    description:
      "Whether ordering mixed cases for a convenience store or full pallets for catering, quotes scale to your volume.",
  },
  {
    title: "Strict B2B Compliance & Verification",
    description:
      "Age-restricted and licensed tobacco stock supplied solely to verified commercial trade buyers.",
  },
  {
    title: "Clean Carton & Pallet Protection",
    description:
      "Careful palletisation and outer-carton protection so food, drink, and retail stock arrives shelf-ready.",
  },
  {
    title: "Verified UK Wholesale Entity",
    description:
      "Registered in England & Wales (Co. No. 17187859) operating under SIC 46390 wholesale trade.",
  },
]

export const quickEnquiryCategoryOptions = [
  { label: "Select wholesale category", value: null },
  { label: "Packaged Groceries & Catering Bulk", value: "pantry-catering" },
  { label: "Soft Drinks, Juices & Water", value: "beverages" },
  { label: "Snacks, Crisps & Confectionery", value: "snacks-retail" },
  { label: "Licensed Tobacco & Convenience (B2B 18+)", value: "tobacco-convenience" },
  { label: "Mixed Wholesale Order / Full Range", value: "mixed-range" },
]

export const quickEnquiryBusinessOptions = [
  { label: "Select business type", value: null },
  { label: "Restaurant / Takeaway / Kitchen", value: "hospitality" },
  { label: "Independent Grocer / Supermarket", value: "grocers" },
  { label: "Convenience Store / Licensed Retail", value: "convenience-licensed" },
  { label: "Café / Bakery / Event Caterer", value: "cafes-catering" },
]
