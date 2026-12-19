import {
  tradeCommitments,
  tradeFaqs,
} from "@/data/about-enquiry-data"
import {
  buyerSectors,
  freshmartAdvantages,
  orderFormats,
  supplySteps,
  wholesaleDepartments,
} from "@/data/freshmart-data"
import { wholesaleProducts } from "@/data/products-data"
import type {
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
} from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

export const defaultCmsSettings: CmsSiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  companyNumber: siteConfig.companyNumber,
  sicCode: siteConfig.sicCode,
  sicDescription: siteConfig.sicDescription,
  address: { ...siteConfig.address },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    hours: siteConfig.contact.hours,
  },
  branding: {
    logoLightUrl: "/images/logo-light.png",
    logoDarkUrl: "/images/logo-dark.png",
    headerCtaLabel: "Trade Enquiry",
    headerCtaHref: "/trade-enquiry",
    footerStatement:
      "Supplying commercial kitchens, independent grocers, and retail stockists from Willenhall across the UK.",
    footerCtaLabel: "Request Trade Price List",
    footerCtaHref: "/trade-enquiry",
    copyrightNote: "England & Wales",
  },
  socials: [],
  footerLinksTitle: "Core Trade Categories",
  footerLinks: [
    {
      id: "fl-groceries",
      label: "Ambient Groceries & Catering Pantry",
      href: "/products?category=groceries",
      visible: true,
    },
    {
      id: "fl-beverages",
      label: "Soft Drinks, Juices & Water Trays",
      href: "/products?category=beverages",
      visible: true,
    },
    {
      id: "fl-snacks",
      label: "Snacks, Confectionery & Retail Outers",
      href: "/products?category=snacks",
      visible: true,
    },
    {
      id: "fl-licensed",
      label: "Licensed Tobacco & Convenience (18+)",
      href: "/products?category=licensed",
      visible: true,
    },
  ],
}

export const defaultCmsPages: CmsPageConfig[] = [
  {
    slug: "/",
    navLabel: "Home",
    metaTitle: `${siteConfig.name} | UK Food, Beverage & Trade Wholesale`,
    metaDescription: siteConfig.description,
    visible: true,
    sortOrder: 0,
  },
  {
    slug: "/products",
    navLabel: "Products",
    metaTitle: "Products",
    metaDescription: `Search and filter commercial wholesale grocery, beverage, snack, and SIC 46390 trade lines at ${siteConfig.name} in Willenhall.`,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "/sectors",
    navLabel: "Who We Supply",
    metaTitle: "Who We Supply",
    metaDescription: `Commercial food, beverage, and licensed convenience supply for UK restaurants, grocers, convenience retailers, and caterers from ${siteConfig.name}.`,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "/about",
    navLabel: "About & Quality",
    metaTitle: "About & Quality",
    metaDescription: `Registered corporate details, Willenhall hub operations, and B2B wholesale FAQs for ${siteConfig.name} (Co. No. ${siteConfig.companyNumber}).`,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "/trade-enquiry",
    navLabel: "Trade Enquiry",
    metaTitle: "Trade Enquiry",
    metaDescription: `Submit a B2B wholesale stock enquiry or price list request to ${siteConfig.name} in Willenhall (${siteConfig.address.postcode}).`,
    visible: true,
    sortOrder: 4,
  },
]

const sectorPhotos = [
  "/images/fm-catering-pallets.jpg",
  "/images/fm-cash-carry-aisle.jpg",
  "/images/fm-licensed-trade.jpg",
  "/images/fm-beverages.jpg",
]

