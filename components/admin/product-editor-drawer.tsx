"use client"

import * as React from "react"
import { Loader2Icon, PlusIcon, SaveIcon, Trash2Icon } from "lucide-react"

import { MediaPickerField } from "@/components/admin/media-picker-field"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { productCategoryTabs } from "@/data/products-data"
import type { CmsProductRecord } from "@/lib/cms/types"

interface ProductEditorDrawerProps {
  product: CmsProductRecord | null
  open: boolean
  isNew: boolean
  cloudinaryConfigured: boolean
  dbConnected: boolean
  onOpenChange: (open: boolean) => void
  onSaved: (product: CmsProductRecord, isNew: boolean) => void
}

const categoryToEnquiryMap: Record<string, string> = {
  groceries: "pantry-catering",
  beverages: "beverages",
  snacks: "snacks-retail",
  licensed: "tobacco-convenience",
}

const categoryToLabelMap: Record<string, string> = Object.fromEntries(
  productCategoryTabs
    .filter((t) => t.id !== "all")
    .map((t) => [t.id, t.label])
)

export function createEmptyProduct(): CmsProductRecord {
  return {
    id: "",
    sku: "",
    name: "",
    category: "groceries",
    categoryLabel: "Groceries & Catering",
    departmentEnquiryId: "pantry-catering",
    packSize: "24 × Units / Case",
    unitsPerCase: 24,
    moqCases: 4,
    palletCases: 60,
    availability: "In Stock",
    storageClass: "Ambient Dry Store",
    tradeChannel: "Convenience, Retail & Hospitality",
    image: "/images/fm-catering-pallets.jpg",
    imageAlt: "",
    description: "",
    specs: [""],
    ageRestricted: false,
    visible: true,
    sortOrder: 0,
  }
}

