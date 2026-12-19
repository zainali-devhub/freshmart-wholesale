"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, ChevronRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  wholesaleDepartments,
  type WholesaleDepartment,
} from "@/data/freshmart-data"
import { cn } from "@/lib/utils"

interface CatalogueExplorerProps {
  data?: Record<string, unknown>
}

export function CatalogueExplorer({ data }: CatalogueExplorerProps) {
  const eyebrow = String(data?.eyebrow || "Interactive Range Explorer")
  const headline = String(
    data?.headline || "Inspect Our Core Wholesale Food & Beverage Lines."
  )
  const ctaLabel = String(data?.ctaLabel || "Full Products Directory")
  const ctaHref = String(data?.ctaHref || "/products")
  const departments =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as WholesaleDepartment[])
      : wholesaleDepartments

  const [selectedId, setSelectedId] = React.useState(departments[0]?.id ?? "")
  const activeDept =
    departments.find((d) => d.id === selectedId) ?? departments[0]

  if (!activeDept) return null

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="type-eyebrow text-terracotta">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{headline}</h2>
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

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            {departments.map((dept) => {
              const isSelected = dept.id === activeDept.id
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedId(dept.id)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-card-foreground hover:border-primary/40 hover:bg-sage-surface/50"
                  )}
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold uppercase",
                        isSelected ? "text-harvest" : "text-terracotta"
                      )}
                    >
                      {dept.eyebrow}
                    </span>
                    <span className="font-heading text-lg font-semibold leading-snug">
                      {dept.title}
                    </span>
                    <span
                      className={cn(
                        "text-xs",
                        isSelected
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      )}
                    >
                      {dept.packFormat}
                    </span>
                  </div>
                  <ChevronRightIcon
                    className={cn(
                      "size-5 shrink-0 transition-transform",
                      isSelected
                        ? "translate-x-0.5 text-harvest"
                        : "text-muted-foreground group-hover:translate-x-0.5"
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div className="grid overflow-hidden rounded-3xl border bg-card shadow-sm md:grid-cols-12 lg:col-span-8">
            <div className="relative aspect-16/10 bg-muted md:col-span-6 md:aspect-auto">
              {activeDept.image && (
                <Image
                  src={activeDept.image}
                  alt={activeDept.imageAlt || activeDept.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              )}
              <div className="absolute top-4 left-4">
                <Badge variant="harvest" className="font-semibold">
                  {activeDept.storageClass}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 md:col-span-6 md:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {activeDept.packFormat}
                  </span>
                  <Badge variant="outline">{activeDept.eyebrow}</Badge>
                </div>

                <h3 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
                  {activeDept.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {activeDept.summary}
                </p>

                <ul className="flex flex-col gap-2.5 pt-2">
                  {(activeDept.highlights ?? []).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t pt-5">
                <Button
                  variant="harvest"
                  size="default"
                  className="rounded-full font-semibold"
                  render={
                    <Link href={`/trade-enquiry?category=${activeDept.id}`} />
                  }
                  nativeButton={false}
                >
                  Request Price List
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <Button
                  variant="ghost"
                  size="default"
                  className="rounded-full"
                  render={<Link href="/products" />}
                  nativeButton={false}
                >
                  Inspect Full Spec
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