export const defaultCmsSections: CmsSectionRecord[] = [
  {
    id: "home.hero",
    pageSlug: "/",
    title: "Hero Showcase & Depot Mosaic",
    description: "Main above-the-fold headline, CTAs, and 3-tile depot collage.",
    sortOrder: 0,
    visible: true,
    data: {
      badgeRegion: `Willenhall · ${siteConfig.address.postcode}`,
      badgeSic: `SIC ${siteConfig.sicCode} · Food, Beverages & Trade`,
      headline: "Wholesale Food, Drinks & Retail Supply",
      headlineHighlight: "for UK Trade.",
      description: `${siteConfig.name} supplies UK convenience stores, independent grocers, takeaways, and commercial buyers with bulk groceries, beverages, snacks, and licensed trade stock from Willenhall.`,
      primaryCtaLabel: "Browse Wholesale Products",
      primaryCtaHref: "/products",
      secondaryCtaLabel: "Request Trade Price List",
      secondaryCtaHref: "/trade-enquiry",
      metaLeft: "Cases, Cartons & Full Pallets",
      metaRight: `B2B Only · Co. No. ${siteConfig.companyNumber}`,
      primaryImage: "/images/fm-cash-carry-aisle.jpg",
      primaryImageAlt:
        "Bright commercial wholesale cash-and-carry aisle stocked with packaged grocery cartons",
      primaryEyebrow: "Cash & Carry Supply",
      primaryCaption: "Bulk Groceries, Drinks & Trade Stock",
      secondaryImage: "/images/fm-catering-pallets.jpg",
      secondaryImageAlt:
        "High-bay distribution racking loaded with wrapped wholesale food and beverage pallets",
      highlightTag: `SIC ${siteConfig.sicCode}`,
      highlightTitle: "Food, Beverage & Licensed Trade",
      highlightBody:
        "Mixed cartons to full pallets supplied strictly to verified UK commercial buyers.",
    },
  },
  {
    id: "home.intro",
    pageSlug: "/",
    title: "Dark Wholesale Category Index Band",
    description: "Editorial statement with clickable numbered trade category index.",
    sortOrder: 1,
    visible: true,
    data: {
      eyebrow: `West Midlands Wholesale · ${siteConfig.address.city}`,
      headline: "One Trade Supplier Across Pantry, Beverage & Retail Aisles.",
      description: `Operating from ${siteConfig.address.street} (${siteConfig.address.postcode}), we help hospitality kitchens and retail stockists consolidate their core ambient ordering under one registered UK wholesaler.`,
      items: [
        {
          id: "pantry-catering",
          title: "Packaged Groceries & Catering Bulk",
          meta: "Case Lots & Bulk Packs · Ambient Dry Store",
          href: "/products?category=groceries",
        },
        {
          id: "beverages",
          title: "Soft Drinks, Juices & Bottled Water",
          meta: "24-Pack Cases & Layers · Ambient Beverage",
          href: "/products?category=beverages",
        },
        {
          id: "snacks-retail",
          title: "Snacks, Crisps & Confectionery Outers",
          meta: "Display Outers & Cartons · Ambient Retail",
          href: "/products?category=snacks",
        },
        {
          id: "tobacco-convenience",
          title: "Licensed Tobacco & Regulated Convenience",
          meta: "Master Cartons & Outers · Regulated Trade B2B",
          href: "/products?category=licensed",
        },
      ],
    },
  },
  {
    id: "home.explorer",
    pageSlug: "/",
    title: "Interactive Range Explorer",
    description: "Department selector tabs paired with live photo preview panel.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Interactive Range Explorer",
      headline: "Inspect Our Core Wholesale Food & Beverage Lines.",
      ctaLabel: "Full Products Directory",
      ctaHref: "/products",
      items: wholesaleDepartments.map((d) => ({ ...d })),
    },
  },
  {
    id: "home.sectors",
    pageSlug: "/",
    title: "Who We Supply Cards",
    description: "2x2 image-backed buyer sector showcase on homepage.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "Who We Supply",
      headline: "Built Around Real Hospitality, Grocery & Trade Kitchens.",
      description:
        "From independent restaurants and cafés to local grocers and commercial resellers, our wholesale supply adapts to how your team stocks and turns inventory.",
      ctaLabel: "All Trade Sectors",
      ctaHref: "/sectors",
      items: buyerSectors.map((sector, idx) => ({
        ...sector,
        image: sectorPhotos[idx] ?? "/images/fm-cash-carry-aisle.jpg",
        imageAlt: sector.title,
      })),
    },
  },
  {
    id: "home.ledger",
    pageSlug: "/",
    title: "Ordering Formats & Midlands Reach",
    description: "Accordion of order scales alongside West Midlands hub table.",
    sortOrder: 4,
    visible: true,
    data: {
      eyebrow: "How Wholesale Orders Work",
      headline: "Flexible Ordering Formats From Single Cases to Full Pallets.",
      description:
        "Every hospitality kitchen and retail shop operates differently. Open each tier below to see how we structure wholesale pricing.",
      formats: orderFormats.map((f) => ({ ...f })),
      hubTitle: "West Midlands Base & UK Supply Reach",
      zones: [
        {
          zone: "Willenhall & Walsall",
          coverage: "Core Black Country Base",
          orderType: "Mixed Cases & Pallets",
        },
        {
          zone: "Wolverhampton & Dudley",
          coverage: "West Midlands Trade",
          orderType: "Case Lots & Catering",
        },
        {
          zone: "Birmingham & Solihull",
          coverage: "Hospitality & Retail",
          orderType: "Full Cases & Bulk",
        },
        {
          zone: "UK Mainland Buyers",
          coverage: "National B2B Trade",
          orderType: "Pallet & Trade Quotes",
        },
      ],
    },
  },
  {
    id: "home.enquiry",
    pageSlug: "/",
    title: "Inline Trade Enquiry Form Section",
    description: "Quick enquiry prefill form with credibility checklist on homepage.",
    sortOrder: 5,
    visible: true,
    data: {
      headline: "Start a B2B Wholesale Trade Enquiry Today.",
      description:
        "Tell us which departments your store or kitchen needs. Our Willenhall team prepares tailored case and pallet pricing without inflated retail markups.",
      aboutLinkLabel: "View Corporate Credentials & Quality Standards",
      formTitle: "Quick Trade Price List Request",
      formDescription:
        "Enter your details to continue straight to the full trade enquiry brief.",
      submitLabel: "Continue to Full Trade Brief",
      advantages: freshmartAdvantages.slice(0, 4).map((a) => ({ ...a })),
    },
  },
  {
    id: "products.header",
    pageSlug: "/products",
    title: "Products Page Header",
    description: "Top editorial header banner & quick category links on /products.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Products",
      eyebrow: "B2B Wholesale Product Directory",
      metaTag: `SIC ${siteConfig.sicCode} · ${siteConfig.address.postcode}`,
      title: "Search Case Quantities, Pack Formats & Wholesale Stock Lines.",
      description:
        "Filter across ambient groceries, carbonated drinks, impulse snacks, and verified trade lines. Queue your required case counts straight into a structured enquiry brief.",
      image: "/images/fm-beverages.jpg",
      imageAlt:
        "Commercial retail shelving stocked with wholesale beverage bottles and multipacks",
      imageCaption: "Wholesale SKU Directory · Willenhall Hub",
      jumpLinks: [
        { label: "Groceries & Catering", href: "/products?category=groceries" },
        { label: "Soft Drinks", href: "/products?category=beverages" },
        { label: "Snacks & Confectionery", href: "/products?category=snacks" },
        { label: "Licensed Trade (18+)", href: "/products?category=licensed" },
      ],
    },
  },
  {
    id: "products.directory",
    pageSlug: "/products",
    title: "Products Catalogue & Facet Directory",
    description: "Interactive product grid/table, left facet sidebar, pagination & basket.",
    sortOrder: 1,
    visible: true,
    data: {
      searchPlaceholder: "Search SKU, product name, pack or keyword...",
      basketTitle: "Trade Order List",
      basketEmptyText:
        "Add wholesale lines from the directory to pre-fill your structured trade quotation.",
      submitBasketLabel: "Continue With Selected Stock",
    },
  },
  {
    id: "products.cta",
    pageSlug: "/products",
    title: "Products Bottom CTA Banner",
    description: "Call-to-action card below products directory.",
    sortOrder: 2,
    visible: true,
    data: {
      badge: "Custom SKU Sourcing",
      title: "Looking for Specific Brands or Multi-Pallet Case Rates?",
      description:
        "Send your target product list and estimated case quantities to receive a tailored B2B wholesale quotation.",
    },
  },
  {
    id: "sectors.header",
    pageSlug: "/sectors",
    title: "Who We Supply Header",
    description: "Editorial header banner on /sectors.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Who We Supply",
      eyebrow: "Commercial B2B Buyers",
      metaTag: `Co. No. ${siteConfig.companyNumber} · B2B Only`,
      title: "Wholesale Supply Tailored to Every Trade Counter & Kitchen.",
      description:
        "Explore how we structure product baskets, case packs, and pallet supply for restaurants, independent grocers, licensed convenience stores, and caterers.",
      image: "/images/fm-beverages.jpg",
      imageAlt:
        "Commercial retail shelving stacked with carbonated drink bottles and 12-pack cases",
      imageCaption: "Commercial Trade Distribution · SIC 46390",
    },
  },
  {
    id: "sectors.matrix",
    pageSlug: "/sectors",
    title: "Interactive Buyer Sector Dossier",
    description: "Sector switcher with photo dossier and 4-step trade onboarding.",
    sortOrder: 1,
    visible: true,
    data: {
      onboardingTitle: "4-Step Trade Onboarding",
      steps: supplySteps.map((s) => ({ ...s })),
      sectors: buyerSectors.map((sector, idx) => ({
        ...sector,
        image: sectorPhotos[idx] ?? "/images/fm-cash-carry-aisle.jpg",
      })),
    },
  },
  {
    id: "sectors.regional",
    pageSlug: "/sectors",
    title: "Regional Supply Coverage Cards",
    description: "Willenhall hub summary card paired with Midlands & UK reach cards.",
    sortOrder: 2,
    visible: true,
    data: {
      hubTitle: "West Midlands Wholesale Reach.",
      hubDescription: `Registered at ${siteConfig.address.full}, ${siteConfig.name} serves foodservice, grocery, and licensed convenience operators across the Midlands and UK.`,
      zones: [
        {
          zone: "Willenhall & Walsall",
          focus: "Home Wholesale Base",
          detail: "Direct local access from Clothier Street (WV13 1BE).",
        },
        {
          zone: "Wolverhampton & Black Country",
          focus: "Retail & Takeaways",
          detail:
            "Regular trade supply to kitchens, grocers, and convenience shops.",
        },
        {
          zone: "Birmingham & Solihull",
          focus: "Hospitality & Bulk",
          detail:
            "Case and pallet quantities supporting high-turnover venues.",
        },
        {
          zone: "UK Mainland Trade",
          focus: "Commercial Accounts",
          detail:
            "Structured wholesale enquiries quoted by route and pallet count.",
        },
      ],
    },
  },
  {
    id: "sectors.cta",
    pageSlug: "/sectors",
    title: "Sectors Bottom CTA Banner",
    description: "Call-to-action banner at bottom of /sectors.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "Open a Trade Enquiry",
      title: "Ready to Consolidate Your Wholesale Stocking?",
      description:
        "Tell us about your store or hospitality venue to start a tailored B2B trade enquiry with our Willenhall office.",
    },
  },
  {
    id: "about.header",
    pageSlug: "/about",
    title: "About & Quality Header",
    description: "Editorial header banner on /about.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "About & Quality",
      eyebrow: "Corporate Charter & Standards",
      metaTag: `Co. No. ${siteConfig.companyNumber} · SIC ${siteConfig.sicCode}`,
      title: "UK Wholesale Accountability Backed by Clear Trade Standards.",
      description: `${siteConfig.name} operates from Willenhall in the West Midlands, supplying packaged groceries, beverages, snacks, and regulated convenience lines exclusively to B2B buyers.`,
      image: "/images/fm-catering-pallets.jpg",
      imageAlt:
        "Shrink-wrapped wholesale pallet racks and boxed commercial groceries",
      imageCaption: "Willenhall Wholesale Operations · WV13 1BE",
    },
  },
  {
    id: "about.ledger",
    pageSlug: "/about",
    title: "Corporate Charter & Quality Commitments",
    description: "Verified Companies House charter table and 3 quality standards.",
    sortOrder: 1,
    visible: true,
    data: {
      charterTitle: "Official UK Corporate Charter",
      charterBadge: "England & Wales Registered",
      charterSubtitle: `Verified Companies House details for ${siteConfig.name}.`,
      standardsEyebrow: "How We Operate With Trade Buyers",
      standardsTitle: "Three Standards Behind Every Wholesale Order.",
      commitments: tradeCommitments.map((c) => ({ ...c })),
    },
  },
  {
    id: "about.faqs",
    pageSlug: "/about",
    title: "Trade Buyer FAQ Grid",
    description: "Filterable Ordering & Compliance FAQ cards.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Trade Buyer Questions",
      title: "Answers on Ordering, Packaging & B2B Compliance.",
      faqs: tradeFaqs.map((f) => ({ ...f })),
    },
  },
  {
    id: "about.cta",
    pageSlug: "/about",
    title: "About Bottom CTA Banner",
    description: "Call-to-action banner at bottom of /about.",
    sortOrder: 3,
    visible: true,
    data: {
      badge: "Partner With Freshmart",
      title: "Ready to Discuss Wholesale Supply for Your Business?",
      description:
        "Submit your trade requirements online and receive a tailored wholesale quotation matched to your store or kitchen.",
    },
  },
  {
    id: "enquiry.header",
    pageSlug: "/trade-enquiry",
    title: "Trade Enquiry Page Header",
    description: "Editorial header banner on /trade-enquiry.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Trade Enquiry",
      eyebrow: "B2B Account & Price List",
      metaTag: `${siteConfig.address.city} · ${siteConfig.address.postcode}`,
      title: "Build Your Wholesale Stock Enquiry.",
      description:
        "Select your wholesale departments, preferred ordering format, and business details to prepare a tailored B2B trade brief.",
      image: "/images/fm-licensed-trade.jpg",
      imageAlt:
        "Commercial rows of bottled licensed spirits and beverages on wholesale shelving",
      imageCaption: `B2B Wholesale Desk · Co. No. ${siteConfig.companyNumber}`,
    },
  },
  {
    id: "enquiry.workspace",
    pageSlug: "/trade-enquiry",
    title: "Trade Enquiry Interactive Workspace",
    description: "Registered corporate trade desk info and structured stock brief builder.",
    sortOrder: 1,
    visible: true,
    data: {
      deskTitle: "Willenhall Wholesale Desk",
      deskNote:
        "All wholesale price lists and stock allocations are prepared exclusively for UK commercial businesses.",
      formTitle: "Prepare Wholesale Trade Brief",
      formDescription:
        "Complete the fields below to assemble your official B2B wholesale enquiry summary.",
      submitLabel: "Generate Trade Enquiry Summary",
    },
  },
]

export const defaultCmsProducts: CmsProductRecord[] = wholesaleProducts.map(
  (item, idx) => ({
    ...item,
    visible: true,
    sortOrder: idx,
  })
)

export function cloneDefault<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
