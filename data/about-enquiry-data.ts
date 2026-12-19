export interface TradeCommitment {
  number: string
  title: string
  subtitle: string
  description: string
}

export interface TradeFaqItem {
  id: string
  category: "ordering" | "compliance"
  question: string
  answer: string
}

export const tradeCommitments: TradeCommitment[] = [
  {
    number: "01",
    title: "B2B Wholesale Focus",
    subtitle: "Trade Accounts & Hospitality",
    description:
      "We supply commercial kitchens, independent grocers, and retail stores exclusively — structuring pack formats and quotations around real trade turnover.",
  },
  {
    number: "02",
    title: "Carton & Batch Integrity",
    subtitle: "Clean Warehouse Handling",
    description:
      "Packaged groceries, beverage trays, and retail display outers are stored and picked cleanly so stock arrives shelf-ready at your premises.",
  },
  {
    number: "03",
    title: "Age-Restricted Verification",
    subtitle: "Regulated Convenience (18+)",
    description:
      "Licensed tobacco and regulated convenience lines under SIC 46390 are supplied strictly to verified UK commercial buyers aged 18+ after account checks.",
  },
]

export const tradeFaqs: TradeFaqItem[] = [
  {
    id: "faq-ordering-1",
    category: "ordering",
    question: "Can we combine groceries, soft drinks, and snacks in a single enquiry?",
    answer:
      "Yes. You can select multiple wholesale departments on our Trade Enquiry form to request a combined mixed-case or pallet quotation.",
  },
  {
    id: "faq-ordering-2",
    category: "ordering",
    question: "What order sizes do you quote for?",
    answer:
      "We prepare quotations across mixed trade cartons, manufacturer-sealed full cases, and half or full pallet quantities depending on your business volume.",
  },
  {
    id: "faq-ordering-3",
    category: "ordering",
    question: "How do recurring weekly or fortnightly wholesale orders work?",
    answer:
      "Select 'Standing Order' when submitting your enquiry and note your preferred cadence. Our Willenhall team will structure repeat supply pricing around your core stock list.",
  },
  {
    id: "faq-compliance-1",
    category: "compliance",
    question: "Do you sell directly to the general public or retail consumers?",
    answer:
      "No. FRESHMARTWHOLESALE LTD operates strictly as a B2B trade wholesaler supplying commercial kitchens, grocers, convenience retailers, and trade buyers.",
  },
  {
    id: "faq-compliance-2",
    category: "compliance",
    question: "What is required to enquire about licensed tobacco & convenience lines?",
    answer:
      "All enquiries covering licensed tobacco and age-restricted lines require valid UK business details and commercial age verification (18+) prior to trade account approval.",
  },
  {
    id: "faq-compliance-3",
    category: "compliance",
    question: "Where is FRESHMARTWHOLESALE LTD registered?",
    answer:
      "We are incorporated in England & Wales (Company No. 17187859) with our registered office at 39 Clothier Street, Willenhall, England, WV13 1BE under SIC 46390.",
  },
]

export const enquirySectorItems = [
  { label: "Select your business type", value: null },
  { label: "Restaurant / Takeaway / Kitchen", value: "hospitality" },
  { label: "Independent Grocer / Supermarket", value: "grocers" },
  { label: "Convenience Store / Licensed Retail", value: "convenience-licensed" },
  { label: "Café / Bakery / Event Caterer", value: "cafes-catering" },
  { label: "Distributor / Trade Reseller", value: "trade-accounts" },
]

export const enquiryFormatOptions = [
  { label: "Mixed Cases", value: "mixed-cases" },
  { label: "Full Cases", value: "full-cases" },
  { label: "Half / Full Pallet", value: "half-full-pallets" },
  { label: "Standing Order", value: "standing-orders" },
]

export const enquiryDepartmentCheckboxes = [
  { id: "pantry-catering", label: "Packaged Groceries & Catering Bulk" },
  { id: "beverages", label: "Soft Drinks, Juices & Water" },
  { id: "snacks-retail", label: "Snacks, Crisps & Confectionery" },
  { id: "tobacco-convenience", label: "Licensed Tobacco & Trade (18+)" },
]
