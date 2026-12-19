export interface CatalogueDepartmentItem {
  id: string
  category: "groceries" | "beverages" | "snacks" | "licensed"
  eyebrow: string
  title: string
  packFormat: string
  storageClass: string
  image: string
  imageAlt: string
  description: string
  keyLines: string[]
  complianceNote?: string
}

export interface OrderTierComparison {
  tier: string
  allocation: string
  bestFor: string
  pricingBasis: string
}

export const catalogueItems: CatalogueDepartmentItem[] = [
  {
    id: "pantry-catering",
    category: "groceries",
    eyebrow: "Department 01 · Grocery & Catering",
    title: "Packaged Groceries & Catering Bulk",
    packFormat: "Cases & Bulk Sacks",
    storageClass: "Ambient Dry Store",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "High-bay wholesale racks stacked with wrapped foodservice and catering pallets",
    description:
      "Core everyday pantry and foodservice staples supplied in sealed commercial cartons, drums, and multi-unit catering cases for kitchens and independent grocers.",
    keyLines: [
      "Bulk vegetable & cooking oil containers",
      "Packaged rice, flour, pulses & dry grains",
      "Tinned tomatoes, sauces, condiments & preserves",
      "Teas, coffees, sugar & kitchen staples",
    ],
  },
  {
    id: "beverages",
    category: "beverages",
    eyebrow: "Department 02 · Beverages",
    title: "Soft Drinks, Juices & Bottled Water",
    packFormat: "24-Pack Cases & Layers",
    storageClass: "Ambient Beverage",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Commercial retail rows of soft drinks, bottled beverages, and 12-pack carton trays",
    description:
      "Fast-moving shrink-wrapped beverage trays and bottle packs suited to convenience chillers, takeaway meal deals, and hospitality stockrooms.",
    keyLines: [
      "330ml & 500ml carbonated soft drink trays",
      "Still & sparkling bottled water multipacks",
      "Fruit juices, mixers & single-serve drinks",
      "Mixed-flavour or single-SKU pallet layers",
    ],
  },
  {
    id: "snacks-retail",
    category: "snacks",
    eyebrow: "Department 03 · Snacks & Impulse",
    title: "Snacks, Crisps & Confectionery Outers",
    packFormat: "Display Outers & Cartons",
    storageClass: "Ambient Retail",
    image: "/images/fm-snacks-confectionery.jpg",
    imageAlt: "Supermarket wall stocked with packaged crisps and savoury snack packs",
    description:
      "Retail-ready display cartons and counter multipacks engineered for fast shelf merchandising across convenience stores, cafés, and local shops.",
    keyLines: [
      "Grab-bag crisps & savoury snack outers",
      "Packaged biscuits & bakery multipacks",
      "Countertop confectionery & impulse cartons",
      "Individually wrapped café & hospitality snacks",
    ],
  },
  {
    id: "tobacco-convenience",
    category: "licensed",
    eyebrow: "Department 04 · Verified Trade (18+)",
    title: "Licensed Tobacco & Regulated Convenience",
    packFormat: "Master Cartons & Outers",
    storageClass: "B2B Trade Only (18+)",
    image: "/images/fm-licensed-trade.jpg",
    imageAlt: "Commercial trade shelves displaying neatly ordered licensed beverage bottles",
    description:
      "Regulated tobacco and age-restricted convenience wholesale lines under SIC 46390, supplied strictly to verified UK commercial buyers and licensed retail accounts.",
    keyLines: [
      "Sealed trade master cartons for licensed retailers",
      "Regulated convenience counter replenishment",
      "Combined ordering alongside drinks & grocery stock",
      "Strict B2B trade verification prior to order release",
    ],
    complianceNote:
      "Supplied strictly to verified UK businesses and licensed trade buyers (18+). No direct-to-consumer retail sales.",
  },
]

export const orderTierRows: OrderTierComparison[] = [
  {
    tier: "Mixed Trade Cartons",
    allocation: "Multi-category cases combined",
    bestFor: "Independent grocers, cafés & compact kitchens",
    pricingBasis: "Quoted per case across selected lines",
  },
  {
    tier: "Full-Case Wholesale",
    allocation: "Manufacturer-sealed bulk cases",
    bestFor: "Restaurants, takeaways & busy retail stores",
    pricingBasis: "Standard case-tier wholesale rate",
  },
  {
    tier: "Half & Full Pallets",
    allocation: "Wrapped single or mixed-SKU pallets",
    bestFor: "Supermarkets, cash-and-carry & distributors",
    pricingBasis: "Volume pallet pricing based on postcode",
  },
  {
    tier: "Licensed Trade Lines (18+)",
    allocation: "Verified commercial account stock",
    bestFor: "Registered convenience stores & forecourts",
    pricingBasis: "Confirmed after B2B trade & age-check",
  },
]
