import type { Metadata } from "next"
import { Lato } from "next/font/google"
import { ThemeProvider } from "next-themes"

import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import "./globals.css"

const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700", "900"] })

export const metadata: Metadata = {
  title: { default: "Houdini Design System", template: "%s · Houdini" },
  description: "Source of truth for Houdini color, type, spacing, components and logos.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
