"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  StoreIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  buyerSectors,
  supplySteps,
  type BuyerSector,
  type SupplyStep,
} from "@/data/freshmart-data"
import { cn } from "@/lib/utils"

interface SectorMatrixItem extends BuyerSector {
  image?: string
}

interface SectorMatrixProps {
  data?: Record<string, unknown>
}

const sectorImageMap: Record<string, string> = {
  hospitality: "/images/fm-catering-pallets.jpg",
  grocers: "/images/fm-cash-carry-aisle.jpg",
  "convenience-licensed": "/images/fm-licensed-trade.jpg",
  "cafes-catering": "/images/fm-beverages.jpg",
}

export function SectorMatrix({ data }: SectorMatrixProps) {
  const sectors: SectorMatrixItem[] =
    Array.isArray(data?.sectors) && data.sectors.length > 0
      ? (data.sectors as SectorMatrixItem[])
      : buyerSectors
  const steps: SupplyStep[] =
    Array.isArray(data?.steps) && data.steps.length > 0
      ? (data.steps as SupplyStep[])
      : supplySteps
  const onboardingTitle = String(
    data?.onboardingTitle || "4-Step Trade Onboarding"
  )

  const [activeId, setActiveId] = React.useState(sectors[0]?.id ?? "")
  const activeSector = sectors.find((s) => s.id === activeId) ?? sectors[0]
  if (!activeSector) return null

  const activeImage =
    activeSector.image ||
    sectorImageMap[activeSector.id] ||
    "/images/fm-cash-carry-aisle.jpg"

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-2.5">
            {sectors.map((sector) => {
              const selected = sector.id === activeSector.id
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveId(sector.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all",
                    selected
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "bg-card text-foreground hover:border-primary/40 hover:bg-sage-surface/50"
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        "font-mono text-[11px] font-semibold uppercase",
                        selected ? "text-harvest" : "text-terracotta"
                      )}
                    >
                      {sector.eyebrow}
                    </p>
                    <p className="mt-0.5 font-heading text-lg font-semibold">
                      {sector.label}
                    </p>
                  </div>
                  <ChevronRightIcon
                    className={cn(
                      "size-5 shrink-0",
                      selected ? "text-harvest" : "text-muted-foreground"
                    )}
                  />
                </button>
              )
            })}
          </div>

          <Card className="bg-sage-surface/65">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{onboardingTitle}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {steps.map((step) => (
                <div key={step.step} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-[11px] font-bold text-primary-foreground">
                    {step.step}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.meta}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
            <div className="relative aspect-16/9 w-full bg-muted">
              {activeImage && (
                <Image
                  src={activeImage}
                  alt={activeSector.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              )}
              <div className="absolute top-4 left-4">
                <Badge variant="harvest" className="font-semibold">
                  {activeSector.label}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col gap-6 p-6 md:p-8 lg:p-10">
              <div className="flex flex-col gap-2">
                <span className="type-eyebrow text-terracotta">
                  {activeSector.eyebrow}
                </span>
                <h2 className="type-h2 text-foreground">
                  {activeSector.title}
                </h2>
                <p className="type-body text-muted-foreground">
                  {activeSector.summary}
                </p>
              </div>

              <Separator />

              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-2xl bg-muted/45 p-5">
                  <h3 className="text-sm font-semibold text-foreground">
                    Core Stock Basket
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/85">
                    {(activeSector.keyLines ?? []).map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl bg-sage-surface/65 p-5">
                  <h3 className="text-sm font-semibold text-foreground">
                    Wholesale Supply Benefits
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/85">
                    {(activeSector.supplyBenefits ?? []).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <StoreIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                <Button
                  variant="default"
                  size="lg"
                  className="rounded-full"
                  render={
                    <Link href={`/trade-enquiry?sector=${activeSector.id}`} />
                  }
                  nativeButton={false}
                >
                  Start {activeSector.label} Enquiry
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full"
                  render={<Link href="/products" />}
                  nativeButton={false}
                >
                  Inspect Product Range
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
