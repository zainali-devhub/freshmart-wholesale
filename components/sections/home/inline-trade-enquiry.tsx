"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRightIcon, CheckCircle2Icon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  freshmartAdvantages,
  quickEnquiryBusinessOptions,
} from "@/data/freshmart-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

const categoryCheckOptions = [
  { id: "pantry-catering", label: "Packaged Groceries & Catering" },
  { id: "beverages", label: "Soft Drinks & Beverages" },
  { id: "snacks-retail", label: "Snacks & Retail Counter Lines" },
  { id: "tobacco-convenience", label: "Licensed Tobacco & Trade (18+)" },
]

interface AdvantageItem {
  title: string
  description: string
}

interface InlineTradeEnquiryProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function InlineTradeEnquiry({
  data,
  settings,
}: InlineTradeEnquiryProps) {
  const router = useRouter()
  const [businessName, setBusinessName] = React.useState("")
  const [businessType, setBusinessType] = React.useState<string | null>(null)
  const [postcode, setPostcode] = React.useState("")
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([
    "pantry-catering",
  ])

  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const headline = String(
    data?.headline || "Start a B2B Wholesale Trade Enquiry Today."
  )
  const description = String(
    data?.description ||
      "Tell us which departments your store or kitchen needs. Our Willenhall team prepares tailored case and pallet pricing without inflated retail markups."
  )
  const aboutLinkLabel = String(
    data?.aboutLinkLabel || "View Corporate Credentials & Quality Standards"
  )
  const formTitle = String(data?.formTitle || "Quick Trade Price List Request")
  const formDescription = String(
    data?.formDescription ||
      "Enter your details to continue straight to the full trade enquiry brief."
  )
  const submitLabel = String(
    data?.submitLabel || "Continue to Full Trade Brief"
  )
  const advantages: AdvantageItem[] =
    Array.isArray(data?.advantages) && data.advantages.length > 0
      ? (data.advantages as AdvantageItem[])
      : freshmartAdvantages.slice(0, 4)

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  function handleContinue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (businessName.trim()) params.set("company", businessName.trim())
    if (businessType) params.set("sector", businessType)
    if (postcode.trim()) params.set("postcode", postcode.trim().toUpperCase())
    if (selectedCategories.length === 1) {
      params.set("category", selectedCategories[0])
    } else if (selectedCategories.length > 1) {
      params.set("category", "mixed-range")
    }
    const query = params.toString()
    router.push(query ? `/trade-enquiry?${query}` : "/trade-enquiry")
  }

  return (
    <section className="section-pad border-t bg-sage-surface/75">
      <div className="site-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Badge variant="outline" className="w-fit font-mono text-xs">
              <ShieldCheckIcon className="text-primary" />
              Co. No. {companyNumber} · SIC {sicCode}
            </Badge>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border bg-card/90 p-4"
              >
                <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <Button
              variant="ghost"
              size="sm"
              className="px-0 hover:bg-transparent hover:text-primary"
              render={<Link href="/about" />}
              nativeButton={false}
            >
              {aboutLinkLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <Card className="shadow-lg lg:col-span-7">
          <CardHeader className="border-b pb-6">
            <Badge variant="harvest" className="w-fit font-semibold">
              B2B Wholesale Prefill
            </Badge>
            <CardTitle className="pt-2 text-2xl">{formTitle}</CardTitle>
            <CardDescription>{formDescription}</CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleContinue} className="flex flex-col gap-6">
              <FieldGroup className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="home-business-name">
                    Business / Trading Name
                  </FieldLabel>
                  <Input
                    id="home-business-name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Midlands Food Mart Ltd"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="home-postcode">
                    Business Postcode
                  </FieldLabel>
                  <Input
                    id="home-postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="e.g. WV13 1BE"
                    className="uppercase"
                  />
                </Field>
              </FieldGroup>

              <Field>
                <FieldLabel htmlFor="home-business-type">
                  Business Sector
                </FieldLabel>
                <Select
                  items={quickEnquiryBusinessOptions}
                  value={businessType}
                  onValueChange={setBusinessType}
                >
                  <SelectTrigger id="home-business-type" className="w-full">
                    <SelectValue placeholder="Select your business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {quickEnquiryBusinessOptions.map((opt) => (
                        <SelectItem key={String(opt.value)} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-foreground">
                  Wholesale Categories Required
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {categoryCheckOptions.map((opt) => {
                    const checked = selectedCategories.includes(opt.id)
                    return (
                      <label
                        key={opt.id}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border bg-muted/30 px-3.5 py-2.5 text-sm transition-colors hover:bg-muted/60"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleCategory(opt.id)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                <p className="text-xs text-muted-foreground">
                  Trade buyers only · Quotes tailored per order volume.
                </p>
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="rounded-full"
                >
                  {submitLabel}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
