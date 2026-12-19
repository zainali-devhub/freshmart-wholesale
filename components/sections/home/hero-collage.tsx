import Image from "next/image"
import Link from "next/link"
import {
  ArrowRightIcon,
  LayersIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface HeroCollageProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function HeroCollage({ data, settings }: HeroCollageProps) {
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const name = settings?.name ?? siteConfig.name

  const badgeRegion = String(data?.badgeRegion || `Willenhall · ${postcode}`)
  const badgeSic = String(
    data?.badgeSic || `SIC ${sicCode} · Food, Beverages & Trade`
  )
  const headline = String(
    data?.headline || "Wholesale Food, Drinks & Retail Supply"
  )
  const headlineHighlight = String(data?.headlineHighlight || "for UK Trade.")
  const description = String(
    data?.description ||
      `${name} supplies UK convenience stores, independent grocers, takeaways, and commercial buyers with bulk groceries, beverages, snacks, and licensed trade stock from Willenhall.`
  )
  const primaryCtaLabel = String(
    data?.primaryCtaLabel || "Browse Wholesale Products"
  )
  const primaryCtaHref = String(data?.primaryCtaHref || "/products")
  const secondaryCtaLabel = String(
    data?.secondaryCtaLabel || "Request Trade Price List"
  )
  const secondaryCtaHref = String(data?.secondaryCtaHref || "/trade-enquiry")
  const metaLeft = String(data?.metaLeft || "Cases, Cartons & Full Pallets")
  const metaRight = String(
    data?.metaRight || `B2B Only · Co. No. ${companyNumber}`
  )
  const primaryImage = String(
    data?.primaryImage || "/images/fm-cash-carry-aisle.jpg"
  )
  const primaryImageAlt = String(
    data?.primaryImageAlt ||
      "Bright commercial wholesale cash-and-carry aisle stocked with packaged grocery cartons"
  )
  const primaryEyebrow = String(data?.primaryEyebrow || "Cash & Carry Supply")
  const primaryCaption = String(
    data?.primaryCaption || "Bulk Groceries, Drinks & Trade Stock"
  )
  const secondaryImage = String(
    data?.secondaryImage || "/images/fm-catering-pallets.jpg"
  )
  const secondaryImageAlt = String(
    data?.secondaryImageAlt ||
      "High-bay distribution racking loaded with wrapped wholesale food and beverage pallets"
  )
  const highlightTag = String(data?.highlightTag || `SIC ${sicCode}`)
  const highlightTitle = String(
    data?.highlightTitle || "Food, Beverage & Licensed Trade"
  )
  const highlightBody = String(
    data?.highlightBody ||
      "Mixed cartons to full pallets supplied strictly to verified UK commercial buyers."
  )

  return (
    <section className="border-b bg-background">
      <div className="site-container py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="harvest" className="font-semibold">
                <MapPinIcon />
                {badgeRegion}
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                {badgeSic}
              </Badge>
            </div>

            <h1 className="type-display text-balance text-foreground">
              {headline}{" "}
              {headlineHighlight && (
                <span className="whitespace-nowrap">{headlineHighlight}</span>
              )}
            </h1>

            <p className="type-lead max-w-2xl text-muted-foreground">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              {primaryCtaLabel && (
                <Button
                  variant="default"
                  size="xl"
                  className="rounded-full"
                  render={<Link href={primaryCtaHref} />}
                  nativeButton={false}
                >
                  {primaryCtaLabel}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              )}
              {secondaryCtaLabel && (
                <Button
                  variant="outline"
                  size="xl"
                  className="rounded-full"
                  render={<Link href={secondaryCtaHref} />}
                  nativeButton={false}
                >
                  {secondaryCtaLabel}
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <LayersIcon className="size-4 text-primary" />
                {metaLeft}
              </span>
              <span className="inline-flex items-center gap-2 font-mono">
                <ShieldCheckIcon className="size-4 text-primary" />
                {metaRight}
              </span>
            </div>
          </div>

          {/* Right 3-Tile Bento Depot Mosaic */}
          <div className="grid gap-4 sm:grid-cols-12 sm:grid-rows-2 lg:col-span-6">
            <div className="relative aspect-16/10 overflow-hidden rounded-3xl border bg-muted shadow-md sm:col-span-7 sm:row-span-2 sm:aspect-auto sm:min-h-[25rem]">
              {primaryImage && (
                <Image
                  src={primaryImage}
                  alt={primaryImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/45 to-transparent p-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-harvest uppercase">
                  {primaryEyebrow}
                </p>
                <p className="mt-1 font-heading text-lg font-semibold text-white">
                  {primaryCaption}
                </p>
              </div>
            </div>

            <div className="relative aspect-16/10 overflow-hidden rounded-3xl border bg-muted shadow-sm sm:col-span-5 sm:aspect-auto sm:min-h-48">
              {secondaryImage && (
                <Image
                  src={secondaryImage}
                  alt={secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-3xl bg-harvest p-6 text-harvest-foreground shadow-sm sm:col-span-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
                  {highlightTag}
                </span>
                <ShieldCheckIcon className="size-5" />
              </div>
              <div>
                <p className="font-heading text-xl font-semibold leading-snug">
                  {highlightTitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-harvest-foreground/85">
                  {highlightBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
