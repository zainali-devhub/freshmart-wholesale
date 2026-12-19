import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { ProductsCatalogue } from "@/components/sections/products/products-catalogue"
import { EditorialPageHeader } from "@/components/sections/shared/editorial-page-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function ProductsCatalogueSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        <Skeleton className="h-40 w-full rounded-3xl" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-96 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function ProductsPage() {
  const { settings, pages, sections, products } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  if (page && !page.visible) notFound()

  const hdr = sections["products.header"]
  const dir = sections["products.directory"]
  const cta = sections["products.cta"]
  const visibleProducts = products.filter((p) => p.visible !== false)

  return (
    <main>
      {hdr?.visible !== false && (
        <EditorialPageHeader
          breadcrumbLabel={String(hdr?.data?.breadcrumbLabel || "Products")}
          eyebrow={String(
            hdr?.data?.eyebrow || "B2B Wholesale Product Directory"
          )}
          metaTag={String(
            hdr?.data?.metaTag ||
              `SIC ${settings.sicCode} · ${settings.address.postcode}`
          )}
          title={String(
            hdr?.data?.title ||
              "Search Case Quantities, Pack Formats & Wholesale Stock Lines."
          )}
          description={String(
            hdr?.data?.description ||
              "Filter across ambient groceries, carbonated drinks, impulse snacks, and verified trade lines."
          )}
          image={String(hdr?.data?.image || "/images/fm-beverages.jpg")}
          imageAlt={String(
            hdr?.data?.imageAlt ||
              "Commercial retail shelving stocked with wholesale beverage bottles and multipacks"
          )}
          imageCaption={String(
            hdr?.data?.imageCaption || "Wholesale SKU Directory · Willenhall Hub"
          )}
          jumpLinks={
            Array.isArray(hdr?.data?.jumpLinks)
              ? (hdr.data.jumpLinks as { label: string; href: string }[])
              : undefined
          }
        />
      )}

      {dir?.visible !== false && (
        <Suspense fallback={<ProductsCatalogueSkeleton />}>
          <ProductsCatalogue products={visibleProducts} data={dir?.data} />
        </Suspense>
      )}

      {cta?.visible !== false && (
        <TradeCtaBanner
          badge={String(cta?.data?.badge || "Custom SKU Sourcing")}
          title={String(
            cta?.data?.title ||
              "Looking for Specific Brands or Multi-Pallet Case Rates?"
          )}
          description={String(
            cta?.data?.description ||
              "Send your target product list and estimated case quantities to receive a tailored B2B wholesale quotation."
          )}
          settings={settings}
        />
      )}
    </main>
  )
}
