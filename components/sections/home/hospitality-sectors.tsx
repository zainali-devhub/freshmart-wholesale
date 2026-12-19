import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { buyerSectors, type BuyerSector } from "@/data/freshmart-data"

interface SectorWithImage extends BuyerSector {
  image?: string
  imageAlt?: string
}

interface HospitalitySectorsProps {
  data?: Record<string, unknown>
}

const defaultPhotos = [
  "/images/fm-catering-pallets.jpg",
  "/images/fm-cash-carry-aisle.jpg",
  "/images/fm-licensed-trade.jpg",
  "/images/fm-beverages.jpg",
]

export function HospitalitySectors({ data }: HospitalitySectorsProps) {
  const eyebrow = String(data?.eyebrow || "Who We Supply")
  const headline = String(
    data?.headline ||
      "Built Around Real Hospitality, Grocery & Trade Kitchens."
  )
  const description = String(
    data?.description ||
      "From independent restaurants and cafés to local grocers and commercial resellers, our wholesale supply adapts to how your team stocks and turns inventory."
  )
  const ctaLabel = String(data?.ctaLabel || "All Trade Sectors")
  const ctaHref = String(data?.ctaHref || "/sectors")
  const items: SectorWithImage[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as SectorWithImage[])
      : buyerSectors

  return (
    <section className="section-pad border-y bg-sage-surface/70">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-terracotta">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>
          {ctaLabel && (
            <Button
              variant="outline"
              size="lg"
              className="rounded-full"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {items.map((sector, idx) => {
            const imgSrc =
              sector.image ||
              defaultPhotos[idx % defaultPhotos.length] ||
              "/images/fm-cash-carry-aisle.jpg"

            return (
              <article
                key={sector.id || idx}
                className="grid overflow-hidden rounded-3xl border bg-card shadow-xs sm:grid-cols-12"
              >
                <div className="relative aspect-16/10 bg-muted sm:col-span-5 sm:aspect-auto">
                  {imgSrc && (
                    <Image
                      src={imgSrc}
                      alt={sector.imageAlt || sector.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-forest-deep/90 text-white backdrop-blur-xs">
                      {sector.label}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 p-6 sm:col-span-7">
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-terracotta uppercase">
                      {sector.eyebrow}
                    </span>
                    <h3 className="font-heading text-xl font-semibold leading-snug text-foreground">
                      {sector.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {sector.summary}
                    </p>
                    <ul className="flex flex-col gap-1.5 pt-1 text-xs text-foreground/85">
                      {(sector.keyLines ?? []).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="px-0 hover:bg-transparent hover:text-primary"
                      render={<Link href={`/trade-enquiry?sector=${sector.id}`} />}
                      nativeButton={false}
                    >
                      Enquire as {sector.label}
                      <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
