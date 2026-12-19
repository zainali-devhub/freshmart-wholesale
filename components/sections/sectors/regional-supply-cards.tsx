import { Building2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface RegionalZoneCard {
  zone: string
  focus: string
  detail: string
}

interface RegionalSupplyCardsProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

const defaultRegionalCards: RegionalZoneCard[] = [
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
    detail: "Case and pallet quantities supporting high-turnover venues.",
  },
  {
    zone: "UK Mainland Trade",
    focus: "Commercial Accounts",
    detail:
      "Structured wholesale enquiries quoted by route and pallet count.",
  },
]

export function RegionalSupplyCards({
  data,
  settings,
}: RegionalSupplyCardsProps) {
  const city = settings?.address.city ?? siteConfig.address.city
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const fullAddress = settings?.address.full ?? siteConfig.address.full
  const name = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode

  const hubTitle = String(data?.hubTitle || "West Midlands Wholesale Reach.")
  const hubDescription = String(
    data?.hubDescription ||
      `Registered at ${fullAddress}, ${name} serves foodservice, grocery, and licensed convenience operators across the Midlands and UK.`
  )
  const zones: RegionalZoneCard[] =
    Array.isArray(data?.zones) && data.zones.length > 0
      ? (data.zones as RegionalZoneCard[])
      : defaultRegionalCards

  return (
    <section className="section-pad border-t bg-sage-surface/55">
      <div className="site-container grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-forest-deep p-8 text-forest-deep-foreground lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Badge variant="harvest" className="w-fit font-semibold">
              <MapPinIcon />
              {city} · {postcode}
            </Badge>
            <h2 className="type-h2 text-white">{hubTitle}</h2>
            <p className="text-sm leading-relaxed text-forest-deep-foreground/80">
              {hubDescription}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-white/15 pt-4 font-mono text-xs text-forest-deep-foreground/75">
            <span className="inline-flex items-center gap-1.5">
              <Building2Icon className="size-3.5 text-harvest" />
              Co. {companyNumber}
            </span>
            <span>SIC {sicCode}</span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {zones.map((item) => (
            <div
              key={item.zone}
              className="flex flex-col gap-2 rounded-2xl border bg-card p-6"
            >
              <span className="font-mono text-xs font-semibold text-terracotta uppercase">
                {item.focus}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {item.zone}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
