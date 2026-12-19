"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowRightIcon,
  BoxIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShoppingBasketIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  productCategoryTabs,
  wholesaleProducts,
  type ProductAvailability,
  type ProductCategoryId,
  type WholesaleProduct,
} from "@/data/products-data"
import { cn } from "@/lib/utils"

type ScaleFilter = "all" | "low-moq" | "pallet-scale" | "restricted"
type SortOption = "featured" | "name-asc" | "moq-asc" | "units-desc"

const PAGE_SIZE = 6

const availabilityList: ProductAvailability[] = [
  "In Stock",
  "Trade Order",
  "Seasonal",
]

const scaleOptions: { label: string; value: ScaleFilter }[] = [
  { label: "All Order Scales", value: "all" },
  { label: "Low MOQ (≤5 Cases)", value: "low-moq" },
  { label: "Pallet-Scale (70+ / Plt)", value: "pallet-scale" },
  { label: "18+ Verified Trade", value: "restricted" },
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Sort: Featured", value: "featured" },
  { label: "Name (A to Z)", value: "name-asc" },
  { label: "Lowest MOQ First", value: "moq-asc" },
  { label: "Highest Units / Case", value: "units-desc" },
]

const validCategories = new Set<string>(productCategoryTabs.map((t) => t.id))

function availabilityBadgeClass(status: ProductAvailability): string {
  if (status === "In Stock") {
    return "border-emerald-600/25 bg-emerald-600/12 text-emerald-700 dark:text-emerald-300"
  }
  if (status === "Trade Order") {
    return "border-amber-600/30 bg-harvest/25 text-harvest-foreground"
  }
  return "border-border bg-muted text-muted-foreground"
}

interface ProductsCatalogueProps {
  products?: WholesaleProduct[]
  data?: Record<string, unknown>
}

