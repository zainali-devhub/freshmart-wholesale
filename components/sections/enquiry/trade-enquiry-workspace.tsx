"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  Building2Icon,
  CheckCircle2Icon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  RotateCcwIcon,
  SendIcon,
  ShieldAlertIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  enquiryDepartmentCheckboxes,
  enquiryFormatOptions,
  enquirySectorItems,
} from "@/data/about-enquiry-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface EnquiryState {
  companyName: string
  contactName: string
  email: string
  postcode: string
  sector: string | null
  orderFormat: string
  departments: string[]
  stockNotes: string
  ageConfirmed: boolean
}

type EnquiryErrors = Partial<
  Record<
    "companyName" | "contactName" | "email" | "postcode" | "departments" | "ageConfirmed",
    string
  >
>

function resolveInitialDepartments(
  categoryParam: string | null,
  deptsParam: string | null
): string[] {
  if (deptsParam) {
    const validDepts = deptsParam
      .split(",")
      .map((d) => d.trim())
      .filter((d) => enquiryDepartmentCheckboxes.some((c) => c.id === d))
    if (validDepts.length > 0) return validDepts
  }
  if (!categoryParam) return ["pantry-catering"]
  if (categoryParam === "mixed-range") {
    return ["pantry-catering", "beverages", "snacks-retail"]
  }
  const match = enquiryDepartmentCheckboxes.some((c) => c.id === categoryParam)
  return match ? [categoryParam] : ["pantry-catering"]
}

interface TradeEnquiryWorkspaceProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function TradeEnquiryWorkspace({
  data,
  settings,
}: TradeEnquiryWorkspaceProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode
  const fullAddress = settings?.address.full ?? siteConfig.address.full
  const contactEmail = settings?.contact.email ?? siteConfig.contact.email
  const contactPhone = settings?.contact.phone ?? siteConfig.contact.phone

  const deskTitle = String(data?.deskTitle || companyName)
  const formTitle = String(
    data?.formTitle || "Request Wholesale Pricing or Open a Trade Enquiry"
  )
  const formDescription = String(
    data?.formDescription ||
      "Select your departments, preferred ordering tier, and business details below."
  )
  const submitLabel = String(
    data?.submitLabel || "Prepare Trade Enquiry Brief"
  )

  const searchParams = useSearchParams()

  const initialCategory = searchParams.get("category")
  const initialDeptsParam = searchParams.get("depts")
  const initialSectorParam = searchParams.get("sector")
  const initialFormatParam = searchParams.get("format")
  const initialCompany = searchParams.get("company") ?? ""
  const initialPostcode = searchParams.get("postcode")?.toUpperCase() ?? ""
  const initialNotes = searchParams.get("notes") ?? ""

  const validSector = enquirySectorItems.some(
    (s) => s.value === initialSectorParam
  )
    ? initialSectorParam
    : null

  const validFormat = enquiryFormatOptions.some(
    (f) => f.value === initialFormatParam
  )
    ? (initialFormatParam as string)
    : "mixed-cases"

  const [form, setForm] = React.useState<EnquiryState>({
    companyName: initialCompany,
    contactName: "",
    email: "",
    postcode: initialPostcode,
    sector: validSector,
    orderFormat: validFormat,
    departments: resolveInitialDepartments(initialCategory, initialDeptsParam),
    stockNotes: initialNotes,
    ageConfirmed: false,
  })

  const [errors, setErrors] = React.useState<EnquiryErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitMeta, setSubmitMeta] = React.useState<{
    savedToDb: boolean
    emailSent: boolean
  } | null>(null)
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)

  const includesLicensed = form.departments.includes("tobacco-convenience")
  const hasPrefill = Boolean(
    initialCategory ||
      initialDeptsParam ||
      initialSectorParam ||
      initialFormatParam ||
      initialCompany ||
      initialPostcode ||
      initialNotes
  )

  function updateField<K extends keyof EnquiryState>(
    key: K,
    value: EnquiryState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function toggleDepartment(id: string) {
    setForm((prev) => {
      const next = prev.departments.includes(id)
        ? prev.departments.filter((item) => item !== id)
        : [...prev.departments, id]
      return { ...prev, departments: next }
    })
    setErrors((prev) => ({ ...prev, departments: undefined }))
  }

  function validate(): EnquiryErrors {
    const next: EnquiryErrors = {}
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company or trading name."
    }
    if (!form.contactName.trim()) {
      next.contactName = "Please enter a buyer contact name."
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      next.email = "Please enter a valid business email address."
    }
    if (!form.postcode.trim()) {
      next.postcode = "Please enter your delivery postcode."
    }
    if (form.departments.length === 0) {
      next.departments = "Select at least one wholesale department."
    }
    if (includesLicensed && !form.ageConfirmed) {
      next.ageConfirmed =
        "Please confirm your business is an eligible UK trade buyer (18+)."
    }
    return next
  }

  function formatSummary(refCode: string) {
    const sectorLabel =
      enquirySectorItems.find((s) => s.value === form.sector)?.label ??
      "Not specified"
    const formatLabel =
      enquiryFormatOptions.find((f) => f.value === form.orderFormat)?.label ??
      form.orderFormat
    const deptLabels = form.departments
      .map(
        (id) =>
          enquiryDepartmentCheckboxes.find((d) => d.id === id)?.label ?? id
      )
      .join(", ")

    return [
      `Trade Enquiry Reference: ${refCode}`,
      `Supplier: ${companyName} (Co. ${companyNumber})`,
      `Buyer Company: ${form.companyName} (${form.contactName})`,
      `Business Email: ${form.email}`,
      `Delivery Postcode: ${form.postcode.toUpperCase()}`,
      `Business Sector: ${sectorLabel}`,
      `Preferred Order Format: ${formatLabel}`,
      `Departments: ${deptLabels}`,
      `Stock List / Notes: ${form.stockNotes || "General wholesale price list requested"}`,
    ].join("\n")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const suffix = Math.floor(1000 + Math.random() * 9000)
    const refCode = `FM-${suffix}`
    const summaryText = formatSummary(refCode)

    setSubmitting(true)
    try {
      const res = await fetch("/api/cms/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: refCode,
          source: "trade-enquiry-form",
          customerName: form.contactName,
          companyName: form.companyName,
          email: form.email,
          subject: `Wholesale Trade Enquiry (${form.postcode.toUpperCase()})`,
          summaryText,
          payload: {
            postcode: form.postcode.toUpperCase(),
            sector: form.sector,
            orderFormat: form.orderFormat,
            departments: form.departments,
          },
        }),
      })
      if (res.ok) {
        const data = (await res.json()) as {
          savedToDb?: boolean
          emailSent?: boolean
        }
        setSubmitMeta({
          savedToDb: Boolean(data.savedToDb),
          emailSent: Boolean(data.emailSent),
        })
      } else {
        setSubmitMeta(null)
      }
    } catch {
      setSubmitMeta(null)
    } finally {
      setSubmitting(false)
      setSubmittedRef(refCode)
    }
  }

  async function handleCopy() {
    if (!submittedRef) return
    try {
      await navigator.clipboard.writeText(formatSummary(submittedRef))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const selectedDeptLabels = form.departments.map(
    (id) => enquiryDepartmentCheckboxes.find((d) => d.id === id)?.label ?? id
  )
  const selectedFormatLabel =
    enquiryFormatOptions.find((f) => f.value === form.orderFormat)?.label ??
    "Mixed Cases"

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left — Live Trade Basket Summary & Willenhall Hub Verification */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
          <Card className="border-primary/20 bg-sage-surface/70">
            <CardHeader className="border-b pb-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="harvest" className="font-semibold">
                  Live Trade Summary
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {selectedFormatLabel}
                </span>
              </div>
              <CardTitle className="pt-1 text-xl">
                Your Stock Enquiry Snapshot
              </CardTitle>
              <CardDescription>
                Updates automatically as you select departments and volume
                preferences.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 text-sm">
              <div>
                <p className="font-mono text-[11px] text-muted-foreground uppercase">
                  Selected Departments ({selectedDeptLabels.length})
                </p>
                {selectedDeptLabels.length === 0 ? (
                  <p className="mt-1 text-xs text-destructive">
                    No department selected yet
                  </p>
                ) : (
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {selectedDeptLabels.map((label) => (
                      <li
                        key={label}
                        className="flex items-center gap-2 text-xs font-medium text-foreground"
                      >
                        <CheckCircle2Icon className="size-3.5 shrink-0 text-primary" />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    Order Tier
                  </p>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {selectedFormatLabel}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    Postcode
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-primary">
                    {form.postcode.trim()
                      ? form.postcode.toUpperCase()
                      : "Pending"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-forest-deep text-forest-deep-foreground">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-white">{deskTitle}</CardTitle>
              <CardDescription className="text-forest-deep-foreground/75">
                Registered UK Food, Beverage & Trade Wholesaler
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-xs text-forest-deep-foreground/85">
              <p className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-harvest" />
                <span>{fullAddress}</span>
              </p>
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-2 transition-colors hover:text-harvest"
                >
                  <MailIcon className="size-4 shrink-0 text-harvest" />
                  <span>{contactEmail}</span>
                </a>
              )}
              {contactPhone && (
                <a
                  href={`tel:${contactPhone}`}
                  className="flex items-center gap-2 transition-colors hover:text-harvest"
                >
                  <PhoneIcon className="size-4 shrink-0 text-harvest" />
                  <span>{contactPhone}</span>
                </a>
              )}
              <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Building2Icon className="size-3.5 text-harvest" />
                  Co. {companyNumber}
                </span>
                <span>SIC {sicCode}</span>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Right — Interactive Enquiry Builder or Prepared Confirmation */}
        <div className="lg:col-span-8">
          {submittedRef ? (
            <Card className="border-primary/25 shadow-md">
              <CardHeader className="border-b pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="harvest" className="font-semibold">
                    Trade Brief Prepared
                  </Badge>
                  <span className="font-mono text-xs font-semibold text-primary">
                    Ref: {submittedRef}
                  </span>
                </div>
                <CardTitle className="pt-2 text-2xl">
                  Wholesale Enquiry Ready
                </CardTitle>
                <CardDescription>
                  Copy or print your formatted stock list specification below.
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-6">
                <Alert>
                  <CheckCircle2Icon className="text-primary" />
                  <AlertTitle>
                    Prepared for {form.companyName} ({form.postcode.toUpperCase()})
                  </AlertTitle>
                  <AlertDescription>
                    Registered Supplier: {companyName} · {fullAddress}.
                    {submitMeta?.emailSent
                      ? " Your enquiry has been recorded and forwarded to our trade desk."
                      : submitMeta?.savedToDb
                        ? " Saved securely to our trade desk system."
                        : ""}
                  </AlertDescription>
                </Alert>

                <div className="rounded-2xl border bg-muted/50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
                  {formatSummary(submittedRef)}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {contactEmail && (
                    <Button
                      variant="harvest"
                      size="lg"
                      className="rounded-full font-semibold"
                      render={
                        <a
                          href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Trade Enquiry ${submittedRef} - ${form.companyName}`)}&body=${encodeURIComponent(formatSummary(submittedRef))}`}
                        />
                      }
                      nativeButton={false}
                    >
                      <MailIcon data-icon="inline-start" />
                      Send via Email
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant={contactEmail ? "outline" : "default"}
                    size="lg"
                    className="rounded-full"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <CheckIcon data-icon="inline-start" />
                        Copied Trade Brief
                      </>
                    ) : (
                      <>
                        <CopyIcon data-icon="inline-start" />
                        Copy Trade Brief
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="rounded-full"
                    onClick={() => window.print()}
                  >
                    <PrinterIcon data-icon="inline-start" />
                    Print Brief
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    className="rounded-full"
                    onClick={() => {
                      setSubmittedRef(null)
                      setCopied(false)
                    }}
                  >
                    <RotateCcwIcon data-icon="inline-start" />
                    Edit Enquiry
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-sm">
              <CardHeader className="border-b pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    B2B STOCK & ACCOUNT ENQUIRY
                  </Badge>
                  {hasPrefill && (
                    <Badge variant="harvest" className="font-semibold">
                      Details Pre-Filled
                    </Badge>
                  )}
                </div>
                <CardTitle className="pt-1 text-2xl">{formTitle}</CardTitle>
                <CardDescription>{formDescription}</CardDescription>
              </CardHeader>

              <CardContent>
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                  noValidate
                >
                  {/* Step 1: Departments & Order Tier */}
                  <FieldSet>
                    <FieldLegend>1. Wholesale Departments & Volume</FieldLegend>
                    <FieldGroup>
                      <div className="flex flex-col gap-2.5">
                        <span className="text-sm font-medium text-foreground">
                          Select Departments *
                        </span>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {enquiryDepartmentCheckboxes.map((dept) => (
                            <Field
                              key={dept.id}
                              orientation="horizontal"
                              className="rounded-xl border bg-muted/35 p-3.5"
                            >
                              <Checkbox
                                id={`enq-dept-${dept.id}`}
                                checked={form.departments.includes(dept.id)}
                                onCheckedChange={() =>
                                  toggleDepartment(dept.id)
                                }
                              />
                              <FieldLabel
                                htmlFor={`enq-dept-${dept.id}`}
                                className="text-sm font-medium"
                              >
                                {dept.label}
                              </FieldLabel>
                            </Field>
                          ))}
                        </div>
                        {errors.departments && (
                          <FieldError>{errors.departments}</FieldError>
                        )}
                      </div>

                      {includesLicensed && (
                        <Alert className="border-terracotta/40 bg-terracotta/5">
                          <ShieldAlertIcon className="text-terracotta" />
                          <AlertTitle>
                            Regulated Convenience & Tobacco Trade Notice
                          </AlertTitle>
                          <AlertDescription>
                            Supplied strictly to verified UK businesses and
                            licensed retailers (18+).
                          </AlertDescription>
                        </Alert>
                      )}

                      {includesLicensed && (
                        <Field
                          orientation="horizontal"
                          data-invalid={!!errors.ageConfirmed || undefined}
                        >
                          <Checkbox
                            id="enq-age-confirm"
                            checked={form.ageConfirmed}
                            aria-invalid={!!errors.ageConfirmed || undefined}
                            onCheckedChange={(checked) =>
                              updateField("ageConfirmed", Boolean(checked))
                            }
                          />
                          <div className="flex flex-col gap-1">
                            <FieldLabel
                              htmlFor="enq-age-confirm"
                              className="font-normal"
                            >
                              I confirm this enquiry is on behalf of a verified
                              UK commercial business (18+) *
                            </FieldLabel>
                            {errors.ageConfirmed && (
                              <FieldError>{errors.ageConfirmed}</FieldError>
                            )}
                          </div>
                        </Field>
                      )}

                      <div className="flex flex-col gap-2.5">
                        <span className="text-sm font-medium text-foreground">
                          Preferred Ordering Format
                        </span>
                        <ToggleGroup
                          variant="outline"
                          value={[form.orderFormat]}
                          onValueChange={(vals) => {
                            if (vals[0]) updateField("orderFormat", vals[0])
                          }}
                          className="w-full flex-wrap"
                        >
                          {enquiryFormatOptions.map((opt) => (
                            <ToggleGroupItem
                              key={opt.value}
                              value={opt.value}
                              className="h-10 px-4"
                            >
                              {opt.label}
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="enq-notes">
                          Stock List or Product Notes
                        </FieldLabel>
                        <Textarea
                          id="enq-notes"
                          placeholder="List key product categories, case counts, or pallet volumes you require..."
                          value={form.stockNotes}
                          onChange={(e) =>
                            updateField("stockNotes", e.target.value)
                          }
                        />
                        <FieldDescription>
                          Optional — share specific items or weekly replenishment
                          needs.
                        </FieldDescription>
                      </Field>
                    </FieldGroup>
                  </FieldSet>

                  <Separator />

                  {/* Step 2: Business Buyer Details */}
                  <FieldSet>
                    <FieldLegend>2. Business & Delivery Details</FieldLegend>
                    <FieldGroup>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field data-invalid={!!errors.companyName || undefined}>
                          <FieldLabel htmlFor="enq-company">
                            Business / Trading Name *
                          </FieldLabel>
                          <Input
                            id="enq-company"
                            placeholder="e.g. Midland Grocers Ltd"
                            value={form.companyName}
                            aria-invalid={!!errors.companyName || undefined}
                            onChange={(e) =>
                              updateField("companyName", e.target.value)
                            }
                          />
                          {errors.companyName && (
                            <FieldError>{errors.companyName}</FieldError>
                          )}
                        </Field>

                        <Field data-invalid={!!errors.contactName || undefined}>
                          <FieldLabel htmlFor="enq-contact">
                            Buyer Name *
                          </FieldLabel>
                          <Input
                            id="enq-contact"
                            placeholder="Full name"
                            value={form.contactName}
                            aria-invalid={!!errors.contactName || undefined}
                            onChange={(e) =>
                              updateField("contactName", e.target.value)
                            }
                          />
                          {errors.contactName && (
                            <FieldError>{errors.contactName}</FieldError>
                          )}
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <Field
                          className="sm:col-span-2"
                          data-invalid={!!errors.email || undefined}
                        >
                          <FieldLabel htmlFor="enq-email">
                            Business Email *
                          </FieldLabel>
                          <Input
                            id="enq-email"
                            type="email"
                            placeholder="buying@yourstore.co.uk"
                            value={form.email}
                            aria-invalid={!!errors.email || undefined}
                            onChange={(e) =>
                              updateField("email", e.target.value)
                            }
                          />
                          {errors.email && (
                            <FieldError>{errors.email}</FieldError>
                          )}
                        </Field>

                        <Field data-invalid={!!errors.postcode || undefined}>
                          <FieldLabel htmlFor="enq-postcode">
                            Delivery Postcode *
                          </FieldLabel>
                          <Input
                            id="enq-postcode"
                            placeholder="e.g. WV13 1BE"
                            value={form.postcode}
                            aria-invalid={!!errors.postcode || undefined}
                            onChange={(e) =>
                              updateField("postcode", e.target.value)
                            }
                          />
                          {errors.postcode && (
                            <FieldError>{errors.postcode}</FieldError>
                          )}
                        </Field>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="enq-sector">
                          Business Sector
                        </FieldLabel>
                        <Select
                          items={enquirySectorItems}
                          value={form.sector}
                          onValueChange={(val) => updateField("sector", val)}
                        >
                          <SelectTrigger id="enq-sector" className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              {enquirySectorItems.map((item) => (
                                <SelectItem
                                  key={item.value ?? "placeholder"}
                                  value={item.value}
                                >
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                    </FieldGroup>
                  </FieldSet>

                  <Button
                    type="submit"
                    variant="default"
                    size="xl"
                    disabled={submitting}
                    className="w-full rounded-full sm:w-fit"
                  >
                    {submitting ? "Saving Enquiry..." : submitLabel}
                    <SendIcon data-icon="inline-end" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
