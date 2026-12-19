import Link from "next/link"
import { ArrowRightIcon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface TradeCtaBannerProps {
  badge?: string
  title: string
  description: string
  settings?: CmsSiteSettings
}

export function TradeCtaBanner({
  badge = "B2B Wholesale Supply",
  title,
  description,
  settings,
}: TradeCtaBannerProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const fullAddress = settings?.address.full ?? siteConfig.address.full

  return (
    <section className="section-pad-sm border-t bg-harvest/18">
      <div className="site-container grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3.5 lg:col-span-7">
          <Badge variant="default" className="w-fit">
            {badge}
          </Badge>
          <h2 className="type-h2 text-foreground">{title}</h2>
          <p className="type-lead max-w-2xl text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="lg:col-span-5">
          <Card className="shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-lg">{companyName}</CardTitle>
                <Badge variant="outline" className="font-mono text-[11px]">
                  Co. {companyNumber}
                </Badge>
              </div>
              <CardDescription className="flex items-start gap-2 pt-1 text-xs">
                <MapPinIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span>{fullAddress}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button
                variant="default"
                size="lg"
                className="flex-1 rounded-full"
                render={<Link href="/trade-enquiry" />}
                nativeButton={false}
              >
                Open Trade Enquiry
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full"
                render={<Link href="/about" />}
                nativeButton={false}
              >
                Credentials
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