export function ProductsCatalogue({ products, data }: ProductsCatalogueProps) {
  const catalogItems = products ?? wholesaleProducts
  const searchPlaceholder = String(
    data?.searchPlaceholder || "Search SKU or line..."
  )
  const searchParams = useSearchParams()
  const rawCategory = searchParams.get("category")
  const initialCat: ProductCategoryId =
    rawCategory && validCategories.has(rawCategory)
      ? (rawCategory as ProductCategoryId)
      : "all"

  const [category, setCategory] = React.useState<ProductCategoryId>(initialCat)
  const [prevRawCat, setPrevRawCat] = React.useState(rawCategory)
  const [query, setQuery] = React.useState("")
  const [selectedStatuses, setSelectedStatuses] = React.useState<
    ProductAvailability[]
  >([])
  const [scale, setScale] = React.useState<ScaleFilter>("all")
  const [sortBy, setSortBy] = React.useState<SortOption>("featured")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [currentPage, setCurrentPage] = React.useState(1)
  const [activeProduct, setActiveProduct] =
    React.useState<WholesaleProduct | null>(null)
  const [basket, setBasket] = React.useState<Record<string, number>>({})

  if (rawCategory !== prevRawCat) {
    setPrevRawCat(rawCategory)
    setCategory(
      rawCategory && validCategories.has(rawCategory)
        ? (rawCategory as ProductCategoryId)
        : "all"
    )
    setCurrentPage(1)
  }

  const hasActiveFilters =
    category !== "all" ||
    query.trim() !== "" ||
    selectedStatuses.length > 0 ||
    scale !== "all" ||
    sortBy !== "featured"

  function resetAllFilters() {
    setCategory("all")
    setQuery("")
    setSelectedStatuses([])
    setScale("all")
    setSortBy("featured")
    setCurrentPage(1)
  }

  function toggleStatus(status: ProductAvailability, checked: boolean) {
    setCurrentPage(1)
    setSelectedStatuses((prev) =>
      checked
        ? prev.includes(status)
          ? prev
          : [...prev, status]
        : prev.filter((s) => s !== status)
    )
  }

  function addOrUpdateBasket(product: WholesaleProduct, delta: number) {
    setBasket((prev) => {
      const current = prev[product.id] ?? 0
      const next =
        current === 0 && delta > 0
          ? product.moqCases
          : Math.max(0, current + delta)
      if (next === 0) {
        const rest = { ...prev }
        delete rest[product.id]
        return rest
      }
      return { ...prev, [product.id]: next }
    })
  }

  function removeFromBasket(productId: string) {
    setBasket((prev) => {
      const rest = { ...prev }
      delete rest[productId]
      return rest
    })
  }

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = catalogItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (
        selectedStatuses.length > 0 &&
        !selectedStatuses.includes(item.availability)
      ) {
        return false
      }
      if (scale === "low-moq" && item.moqCases > 5) return false
      if (scale === "pallet-scale" && item.palletCases < 70) return false
      if (scale === "restricted" && !item.ageRestricted) return false

      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.packSize.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tradeChannel.toLowerCase().includes(q)
      )
    })

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === "moq-asc") {
      return [...list].sort((a, b) => a.moqCases - b.moqCases)
    }
    if (sortBy === "units-desc") {
      return [...list].sort((a, b) => b.unitsPerCase - a.unitsPerCase)
    }
    return list
  }, [catalogItems, category, query, selectedStatuses, scale, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const basketEntries = React.useMemo(() => {
    return Object.entries(basket)
      .map(([id, cases]) => ({
        product: catalogItems.find((p) => p.id === id),
        cases,
      }))
      .filter(
        (entry): entry is { product: WholesaleProduct; cases: number } =>
          Boolean(entry.product && entry.cases > 0)
      )
  }, [basket, catalogItems])

  const totalCases = basketEntries.reduce((sum, item) => sum + item.cases, 0)

  const enquiryHref = React.useMemo(() => {
    if (basketEntries.length === 0) return "/trade-enquiry"
    const deptIds = Array.from(
      new Set(basketEntries.map((entry) => entry.product.departmentEnquiryId))
    )
    const noteLines = basketEntries.map(
      (entry) =>
        `• ${entry.product.sku} | ${entry.product.name} (${entry.product.packSize}) — ${entry.cases} cases`
    )
    const params = new URLSearchParams()
    params.set("depts", deptIds.join(","))
    params.set("notes", `Selected Products:\n${noteLines.join("\n")}`)
    return `/trade-enquiry?${params.toString()}`
  }, [basketEntries])

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-start gap-8 lg:grid-cols-12">
        {/* Left Sticky Vertical Faceted Filter Rail */}
        <aside className="flex flex-col gap-6 rounded-3xl border bg-sage-surface/60 p-5 sm:p-6 lg:sticky lg:top-28 lg:col-span-3">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
              <SlidersHorizontalIcon className="size-3.5" />
              Filter Range
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
              >
                <RotateCcwIcon className="size-3" />
                Reset
              </button>
            )}
          </div>

          {/* Keyword Search inside Sidebar */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="fm-sidebar-search"
              className="font-mono text-[11px] font-semibold text-muted-foreground uppercase"
            >
              Keyword / SKU
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="fm-sidebar-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder={searchPlaceholder}
                className="bg-card pl-9"
              />
            </div>
          </div>

          {/* Vertical Category Radio List */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">
              Wholesale Department
            </span>
            <div className="flex flex-col gap-1.5">
              {productCategoryTabs.map((tab) => {
                const count =
                  tab.id === "all"
                    ? catalogItems.length
                    : catalogItems.filter((p) => p.category === tab.id)
                        .length
                const active = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCategory(tab.id)
                      setCurrentPage(1)
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-card/80 text-foreground hover:bg-card"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 font-mono text-[10px]",
                        active
                          ? "bg-white/20 text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Stock Status Multi-Select Checkboxes */}
          <div className="flex flex-col gap-2.5 border-t pt-4">
            <span className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">
              Availability
            </span>
            <div className="flex flex-col gap-2">
              {availabilityList.map((st) => {
                const checked = selectedStatuses.includes(st)
                return (
                  <label
                    key={st}
                    htmlFor={`fm-st-${st}`}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg bg-card/70 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-card"
                  >
                    <Checkbox
                      id={`fm-st-${st}`}
                      checked={checked}
                      onCheckedChange={(val) => toggleStatus(st, Boolean(val))}
                    />
                    <span>{st}</span>
                  </label>
                )
              })}
            </div>
          </div>

          {/* Order Scale Pill Radio */}
          <div className="flex flex-col gap-2 border-t pt-4">
            <span className="font-mono text-[11px] font-semibold text-muted-foreground uppercase">
              Order Scale
            </span>
            <div className="flex flex-wrap gap-1.5">
              {scaleOptions.map((opt) => {
                const active = scale === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setScale(opt.value)
                      setCurrentPage(1)
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors",
                      active
                        ? "border-primary bg-primary/12 font-semibold text-primary"
                        : "bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>
        </aside>

        {/* Right 9-Column Results + Minimal Top Sort Toolbar + Pagination */}
        <div className="flex flex-col gap-6 lg:col-span-9">
          {/* Minimal Results + Sort + View Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-5 py-3.5">
            <div className="text-xs text-muted-foreground sm:text-sm">
              Showing{" "}
              <strong className="text-foreground">
                {filteredProducts.length === 0
                  ? 0
                  : (safePage - 1) * PAGE_SIZE + 1}
                –{Math.min(safePage * PAGE_SIZE, filteredProducts.length)}
              </strong>{" "}
              of{" "}
              <strong className="text-foreground">
                {filteredProducts.length}
              </strong>{" "}
              SKUs
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Select
                value={sortBy}
                onValueChange={(val) => {
                  setSortBy((val ?? "featured") as SortOption)
                  setCurrentPage(1)
                }}
                items={sortOptions}
              >
                <SelectTrigger
                  aria-label="Sort products"
                  size="sm"
                  className="w-48 bg-background"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {sortOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <div className="inline-flex rounded-lg border bg-background p-0.5">
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGridIcon data-icon="inline-start" />
                  Grid
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setViewMode("table")}
                >
                  <ListIcon data-icon="inline-start" />
                  Table
                </Button>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-3xl border bg-card px-6 py-16 text-center">
              <p className="type-h3 text-foreground">
                No Wholesale SKUs Matched Your Filter Criteria
              </p>
              <p className="max-w-lg text-sm text-muted-foreground">
                Reset sidebar filters or request custom sourcing directly at our
                Willenhall trade desk.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={resetAllFilters}>
                  Clear All Filters
                </Button>
                <Button
                  variant="default"
                  render={<Link href="/trade-enquiry" />}
                  nativeButton={false}
                >
                  Custom Line Enquiry
                </Button>
              </div>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid gap-6 md:grid-cols-2">
              {paginatedProducts.map((product) => {
                const queuedCases = basket[product.id] ?? 0
                return (
                  <div
                    key={product.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge
                            variant="outline"
                            className="border-white/30 bg-forest-deep/85 font-mono text-[11px] text-white backdrop-blur-xs"
                          >
                            {product.sku}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge
                            variant="outline"
                            className={cn(
                              "bg-card/95 text-[11px] font-semibold backdrop-blur-xs",
                              availabilityBadgeClass(product.availability)
                            )}
                          >
                            {product.availability}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 p-6">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-terracotta uppercase">
                            {product.categoryLabel}
                          </span>
                          <span className="font-mono text-muted-foreground">
                            {product.storageClass}
                          </span>
                        </div>

                        <h2 className="type-h3 text-foreground">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-left transition-colors hover:text-primary"
                          >
                            {product.name}
                          </button>
                        </h2>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {product.description}
                        </p>

                        <dl className="grid grid-cols-2 gap-2.5 rounded-xl border bg-sage-surface/55 p-3.5 text-xs">
                          <div>
                            <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                              Pack Size
                            </dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {product.packSize}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                              Case MOQ / Pallet
                            </dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {product.moqCases} min · {product.palletCases}/plt
                            </dd>
                          </div>
                        </dl>

                        {product.ageRestricted && (
                          <div className="flex items-center gap-2 rounded-lg border border-terracotta/30 bg-terracotta/10 px-3 py-2 text-xs font-medium text-terracotta">
                            <ShieldAlertIcon className="size-4 shrink-0" />
                            <span>Verified B2B Trade Account Only (18+)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-6 py-4">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveProduct(product)}
                      >
                        <EyeIcon data-icon="inline-start" />
                        View Specs
                      </Button>

                      {queuedCases === 0 ? (
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          onClick={() => addOrUpdateBasket(product, 1)}
                        >
                          <PlusIcon data-icon="inline-start" />
                          Add {product.moqCases} Cases
                        </Button>
                      ) : (
                        <div className="inline-flex items-center gap-1 rounded-lg border bg-card p-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => addOrUpdateBasket(product, -1)}
                          >
                            <MinusIcon />
                          </Button>
                          <span className="min-w-14 text-center font-mono text-xs font-bold text-primary">
                            {queuedCases} cs
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => addOrUpdateBasket(product, 1)}
                          >
                            <PlusIcon />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
              <Table>
                <TableHeader>
                  <TableRow className="bg-sage-surface/75 hover:bg-sage-surface/75">
                    <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                      SKU
                    </TableHead>
                    <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                      Product Line
                    </TableHead>
                    <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                      Pack Format
                    </TableHead>
                    <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                      MOQ
                    </TableHead>
                    <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                      Status
                    </TableHead>
                    <TableHead className="px-4 py-3.5 text-right font-mono text-xs uppercase">
                      Queue
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedProducts.map((product) => {
                    const queuedCases = basket[product.id] ?? 0
                    return (
                      <TableRow key={product.id}>
                        <TableCell className="px-4 py-4 font-mono text-xs font-semibold text-primary">
                          {product.sku}
                        </TableCell>
                        <TableCell className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-left font-semibold text-foreground hover:text-primary hover:underline"
                          >
                            {product.name}
                          </button>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {product.categoryLabel}
                          </p>
                        </TableCell>
                        <TableCell className="px-4 py-4 text-xs font-medium text-foreground">
                          {product.packSize}
                        </TableCell>
                        <TableCell className="px-4 py-4 font-mono text-xs text-muted-foreground">
                          {product.moqCases} cs
                        </TableCell>
                        <TableCell className="px-4 py-4">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[11px] font-semibold",
                              availabilityBadgeClass(product.availability)
                            )}
                          >
                            {product.availability}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-4 py-4 text-right">
                          {queuedCases === 0 ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => addOrUpdateBasket(product, 1)}
                            >
                              <PlusIcon data-icon="inline-start" />
                              Add ({product.moqCases})
                            </Button>
                          ) : (
                            <div className="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => addOrUpdateBasket(product, -1)}
                              >
                                <MinusIcon />
                              </Button>
                              <span className="min-w-12 text-center font-mono text-xs font-bold text-primary">
                                {queuedCases} cs
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => addOrUpdateBasket(product, 1)}
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-5 py-3.5">
              <span className="font-mono text-xs text-muted-foreground">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeftIcon data-icon="inline-start" />
                  Prev
                </Button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1
                  return (
                    <Button
                      key={pageNum}
                      type="button"
                      variant={pageNum === safePage ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="min-w-9 font-mono"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                >
                  Next
                  <ChevronRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Specifications Dialog */}
      <Dialog
        open={Boolean(activeProduct)}
        onOpenChange={(open) => {
          if (!open) setActiveProduct(null)
        }}
      >
        {activeProduct && (
          <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {activeProduct.sku}
                </Badge>
                <Badge variant="harvest" className="text-xs">
                  {activeProduct.categoryLabel}
                </Badge>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-semibold",
                    availabilityBadgeClass(activeProduct.availability)
                  )}
                >
                  {activeProduct.availability}
                </Badge>
              </div>
              <DialogTitle className="pt-2 font-heading text-2xl text-foreground">
                {activeProduct.name}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed">
                {activeProduct.description}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-2 sm:grid-cols-12">
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted sm:col-span-5 sm:aspect-square">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-7">
                <dl className="grid grid-cols-2 gap-3 rounded-2xl border bg-sage-surface/55 p-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Pack Size
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.packSize}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Storage Class
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.storageClass}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Minimum Order (MOQ)
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.moqCases} Trade Cases
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Full Pallet Capacity
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.palletCases} Cases / Pallet
                    </dd>
                  </div>
                </dl>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                    <LayersIcon className="size-3.5" />
                    Commercial Handling Notes
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-sm text-foreground/90">
                    {activeProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProduct.ageRestricted && (
                  <div className="flex items-center gap-2 rounded-xl border border-terracotta/30 bg-terracotta/10 px-3.5 py-2.5 text-xs font-medium text-terracotta">
                    <ShieldAlertIcon className="size-4 shrink-0" />
                    <span>
                      Restricted under UK SIC 46390 — supplied exclusively to
                      verified trade &amp; licensed businesses.
                    </span>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="mt-2 border-t pt-4 sm:justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <BoxIcon className="size-4 text-primary" />
                <span>Trade Target: {activeProduct.tradeChannel}</span>
              </div>
              <Button
                type="button"
                variant="default"
                onClick={() => {
                  addOrUpdateBasket(activeProduct, 1)
                  setActiveProduct(null)
                }}
              >
                <PlusIcon data-icon="inline-start" />
                Add to Enquiry List (
                {basket[activeProduct.id]
                  ? `${basket[activeProduct.id] + 1} cs`
                  : `${activeProduct.moqCases} cs`}
                )
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Sticky Trade Enquiry Basket Bar */}
      {basketEntries.length > 0 && (
        <div className="sticky bottom-4 z-30 mt-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-forest-deep p-4 text-forest-deep-foreground shadow-2xl sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-harvest text-harvest-foreground">
                  <ShoppingBasketIcon className="size-5" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-white">
                    {basketEntries.length} Product Line
                    {basketEntries.length === 1 ? "" : "s"} Queued ({totalCases}{" "}
                    Cases)
                  </p>
                  <p className="text-xs text-forest-deep-foreground/75">
                    Ready to send directly into your B2B Trade Enquiry Brief
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Sheet>
                  <SheetTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        size="default"
                        className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                      />
                    }
                  >
                    Review Lines
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader className="text-left">
                      <SheetTitle>Trade Enquiry Basket</SheetTitle>
                      <SheetDescription>
                        Adjust case quantities before sending to our Willenhall
                        wholesale desk.
                      </SheetDescription>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto px-4 py-2">
                      <div className="flex flex-col gap-3">
                        {basketEntries.map(({ product, cases }) => (
                          <div
                            key={product.id}
                            className="flex items-start justify-between gap-3 rounded-xl border bg-card p-3.5"
                          >
                            <div className="flex flex-col gap-1">
                              <span className="font-mono text-[10px] font-semibold text-primary">
                                {product.sku}
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {product.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {product.packSize}
                              </p>
                              <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-lg border bg-muted/40 p-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => addOrUpdateBasket(product, -1)}
                                >
                                  <MinusIcon />
                                </Button>
                                <span className="min-w-12 text-center font-mono text-xs font-bold">
                                  {cases} cs
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => addOrUpdateBasket(product, 1)}
                                >
                                  <PlusIcon />
                                </Button>
                              </div>
                            </div>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${product.name}`}
                              onClick={() => removeFromBasket(product.id)}
                            >
                              <Trash2Icon className="text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <SheetFooter className="border-t">
                      <Button
                        variant="harvest"
                        size="lg"
                        className="w-full font-semibold"
                        render={<Link href={enquiryHref} />}
                        nativeButton={false}
                      >
                        Send {totalCases} Cases to Trade Enquiry
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Button
                  variant="harvest"
                  size="default"
                  className="font-semibold"
                  render={<Link href={enquiryHref} />}
                  nativeButton={false}
                >
                  Proceed to Trade Enquiry
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
