import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { RegionalSupplyCards } from "@/components/sections/sectors/regional-supply-cards"
import { SectorMatrix } from "@/components/sections/sectors/sector-matrix"
import { EditorialPageHeader } from "@/components/sections/shared/editorial-page-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/sectors")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function SectorsPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/sectors")
  if (page && !page.visible) notFound()

  const hdr = sections["sectors.header"]
  const matrix = sections["sectors.matrix"]
  const regional = sections["sectors.regional"]
  const cta = sections["sectors.cta"]

  return (
    <main>
      {hdr?.visible !== false && (
        <EditorialPageHeader
          breadcrumbLabel={String(hdr?.data?.breadcrumbLabel || "Who We Supply")}
          eyebrow={String(hdr?.data?.eyebrow || "Commercial B2B Buyers")}
          metaTag={String(
            hdr?.data?.metaTag || `Co. No. ${settings.companyNumber} · B2B Only`
          )}
          title={String(
            hdr?.data?.title ||
              "Wholesale Supply Tailored to Every Trade Counter & Kitchen."
          )}
          description={String(
            hdr?.data?.description ||
              "Explore how we structure product baskets, case packs, and pallet supply for restaurants, independent grocers, licensed convenience stores, and caterers."
          )}
          image={String(hdr?.data?.image || "/images/fm-beverages.jpg")}
          imageAlt={String(
            hdr?.data?.imageAlt ||
              "Commercial retail shelving stacked with carbonated drink bottles and 12-pack cases"
          )}
          imageCaption={String(
            hdr?.data?.imageCaption ||
              `Commercial Trade Distribution · SIC ${settings.sicCode}`
          )}
        />
      )}

      {matrix?.visible !== false && <SectorMatrix data={matrix?.data} />}

      {regional?.visible !== false && (
        <RegionalSupplyCards data={regional?.data} settings={settings} />
      )}

      {cta?.visible !== false && (
        <TradeCtaBanner
          badge={String(cta?.data?.badge || "Open a Trade Enquiry")}
          title={String(
            cta?.data?.title || "Ready to Consolidate Your Wholesale Stocking?"
          )}
          description={String(
            cta?.data?.description ||
              "Tell us about your store or hospitality venue to start a tailored B2B trade enquiry with our Willenhall office."
          )}
          settings={settings}
        />
      )}
    </main>
  )
}
