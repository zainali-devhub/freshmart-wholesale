import {
  Building2Icon,
  FileTextIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { tradeCommitments, type TradeCommitment } from "@/data/about-enquiry-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface CompanyLedgerProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function CompanyLedger({ data, settings }: CompanyLedgerProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const sicDescription = settings?.sicDescription ?? siteConfig.sicDescription
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  const charterTitle = String(
    data?.charterTitle || "Official UK Corporate Charter"
  )
  const charterBadge = String(
    data?.charterBadge || "England & Wales Registered"
  )
  const charterSubtitle = String(
    data?.charterSubtitle || `Verified Companies House details for ${companyName}.`
  )
  const standardsEyebrow = String(
    data?.standardsEyebrow || "How We Operate With Trade Buyers"
  )
  const standardsTitle = String(
    data?.standardsTitle || "Three Standards Behind Every Wholesale Order."
  )
  const commitments: TradeCommitment[] =
    Array.isArray(data?.commitments) && data.commitments.length > 0
      ? (data.commitments as TradeCommitment[])
      : tradeCommitments

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-12">
        <Card className="gap-0 overflow-hidden border-primary/20 py-0 shadow-sm">
          <CardHeader className="rounded-none border-b bg-forest-deep py-6 text-forest-deep-foreground">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheckIcon className="size-5 text-harvest" />
                <CardTitle className="text-xl text-white md:text-2xl">
                  {charterTitle}
                </CardTitle>
              </div>
              <Badge variant="harvest" className="font-mono font-semibold">
                {charterBadge}
              </Badge>
            </div>
            <CardDescription className="text-forest-deep-foreground/80">
              {charterSubtitle}
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                Registered Name
              </span>
              <span className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Building2Icon className="size-4 shrink-0 text-primary" />
                {companyName}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                Company Number
              </span>
              <span className="font-mono text-xl font-bold text-primary">
                {companyNumber}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                SIC Classification
              </span>
              <span className="flex items-start gap-2 text-sm font-medium text-foreground">
                <FileTextIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
                <span>
                  {sicCode} — {sicDescription}
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-muted-foreground uppercase">
                Registered Office
              </span>
              <span className="flex items-start gap-2 text-sm text-foreground">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{fullAddress}</span>
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <div className="flex max-w-3xl flex-col gap-2.5">
            <p className="type-eyebrow text-terracotta">{standardsEyebrow}</p>
            <h2 className="type-h2 text-foreground">{standardsTitle}</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {commitments.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between gap-6 rounded-3xl border bg-card p-7"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-terracotta">
                      {item.number}
                    </span>
                    <Badge variant="secondary">{item.subtitle}</Badge>
                  </div>
                  <h3 className="type-h3 text-foreground">{item.title}</h3>
                  <p className="type-body text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="h-1 w-14 rounded-full bg-harvest"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
