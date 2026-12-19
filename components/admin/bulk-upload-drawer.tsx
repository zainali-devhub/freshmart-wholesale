"use client"

import * as React from "react"
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  DownloadIcon,
  FileSpreadsheetIcon,
  Loader2Icon,
  UploadCloudIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { CmsProductRecord } from "@/lib/cms/types"

interface BulkUploadDrawerProps {
  open: boolean
  dbConnected: boolean
  onOpenChange: (open: boolean) => void
  onCompleted: () => Promise<void>
}

const CHUNK_SIZE = 25

const CATEGORY_MAP: Record<
  string,
  { category: CmsProductRecord["category"]; label: string; dept: string }
> = {
  groceries: {
    category: "groceries",
    label: "Groceries & Catering",
    dept: "pantry-catering",
  },
  beverages: {
    category: "beverages",
    label: "Soft Drinks & Beverages",
    dept: "beverages",
  },
  snacks: {
    category: "snacks",
    label: "Snacks & Confectionery",
    dept: "snacks-retail",
  },
  licensed: {
    category: "licensed",
    label: "Licensed & Tobacco (18+)",
    dept: "tobacco-convenience",
  },
}

const SAMPLE_ROWS = [
  {
    sku: "FM-GRC-199",
    name: "Commercial Sunflower Cooking Oil 20L",
    category: "groceries",
    packSize: "1 × 20L Sealed Catering Drum",
    unitsPerCase: 1,
    moqCases: 4,
    palletCases: 40,
    availability: "In Stock",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Takeaways, Restaurants & Catering",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "Bulk commercial frying oil drums prepared for trade dispatch",
    description:
      "Refined sunflower frying oil supplied in sealed 20L catering drums for commercial hospitality kitchens.",
    specs:
      "High thermal stability|Tamper-evident cap seal|40-drum pallet tier available",
    ageRestricted: "false",
    visible: "true",
  },
  {
    sku: "FM-BEV-299",
    name: "Sparkling Lemon & Lime 330ml Can Trays",
    category: "beverages",
    packSize: "24 × 330ml Shrink-Wrapped Tray",
    unitsPerCase: 24,
    moqCases: 8,
    palletCases: 99,
    availability: "In Stock",
    storageClass: "Ambient Beverage",
    tradeChannel: "Convenience Stores & Takeaways",
    image: "/images/fm-beverages.jpg",
    imageAlt: "Shrink-wrapped 24-pack beverage trays on warehouse racking",
    description:
      "Fast-moving 330ml citrus soft drink trays suited to cold display chillers and retail counters.",
    specs:
      "24 cans per shrink-wrapped tray|Mixed-pallet layer compatible|Barcode ready outer",
    ageRestricted: "false",
    visible: "true",
  },
]

function normalizeCategory(raw: string) {
  const clean = raw.trim().toLowerCase()
  if (clean in CATEGORY_MAP) return CATEGORY_MAP[clean]
  if (clean.includes("bev") || clean.includes("drink")) return CATEGORY_MAP.beverages
  if (clean.includes("snack") || clean.includes("conf")) return CATEGORY_MAP.snacks
  if (clean.includes("licen") || clean.includes("tob")) return CATEGORY_MAP.licensed
  return CATEGORY_MAP.groceries
}

function normalizeAvailability(raw: string): CmsProductRecord["availability"] {
  const clean = raw.trim().toLowerCase()
  if (clean.includes("order")) return "Trade Order"
  if (clean.includes("season")) return "Seasonal"
  return "In Stock"
}

