import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, LeafIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <main className="section-pad flex flex-1 items-center justify-center bg-background">
      <div className="site-container flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-sage-surface text-primary">
          <LeafIcon className="size-7" />
        </div>
        <Badge variant="outline" className="font-mono">
          404 · Page Not Found
        </Badge>
        <h1 className="type-h1 text-foreground">
          This Wholesale Page Could Not Be Located.
        </h1>
        <p className="type-lead text-muted-foreground">
          The page you requested may have moved or does not exist. Return to
          our homepage or browse our wholesale range.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            variant="default"
            size="lg"
            className="rounded-full"
            render={<Link href="/" />}
            nativeButton={false}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to Home
          </Button>
          <Button
            variant="harvest"
            size="lg"
            className="rounded-full font-semibold"
            render={<Link href="/products" />}
            nativeButton={false}
          >
            Browse Wholesale Products
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </main>
  )
}
