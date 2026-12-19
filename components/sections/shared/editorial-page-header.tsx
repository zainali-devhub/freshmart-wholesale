import Image from "next/image"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

interface QuickJumpLink {
  label: string
  href: string
}

interface EditorialPageHeaderProps {
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  imageCaption: string
  metaTag?: string
  jumpLinks?: QuickJumpLink[]
}

export function EditorialPageHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imageCaption,
  metaTag,
  jumpLinks,
}: EditorialPageHeaderProps) {
  return (
    <section className="border-b bg-sage-surface/60">
      <div className="site-container grid items-center gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Text */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRightIcon className="size-3.5" />
            <span className="font-medium text-foreground">
              {breadcrumbLabel}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="harvest" className="font-semibold">
              {eyebrow}
            </Badge>
            {metaTag && (
              <Badge variant="outline" className="bg-card font-mono text-xs">
                {metaTag}
              </Badge>
            )}
          </div>

          <h1 className="type-h1 text-balance text-foreground">{title}</h1>

          <p className="type-lead max-w-2xl text-muted-foreground">
            {description}
          </p>

          {jumpLinks && jumpLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {jumpLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right Crisp Un-dimmed Photo Frame */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border bg-card p-2 shadow-sm">
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-muted">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="px-3 pt-3 pb-1 font-mono text-[11px] text-muted-foreground uppercase">
              {imageCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
