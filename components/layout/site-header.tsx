"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRightIcon, MenuIcon } from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteHeader({ settings, pages }: SiteHeaderProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const ctaHref = settings.branding.headerCtaHref || "/trade-enquiry"
  const ctaVisible =
    Boolean(settings.branding.headerCtaLabel?.trim()) &&
    (ctaHref === "/" || visiblePages.some((p) => p.slug === ctaHref) || !ctaHref.startsWith("/"))

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="site-container flex h-22 items-center justify-between gap-4">
        <BrandLogo
          name={settings.name}
          logoLightUrl={settings.branding.logoLightUrl}
          logoDarkUrl={settings.branding.logoDarkUrl}
        />

        {/* Centered Pill-Tray Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border bg-sage-surface/75 p-1.5 lg:flex"
        >
          {visiblePages
            .filter((item) => item.slug !== ctaHref)
            .map((item) => {
              const isActive =
                item.slug === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.slug)

              return (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-all xl:px-4 xl:text-sm",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-foreground/75 hover:bg-background/80 hover:text-foreground"
                  )}
                >
                  {item.navLabel}
                </Link>
              )
            })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {ctaVisible && (
            <Button
              variant="harvest"
              size="default"
              className="hidden rounded-full px-5 font-semibold sm:inline-flex"
              render={<Link href={ctaHref} />}
              nativeButton={false}
            >
              {settings.branding.headerCtaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          )}

          {/* Mobile Drawer */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader className="text-left">
                <SheetTitle>{settings.name}</SheetTitle>
                <SheetDescription>
                  {settings.tagline} ({settings.address.postcode})
                </SheetDescription>
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1.5 px-4 py-4"
              >
                {visiblePages.map((item) => {
                  const isActive =
                    item.slug === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.slug)

                  return (
                    <SheetClose
                      key={item.slug}
                      render={
                        <Link
                          href={item.slug}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-muted"
                          )}
                        />
                      }
                    >
                      <span>{item.navLabel}</span>
                      <ArrowUpRightIcon className="size-4 opacity-70" />
                    </SheetClose>
                  )
                })}
              </nav>
              <div className="mt-auto border-t p-4 text-xs text-muted-foreground">
                <p className="font-mono font-semibold text-foreground">
                  Co. No. {settings.companyNumber} · SIC {settings.sicCode}
                </p>
                <p className="mt-1">{settings.address.full}</p>
                {settings.contact.email && (
                  <p className="mt-1">{settings.contact.email}</p>
                )}
                {settings.contact.phone && (
                  <p className="mt-0.5">{settings.contact.phone}</p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
