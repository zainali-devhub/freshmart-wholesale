import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface BrandLogoProps {
  inverted?: boolean
  className?: string
  name?: string
  logoLightUrl?: string
  logoDarkUrl?: string
}

export function BrandLogo({
  inverted = false,
  className,
  name = "FRESHMARTWHOLESALE LTD",
  logoLightUrl = "/images/logo-light.png",
  logoDarkUrl = "/images/logo-dark.png",
}: BrandLogoProps) {
  const lightSrc = logoLightUrl || "/images/logo-light.png"
  const darkSrc = logoDarkUrl || lightSrc || "/images/logo-dark.png"

  return (
    <Link
      href="/"
      aria-label={`${name} Home`}
      className={cn(
        "group inline-flex shrink-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {inverted ? (
        <Image
          src={darkSrc}
          alt={name}
          width={816}
          height={263}
          priority
          className="h-11 w-auto object-contain sm:h-12 lg:h-14"
        />
      ) : (
        <>
          <Image
            src={lightSrc}
            alt={name}
            width={816}
            height={262}
            priority
            className="h-11 w-auto object-contain sm:h-12 lg:h-14 dark:hidden"
          />
          <Image
            src={darkSrc}
            alt={name}
            width={816}
            height={263}
            priority
            className="hidden h-11 w-auto object-contain sm:h-12 lg:h-14 dark:block"
          />
        </>
      )}
    </Link>
  )
}
