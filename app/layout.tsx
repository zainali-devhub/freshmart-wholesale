import type { Metadata } from "next"
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google"

import { SiteChrome } from "@/components/layout/site-chrome"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { getCmsSnapshot } from "@/lib/cms/db"
import { cn } from "@/lib/utils"

import "./globals.css"

export const revalidate = 3600

const fontSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const fontHeading = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
})

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsSnapshot()
  return {
    title: {
      default: `${settings.name} | UK Food, Beverage & Trade Wholesale`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "UK Food Wholesale",
      "Willenhall Wholesale Supplier",
      "West Midlands Cash and Carry",
      "Hospitality Food Supply",
      "Beverage Wholesale UK",
      settings.name,
    ],
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { settings, pages } = await getCmsSnapshot()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable,
        "font-sans"
      )}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground selection:bg-harvest/30 selection:text-foreground">
        <ThemeProvider defaultTheme="light">
          <SiteChrome
            header={<SiteHeader settings={settings} pages={pages} />}
            footer={<SiteFooter settings={settings} pages={pages} />}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
