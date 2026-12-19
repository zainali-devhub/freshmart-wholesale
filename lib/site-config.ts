export const siteConfig = {
  name: "FRESHMARTWHOLESALE LTD",
  shortName: "Freshmart Wholesale",
  tagline: "West Midlands Food, Beverage & Trade Wholesale Supplier",
  description:
    "Wholesale supply of ambient groceries, beverages, catering staples, and trade merchandise operating from Willenhall, West Midlands across UK retail and hospitality businesses.",
  companyNumber: "17187859",
  sicCode: "46390",
  sicDescription: "Non-specialised wholesale of food, beverages and tobacco",
  address: {
    street: "39 Clothier Street",
    city: "Willenhall",
    region: "West Midlands",
    country: "England",
    postcode: "WV13 1BE",
    full: "39 Clothier Street, Willenhall, England, WV13 1BE",
  },
  contact: {
    phone: "",
    email: "",
    hours: "B2B Trade Orders & Wholesale Supply",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Who We Supply", href: "/sectors" },
    { label: "About & Quality", href: "/about" },
    { label: "Trade Enquiry", href: "/trade-enquiry" },
  ],
} as const

export type SiteConfig = typeof siteConfig
