import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { TradeEnquiryWorkspace } from "@/components/sections/enquiry/trade-enquiry-workspace"
import { EditorialPageHeader } from "@/components/sections/shared/editorial-page-header"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-enquiry")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

function EnquiryWorkspaceSkeleton() {
  return (
    <section className="section-pad bg-background">
      <div className="site-container grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Card>
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-7 w-3/4" />
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-8 w-3/4" />
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-12 w-56" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default async function TradeEnquiryPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-enquiry")
  if (page && !page.visible) notFound()

  const hdr = sections["enquiry.header"]
  const ws = sections["enquiry.workspace"]

  return (
    <main>
      {hdr?.visible !== false && (
        <EditorialPageHeader
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Trade Enquiry"
          )}
          eyebrow={String(hdr?.data?.eyebrow || "B2B Account & Price List")}
          metaTag={String(
            hdr?.data?.metaTag ||
              `${settings.address.city} · ${settings.address.postcode}`
          )}
          title={String(
            hdr?.data?.title || "Build Your Wholesale Stock Enquiry."
          )}
          description={String(
            hdr?.data?.description ||
              "Select your wholesale departments, preferred ordering format, and business details to prepare a tailored B2B trade brief."
          )}
          image={String(hdr?.data?.image || "/images/fm-licensed-trade.jpg")}
          imageAlt={String(
            hdr?.data?.imageAlt ||
              "Commercial rows of bottled licensed spirits and beverages on wholesale shelving"
          )}
          imageCaption={String(
            hdr?.data?.imageCaption ||
              `B2B Wholesale Desk · Co. No. ${settings.companyNumber}`
          )}
        />
      )}

      {ws?.visible !== false && (
        <Suspense fallback={<EnquiryWorkspaceSkeleton />}>
          <TradeEnquiryWorkspace data={ws?.data} settings={settings} />
        </Suspense>
      )}
    </main>
  )
}
