"use client"

import { Building2Icon, MapPinIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { orderFormats, type OrderFormat } from "@/data/freshmart-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface ZoneRow {
  zone: string
  coverage: string
  orderType: string
}

interface SupplyLedgerProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

const defaultMidlandsTradeZones: ZoneRow[] = [
  {
    zone: "Willenhall & Walsall",
    coverage: "Core Black Country Base",
    orderType: "Mixed Cases & Pallets",
  },
  {
    zone: "Wolverhampton & Dudley",
    coverage: "West Midlands Trade",
    orderType: "Case Lots & Catering",
  },
  {
    zone: "Birmingham & Solihull",
    coverage: "Hospitality & Retail",
    orderType: "Full Cases & Bulk",
  },
  {
    zone: "UK Mainland Buyers",
    coverage: "National B2B Trade",
    orderType: "Pallet & Trade Quotes",
  },
]

export function SupplyLedger({ data, settings }: SupplyLedgerProps) {
  const eyebrow = String(data?.eyebrow || "How Wholesale Orders Work")
  const headline = String(
    data?.headline ||
      "Flexible Ordering Formats From Single Cases to Full Pallets."
  )
  const description = String(
    data?.description ||
      "Every hospitality kitchen and retail shop operates differently. Open each tier below to see how we structure wholesale pricing."
  )
  const formats: OrderFormat[] =
    Array.isArray(data?.formats) && data.formats.length > 0
      ? (data.formats as OrderFormat[])
      : orderFormats
  const hubTitle = String(
    data?.hubTitle || "West Midlands Base & UK Supply Reach"
  )
  const zones: ZoneRow[] =
    Array.isArray(data?.zones) && data.zones.length > 0
      ? (data.zones as ZoneRow[])
      : defaultMidlandsTradeZones

  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const fullAddress = settings?.address.full ?? siteConfig.address.full
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const sicDescription = settings?.sicDescription ?? siteConfig.sicDescription

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-2.5">
            <p className="type-eyebrow text-terracotta">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <Card>
            <CardContent>
              <Accordion defaultValue={formats[0]?.id ? [formats[0].id] : []}>
                {formats.map((format) => (
                  <AccordionItem key={format.id} value={format.id}>
                    <AccordionTrigger className="py-4 text-base font-semibold hover:no-underline hover:text-primary">
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span>{format.title}</span>
                        <Badge
                          variant="secondary"
                          className="font-mono text-[11px]"
                        >
                          {format.badge}
                        </Badge>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      <p>{format.description}</p>
                      <p className="mt-2 font-medium text-foreground">
                        Ideal for: {format.idealFor}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <Card className="border-primary/20">
            <CardHeader className="border-b pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="harvest" className="font-semibold">
                  <MapPinIcon />
                  Willenhall Hub · {postcode}
                </Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Building2Icon className="size-3.5 text-primary" />
                  Co. {companyNumber}
                </span>
              </div>
              <CardTitle className="pt-2 text-xl md:text-2xl">
                {hubTitle}
              </CardTitle>
              <CardDescription>
                Registered at {fullAddress} under SIC {sicCode} (
                {sicDescription}).
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Trade Area</TableHead>
                    <TableHead>Buyer Focus</TableHead>
                    <TableHead className="text-right">Supply Format</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {zones.map((row) => (
                    <TableRow key={row.zone}>
                      <TableCell className="font-semibold text-foreground">
                        {row.zone}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.coverage}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="font-mono text-xs">
                          {row.orderType}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
