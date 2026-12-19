"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { tradeFaqs, type TradeFaqItem } from "@/data/about-enquiry-data"

type FaqFilter = "all" | TradeFaqItem["category"]

interface TradeFaqGridProps {
  data?: Record<string, unknown>
}

export function TradeFaqGrid({ data }: TradeFaqGridProps) {
  const [filter, setFilter] = React.useState<FaqFilter>("all")

  const eyebrow = String(data?.eyebrow || "Trade Buyer Questions")
  const title = String(
    data?.title || "Answers on Ordering, Packaging & B2B Compliance."
  )
  const faqList: TradeFaqItem[] =
    Array.isArray(data?.faqs) && data.faqs.length > 0
      ? (data.faqs as TradeFaqItem[])
      : tradeFaqs

  const visibleFaqs =
    filter === "all"
      ? faqList
      : faqList.filter((item) => item.category === filter)

  return (
    <section className="section-pad border-t bg-sage-surface/65">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-2.5">
            <p className="type-eyebrow text-terracotta">{eyebrow}</p>
            <h2 className="type-h2 text-foreground">{title}</h2>
          </div>

          <ToggleGroup
            variant="outline"
            value={[filter]}
            onValueChange={(vals) => {
              if (vals[0]) setFilter(vals[0] as FaqFilter)
            }}
            className="flex-wrap rounded-xl bg-card p-1"
          >
            <ToggleGroupItem value="all" className="h-9 px-4">
              All Questions
            </ToggleGroupItem>
            <ToggleGroupItem value="ordering" className="h-9 px-4">
              Ordering & Volume
            </ToggleGroupItem>
            <ToggleGroupItem value="compliance" className="h-9 px-4">
              B2B & 18+ Compliance
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleFaqs.map((faq) => (
            <Card key={faq.id}>
              <CardHeader className="pb-2">
                <Badge
                  variant={
                    faq.category === "compliance" ? "harvest" : "secondary"
                  }
                  className="mb-2 w-fit font-mono text-[11px] uppercase"
                >
                  {faq.category}
                </Badge>
                <CardTitle className="text-lg leading-snug">
                  {faq.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
