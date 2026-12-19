"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowUpRightIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  Share2Icon,
} from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { CmsPageConfig, CmsSiteSettings } from "@/lib/cms/types"

interface SiteFooterProps {
  settings: CmsSiteSettings
  pages: CmsPageConfig[]
}

export function SiteFooter({ settings, pages }: SiteFooterProps) {
  const pathname = usePathname()

  if (pathname.startsWith("/admin")) {
    return null
  }

  const visiblePages = pages.filter((p) => p.visible)
  const visibleSocials = settings.socials.filter(
    (s) => s.visible && s.url?.trim()
  )
  const visibleFooterLinks = settings.footerLinks.filter(
    (l) => l.visible && l.label?.trim()
  )
  const footerCtaHref = settings.branding.footerCtaHref || "/trade-enquiry"

  return (
    <footer className="border-t border-white/10 bg-forest-deep text-forest-deep-foreground">
      <div className="site-container section-pad-sm flex flex-col gap-10">
        {/* Tier 1: Editorial Statement + Quick Trade CTA */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:p-8">
          <div className="flex flex-col gap-3">
            <BrandLogo
              inverted
              name={settings.name}
              logoLightUrl={settings.branding.logoLightUrl}
              logoDarkUrl={settings.branding.logoDarkUrl}
            />
            <p className="max-w-xl text-sm leading-relaxed text-forest-deep-foreground/80">
              {settings.branding.footerStatement}
            </p>
          </div>
          {settings.branding.footerCtaLabel && (
            <Button
              variant="harvest"
              size="lg"
              className="w-full shrink-0 rounded-full font-semibold md:w-auto"
              render={<Link href={footerCtaHref} />}
              nativeButton={false}
            >
              {settings.branding.footerCtaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          )}
        </div>

        {/* Tier 2: Clean 3-Column Index */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <span className="font-mono text-xs font-semibold tracking-wider text-harvest uppercase">
              Registered Wholesale Base
            </span>
            <p className="flex items-start gap-2.5 text-sm text-forest-deep-foreground/85">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-harvest" />
              <span>{settings.address.full}</span>
            </p>

            {(settings.contact.email || settings.contact.phone) && (
              <div className="flex flex-col gap-1.5 text-sm text-forest-deep-foreground/85">
                {settings.contact.email && (
                  <a
                    href={`mailto:${settings.contact.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-harvest"
                  >
                    <MailIcon className="size-4 shrink-0 text-harvest" />
                    <span>{settings.contact.email}</span>
                  </a>
                )}
                {settings.contact.phone && (
                  <a
                    href={`tel:${settings.contact.phone}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-harvest"
                  >
                    <PhoneIcon className="size-4 shrink-0 text-harvest" />
                    <span>{settings.contact.phone}</span>
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 font-mono text-forest-deep-foreground"
              >
                Co. No. {settings.companyNumber}
              </Badge>
              <Badge
                variant="outline"
                className="border-white/20 bg-white/5 font-mono text-forest-deep-foreground"
              >
                SIC {settings.sicCode}
              </Badge>
            </div>

            {visibleSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {visibleSocials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-forest-deep-foreground/90 transition-colors hover:border-harvest hover:text-harvest"
                  >
                    {soc.platform === "website" ? (
                      <GlobeIcon className="size-3.5" />
                    ) : (
                      <Share2Icon className="size-3.5" />
                    )}
                    <span className="capitalize">
                      {soc.label || soc.platform}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-harvest uppercase">
              Navigation
            </span>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-forest-deep-foreground/80 sm:grid-cols-1">
              {visiblePages.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.slug}
                    className="transition-colors hover:text-harvest"
                  >
                    {item.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="font-mono text-xs font-semibold tracking-wider text-harvest uppercase">
              {settings.footerLinksTitle || "Core Trade Categories"}
            </span>
            <ul className="flex flex-col gap-2 text-sm text-forest-deep-foreground/80">
              {visibleFooterLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-harvest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-white/12" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-forest-deep-foreground/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.name} ·{" "}
            {settings.branding.copyrightNote || "England & Wales"}
          </p>
          <p className="font-mono">
            SIC {settings.sicCode} — {settings.sicDescription}
          </p>
        </div>
      </div>
    </footer>
  )
}