export function ProductEditorDrawer({
  product,
  open,
  isNew,
  cloudinaryConfigured,
  dbConnected,
  onOpenChange,
  onSaved,
}: ProductEditorDrawerProps) {
  const [draft, setDraft] = React.useState<CmsProductRecord>(() =>
    product
      ? {
          ...product,
          specs: product.specs.length > 0 ? [...product.specs] : [""],
        }
      : createEmptyProduct()
  )
  const [prevProduct, setPrevProduct] = React.useState(product)
  const [prevOpen, setPrevOpen] = React.useState(open)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  if (product !== prevProduct || open !== prevOpen) {
    setPrevProduct(product)
    setPrevOpen(open)
    if (product) {
      setDraft({
        ...product,
        specs: product.specs.length > 0 ? [...product.specs] : [""],
      })
    } else {
      setDraft(createEmptyProduct())
    }
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.sku.trim() || !draft.name.trim()) {
      setError("SKU and Product Name are required.")
      return
    }

    setSaving(true)
    setError(null)

    const cleanPayload: CmsProductRecord = {
      ...draft,
      sku: draft.sku.trim(),
      name: draft.name.trim(),
      categoryLabel:
        categoryToLabelMap[draft.category] ?? draft.categoryLabel,
      departmentEnquiryId:
        categoryToEnquiryMap[draft.category] ?? draft.departmentEnquiryId,
      imageAlt: draft.imageAlt.trim() || draft.name.trim(),
      specs: draft.specs.map((s) => s.trim()).filter(Boolean),
    }

    try {
      const url = isNew
        ? "/api/cms/products"
        : `/api/cms/products/${encodeURIComponent(cleanPayload.id)}`
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanPayload),
      })
      const payload = (await res.json()) as {
        product?: CmsProductRecord
        error?: string
      }
      if (!res.ok || !payload.product) {
        throw new Error(payload.error || "Failed to save product")
      }
      onSaved(payload.product, isNew)
      onOpenChange(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[95vw] gap-0 p-0 sm:max-w-3xl lg:max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="flex h-full flex-col">
          <SheetHeader className="border-b px-6 py-4">
            <SheetTitle>
              {isNew ? "Add New Wholesale Product" : `Edit Product · ${draft.sku}`}
            </SheetTitle>
            <SheetDescription>
              All updates publish directly to the live /products directory.
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="flex-1 overflow-y-auto px-6 py-5">
            <div className="flex flex-col gap-4 pb-6">
              <div className="flex items-center justify-between rounded-xl border bg-muted/35 px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium">Visible in Storefront</p>
                  <p className="text-xs text-muted-foreground">
                    Hide temporarily out-of-season stock without deleting it.
                  </p>
                </div>
                <Switch
                  checked={draft.visible}
                  onCheckedChange={(v) => setDraft({ ...draft, visible: v })}
                />
              </div>

              <MediaPickerField
                label="Product Photo"
                value={draft.image}
                folder="products"
                cloudinaryConfigured={cloudinaryConfigured}
                helperText="Replacing an uploaded photo automatically removes the previous stored image."
                onChange={(url) => setDraft({ ...draft, image: url })}
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label>SKU Code *</Label>
                  <Input
                    value={draft.sku}
                    onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
                    placeholder="e.g. FM-GRC-115"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Department Category</Label>
                  <Select
                    value={draft.category}
                    onValueChange={(val) => {
                      if (!val) return
                      const cat = val as CmsProductRecord["category"]
                      setDraft({
                        ...draft,
                        category: cat,
                        categoryLabel:
                          categoryToLabelMap[cat] ?? draft.categoryLabel,
                        departmentEnquiryId:
                          categoryToEnquiryMap[cat] ?? draft.departmentEnquiryId,
                        ageRestricted: cat === "licensed" ? true : draft.ageRestricted,
                      })
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {productCategoryTabs
                        .filter((t) => t.id !== "all")
                        .map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            {t.label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Product Name *</Label>
                <Input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="e.g. Refined Rapeseed Commercial Oil 20L"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label>Pack Format / Outer</Label>
                  <Input
                    value={draft.packSize}
                    onChange={(e) =>
                      setDraft({ ...draft, packSize: e.target.value })
                    }
                    placeholder="e.g. 24 × 330ml Tray"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Availability Status</Label>
                  <Select
                    value={draft.availability}
                    onValueChange={(val) => {
                      if (!val) return
                      setDraft({
                        ...draft,
                        availability: val as CmsProductRecord["availability"],
                      })
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="In Stock">In Stock</SelectItem>
                      <SelectItem value="Trade Order">Trade Order</SelectItem>
                      <SelectItem value="Seasonal">Seasonal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label>Units / Case</Label>
                  <Input
                    type="number"
                    min={1}
                    value={draft.unitsPerCase}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        unitsPerCase: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>MOQ (Cases)</Label>
                  <Input
                    type="number"
                    min={1}
                    value={draft.moqCases}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        moqCases: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Cases / Pallet</Label>
                  <Input
                    type="number"
                    min={1}
                    value={draft.palletCases}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        palletCases: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label>Storage Class</Label>
                  <Input
                    value={draft.storageClass}
                    onChange={(e) =>
                      setDraft({ ...draft, storageClass: e.target.value })
                    }
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Trade Channel</Label>
                  <Input
                    value={draft.tradeChannel}
                    onChange={(e) =>
                      setDraft({ ...draft, tradeChannel: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Description</Label>
                <Textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-2 rounded-xl border bg-muted/20 p-3.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold uppercase">
                    Wholesale Specifications
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() =>
                      setDraft({ ...draft, specs: [...draft.specs, ""] })
                    }
                  >
                    <PlusIcon className="size-3" />
                    Add Spec
                  </Button>
                </div>
                {draft.specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Input
                      className="h-8 text-xs"
                      value={spec}
                      placeholder="Enter bullet specification"
                      onChange={(e) => {
                        const next = [...draft.specs]
                        next[idx] = e.target.value
                        setDraft({ ...draft, specs: next })
                      }}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          specs: draft.specs.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <Trash2Icon className="size-3.5 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Checkbox
                  id="prod-age-restricted"
                  checked={Boolean(draft.ageRestricted)}
                  onCheckedChange={(checked) =>
                    setDraft({ ...draft, ageRestricted: Boolean(checked) })
                  }
                />
                <Label
                  htmlFor="prod-age-restricted"
                  className="cursor-pointer text-sm font-normal"
                >
                  Mark as 18+ Regulated / Age-Verified Trade Line
                </Label>
              </div>
            </div>
          </ScrollArea>

          <SheetFooter className="border-t bg-muted/20 px-6 py-4">
            {error && (
              <p className="mb-2 w-full text-xs font-medium text-destructive">
                {error}
              </p>
            )}
            <div className="flex w-full items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!dbConnected || saving}>
                {saving ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  <SaveIcon className="size-4" />
                )}
                {isNew ? "Publish Product" : "Save Changes"}
              </Button>
            </div>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
