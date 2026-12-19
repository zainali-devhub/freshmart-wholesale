import type { Metadata } from "next"

import { CatalogueExplorer } from "@/components/sections/home/catalogue-explorer"
import { EditorialIntroBand } from "@/components/sections/home/editorial-intro-band"
import { HeroCollage } from "@/components/sections/home/hero-collage"
import { HospitalitySectors } from "@/components/sections/home/hospitality-sectors"
import { InlineTradeEnquiry } from "@/components/sections/home/inline-trade-enquiry"
import { SupplyLedger } from "@/components/sections/home/supply-ledger"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/")
  if (!page) return {}
  return {
    title: page.metaTitle,
    description: page.metaDescription,
  }
}

export default async function HomePage() {
  const { settings, sections } = await getCmsSnapshot()

  return (
    <main>
      {sections["home.hero"]?.visible !== false && (
        <HeroCollage data={sections["home.hero"]?.data} settings={settings} />
      )}
      {sections["home.intro"]?.visible !== false && (
        <EditorialIntroBand
          data={sections["home.intro"]?.data}
          settings={settings}
        />
      )}
      {sections["home.explorer"]?.visible !== false && (
        <CatalogueExplorer data={sections["home.explorer"]?.data} />
      )}
      {sections["home.sectors"]?.visible !== false && (
        <HospitalitySectors data={sections["home.sectors"]?.data} />
      )}
      {sections["home.ledger"]?.visible !== false && (
        <SupplyLedger data={sections["home.ledger"]?.data} settings={settings} />
      )}
      {sections["home.enquiry"]?.visible !== false && (
        <InlineTradeEnquiry
          data={sections["home.enquiry"]?.data}
          settings={settings}
        />
      )}
    </main>
  )
}
