import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CompanyLedger } from "@/components/sections/about/company-ledger"
import { TradeFaqGrid } from "@/components/sections/about/trade-faq-grid"
import { EditorialPageHeader } from "@/components/sections/shared/editorial-page-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/about")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function AboutPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/about")
  if (page && !page.visible) notFound()

  const hdr = sections["about.header"]
  const ledger = sections["about.ledger"]
  const faqs = sections["about.faqs"]
  const cta = sections["about.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <EditorialPageHeader
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "About & Quality"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow || "Corporate Charter & Standards"
          )}
          metaTag={String(
            hdr?.data?.metaTag ||
              `Co. No. ${settings.companyNumber} · SIC ${settings.sicCode}`
          )}
          title={String(
            hdr?.data?.title ||
              "UK Wholesale Accountability Backed by Clear Trade Standards."
          )}
          description={String(
            hdr?.data?.description ||
              `${settings.name} operates from Willenhall in the West Midlands, supplying packaged groceries, beverages, snacks, and regulated convenience lines exclusively to B2B buyers.`
          )}
          image={String(hdr?.data?.image || "/images/fm-catering-pallets.jpg")}
          imageAlt={String(
            hdr?.data?.imageAlt ||
              "Shrink-wrapped wholesale pallet racks and boxed commercial groceries"
          )}
          imageCaption={String(
            hdr?.data?.imageCaption ||
              `Willenhall Wholesale Operations · ${settings.address.postcode}`
          )}
        />
      )}

      {ledger?.visible !== false && (
        <CompanyLedger data={ledger?.data} settings={settings} />
      )}

      {faqs?.visible !== false && <TradeFaqGrid data={faqs?.data} />}

      {cta?.visible !== false && (
        <TradeCtaBanner
          badge={String(cta?.data?.badge || "Partner With Freshmart")}
          title={String(
            cta?.data?.title ||
              "Ready to Discuss Wholesale Supply for Your Business?"
          )}
          description={String(
            cta?.data?.description ||
              "Submit your trade requirements online and receive a tailored wholesale quotation matched to your store or kitchen."
          )}
          settings={settings}
        />
      )}
    </main>
  )
}