export function BulkUploadDrawer({
  open,
  dbConnected,
  onOpenChange,
  onCompleted,
}: BulkUploadDrawerProps) {
  const fileRef = React.useRef<HTMLInputElement>(null)
  const [parsedItems, setParsedItems] = React.useState<CmsProductRecord[]>([])
  const [skippedCount, setSkippedCount] = React.useState(0)
  const [fileName, setFileName] = React.useState("")
  const [mode, setMode] = React.useState<"upsert" | "skip-existing">("upsert")
  const [uploading, setUploading] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [statusLog, setStatusLog] = React.useState<string>("")
  const [error, setError] = React.useState<string | null>(null)
  const [resultSummary, setResultSummary] = React.useState<{
    inserted: number
    updated: number
    skipped: number
  } | null>(null)

  async function handleDownloadTemplate(format: "xlsx" | "csv") {
    const XLSX = await import("xlsx")
    const ws = XLSX.utils.json_to_sheet(SAMPLE_ROWS)
    if (format === "csv") {
      const csv = XLSX.utils.sheet_to_csv(ws)
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "freshmart-products-sample.csv"
      a.click()
      URL.revokeObjectURL(url)
      return
    }
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Products")
    XLSX.writeFile(wb, "freshmart-products-sample.xlsx")
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    setError(null)
    setResultSummary(null)
    setProgress(0)
    setStatusLog("")
    setFileName(file.name)

    try {
      const XLSX = await import("xlsx")
      const buffer = await file.arrayBuffer()
      const workbook = XLSX.read(buffer, { type: "array" })
      const firstSheet = workbook.SheetNames[0]
      if (!firstSheet) throw new Error("Spreadsheet has no readable sheets.")

      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
        workbook.Sheets[firstSheet],
        { defval: "" }
      )

      const valid: CmsProductRecord[] = []
      let invalid = 0

      rawRows.forEach((row, idx) => {
        const lowerRow: Record<string, string> = {}
        for (const [k, v] of Object.entries(row)) {
          lowerRow[k.trim().toLowerCase()] = String(v ?? "").trim()
        }

        const sku = lowerRow.sku || lowerRow["sku code"] || ""
        const name = lowerRow.name || lowerRow["product name"] || ""
        if (!sku || !name) {
          invalid += 1
          return
        }

        const catInfo = normalizeCategory(lowerRow.category || "groceries")
        const rawSpecs = lowerRow.specs || ""
        const specs = rawSpecs
          ? rawSpecs
              .split(/[|;\n]/)
              .map((s) => s.trim())
              .filter(Boolean)
          : []

        const image =
          lowerRow.image || lowerRow.imageurl || "/images/fm-catering-pallets.jpg"

        valid.push({
          id: `${sku.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          sku,
          name,
          category: catInfo.category,
          categoryLabel: catInfo.label,
          departmentEnquiryId: catInfo.dept,
          packSize: lowerRow.packsize || lowerRow["pack size"] || "Standard Case",
          unitsPerCase: Math.max(1, Number(lowerRow.unitspercase) || 1),
          moqCases: Math.max(1, Number(lowerRow.moqcases || lowerRow.moq) || 1),
          palletCases: Math.max(
            1,
            Number(lowerRow.palletcases || lowerRow.pallet) || 20
          ),
          availability: normalizeAvailability(lowerRow.availability || "In Stock"),
          storageClass: lowerRow.storageclass || "Ambient Dry Store",
          tradeChannel: lowerRow.tradechannel || "UK Trade & Retail",
          image,
          imageAlt: lowerRow.imagealt || name,
          description: lowerRow.description || name,
          specs,
          ageRestricted:
            lowerRow.agerestricted === "true" ||
            lowerRow.agerestricted === "1" ||
            catInfo.category === "licensed",
          visible: lowerRow.visible !== "false" && lowerRow.visible !== "0",
          sortOrder: idx,
        })
      })

      setParsedItems(valid)
      setSkippedCount(invalid)
      if (valid.length === 0) {
        setError(
          "No valid rows found. Every row must include non-empty 'sku' and 'name' columns."
        )
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to read spreadsheet file."
      )
      setParsedItems([])
    }
  }

  async function handleChunkedImport() {
    if (parsedItems.length === 0) return
    setUploading(true)
    setError(null)
    setResultSummary(null)

    const totalChunks = Math.ceil(parsedItems.length / CHUNK_SIZE)
    let inserted = 0
    let updated = 0
    let skipped = 0

    try {
      for (let i = 0; i < totalChunks; i += 1) {
        const chunk = parsedItems.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
        setStatusLog(
          `Uploading batch ${i + 1} of ${totalChunks} (${chunk.length} products)...`
        )

        const res = await fetch("/api/cms/products/bulk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: chunk, mode }),
        })
        const data = (await res.json()) as {
          inserted?: number
          updated?: number
          skipped?: number
          error?: string
        }
        if (!res.ok) {
          throw new Error(data.error || `Batch ${i + 1} failed.`)
        }

        inserted += Number(data.inserted ?? 0)
        updated += Number(data.updated ?? 0)
        skipped += Number(data.skipped ?? 0)
        setProgress(Math.round(((i + 1) / totalChunks) * 100))
      }

      setStatusLog("Import finished cleanly.")
      setResultSummary({ inserted, updated, skipped })
      await onCompleted()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chunk upload failed.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[96vw] gap-0 p-0 sm:max-w-5xl"
      >
        <SheetHeader className="border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheetIcon className="size-5 text-primary" />
            <SheetTitle>Bulk Product Sheet Importer</SheetTitle>
          </div>
          <SheetDescription>
            Upload Excel (.xlsx) or CSV sheets in safe chunks of {CHUNK_SIZE}{" "}
            rows without timing out.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-5 pb-8">
            <Alert>
              <AlertTitle>Step 1: Download Sample Template</AlertTitle>
              <AlertDescription className="flex flex-col gap-3">
                <p>
                  Match the exact column pattern below. For{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    category
                  </code>{" "}
                  use{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    groceries | beverages | snacks | licensed
                  </code>
                  . For images, paste a direct URL (HTTPS /{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    /images/...
                  </code>
                  ) OR leave blank to assign a default image that you can replace
                  via media upload anytime. Separate specs using{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">|</code>.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadTemplate("xlsx")}
                  >
                    <DownloadIcon className="size-3.5" />
                    Sample Excel (.xlsx)
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadTemplate("csv")}
                  >
                    <DownloadIcon className="size-3.5" />
                    Sample CSV (.csv)
                  </Button>
                </div>
              </AlertDescription>
            </Alert>

            <div className="flex flex-col gap-3 rounded-2xl border border-dashed bg-muted/20 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Step 2: Select Product Sheet (.xlsx / .csv)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {fileName
                      ? `Loaded: ${fileName}`
                      : "Parsed locally first before chunked database upload."}
                  </p>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <Button
                  type="button"
                  variant="default"
                  size="sm"
                  disabled={uploading}
                  onClick={() => fileRef.current?.click()}
                >
                  <UploadCloudIcon className="size-4" />
                  Choose Sheet File
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Label className="text-xs text-muted-foreground">
                  If SKU already exists:
                </Label>
                <Select
                  value={mode}
                  onValueChange={(v) =>
                    setMode((v as "upsert" | "skip-existing") || "upsert")
                  }
                >
                  <SelectTrigger className="h-8 w-56 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upsert">
                      Update existing & insert new
                    </SelectItem>
                    <SelectItem value="skip-existing">
                      Skip existing SKUs (insert new only)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {parsedItems.length > 0 && (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default">
                    {parsedItems.length} Valid Products Ready
                  </Badge>
                  <Badge variant="secondary">
                    {Math.ceil(parsedItems.length / CHUNK_SIZE)} Upload Batches
                  </Badge>
                  {skippedCount > 0 && (
                    <Badge variant="destructive">
                      {skippedCount} Rows Missing SKU/Name
                    </Badge>
                  )}
                </div>

                <div className="overflow-x-auto rounded-xl border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>SKU</TableHead>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Pack</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedItems.slice(0, 8).map((row) => (
                        <TableRow key={row.sku}>
                          <TableCell className="font-mono text-xs">
                            {row.sku}
                          </TableCell>
                          <TableCell className="max-w-48 truncate text-xs font-medium">
                            {row.name}
                          </TableCell>
                          <TableCell className="text-xs">
                            {row.category}
                          </TableCell>
                          <TableCell className="max-w-40 truncate text-xs text-muted-foreground">
                            {row.packSize}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                {parsedItems.length > 8 && (
                  <p className="text-xs text-muted-foreground">
                    Showing first 8 rows of {parsedItems.length}.
                  </p>
                )}
              </div>
            )}

            {(uploading || progress > 0) && (
              <div className="flex flex-col gap-2 rounded-xl border bg-muted/30 p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>{statusLog}</span>
                  <span className="font-mono">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
            )}

            {resultSummary && (
              <Alert>
                <CheckCircle2Icon className="size-4 text-primary" />
                <AlertTitle>Bulk Upload Complete</AlertTitle>
                <AlertDescription>
                  Inserted: <strong>{resultSummary.inserted}</strong> · Updated:{" "}
                  <strong>{resultSummary.updated}</strong> · Skipped:{" "}
                  <strong>{resultSummary.skipped}</strong>
                </AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertCircleIcon className="size-4" />
                <AlertTitle>Import Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>
        </ScrollArea>

        <SheetFooter className="border-t bg-muted/20 px-6 py-4">
          <div className="flex w-full items-center justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button
              type="button"
              disabled={!dbConnected || uploading || parsedItems.length === 0}
              onClick={handleChunkedImport}
            >
              {uploading ? (
                <Loader2Icon className="size-4 animate-spin" />
              ) : (
                <UploadCloudIcon className="size-4" />
              )}
              {uploading
                ? "Uploading Chunks..."
                : `Import ${parsedItems.length} Products`}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
