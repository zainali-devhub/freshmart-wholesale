import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { wholesaleDepartments } from "@/data/freshmart-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface IntroRowItem {
  id: string
  title: string
  meta: string
  href: string
}

interface EditorialIntroBandProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

const defaultIntroItems: IntroRowItem[] = wholesaleDepartments.map((dept) => {
  const categoryMap: Record<string, string> = {
    "pantry-catering": "groceries",
    beverages: "beverages",
    "snacks-retail": "snacks",
    "tobacco-convenience": "licensed",
  }
  return {
    id: dept.id,
    title: dept.title,
    meta: `${dept.packFormat} · ${dept.storageClass}`,
    href: `/products?category=${categoryMap[dept.id] ?? "all"}`,
  }
})

export function EditorialIntroBand({
  data,
  settings,
}: EditorialIntroBandProps) {
  const city = settings?.address.city ?? siteConfig.address.city
  const street = settings?.address.street ?? siteConfig.address.street
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode

  const eyebrow = String(data?.eyebrow || `West Midlands Wholesale · ${city}`)
  const headline = String(
    data?.headline ||
      "One Trade Supplier Across Pantry, Beverage & Retail Aisles."
  )
  const description = String(
    data?.description ||
      `Operating from ${street} (${postcode}), we help hospitality kitchens and retail stockists consolidate their core ambient ordering under one registered UK wholesaler.`
  )
  const items = Array.isArray(data?.items)
    ? (data.items as IntroRowItem[])
    : defaultIntroItems

  return (
    <section className="bg-forest-deep text-forest-deep-foreground">
      <div className="site-container section-pad-sm grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="type-eyebrow text-harvest">{eyebrow}</p>
          <h2 className="type-h2 text-white">{headline}</h2>
          <p className="type-body text-forest-deep-foreground/75">
            {description}
          </p>
        </div>

        <div className="flex flex-col divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
          {items.map((dept, idx) => (
            <Link
              key={dept.id || idx}
              href={dept.href || "/products"}
              className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-white/5 sm:px-4"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <span className="font-mono text-sm font-semibold text-harvest">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white transition-colors group-hover:text-harvest md:text-xl">
                    {dept.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-forest-deep-foreground/70">
                    {dept.meta}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="size-5 shrink-0 text-forest-deep-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-harvest" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
