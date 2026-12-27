import Link from "next/link"

import { Hero } from "@/components/cover/hero"
import { Brand } from "@/components/docs/brand"
import { Search } from "@/components/docs/search"
import { ThemeToggle } from "@/components/docs/theme-toggle"
import { searchIndex } from "@/lib/search-index"
import "@/components/cover/cover.css"

const SECTIONS = [
  ["Get Started", "/overview"],
  ["Foundations", "/foundations/color"],
  ["Components", "/components"],
  ["Assets", "/assets/logos"],
  ["Resources", "/resources/export"],
]

export default function Home() {
  return (
    <div className="hds-cover">
      <header className="top">
        <Link className="brandmark" href="/">
          <Brand onDark />
        </Link>
        <nav className="tabs" aria-label="Sections">
          {SECTIONS.map(([title, href]) => (
            <Link key={href} href={href}>{title}</Link>
          ))}
        </nav>
        <div className="tools">
          <Search entries={searchIndex()} />
          <ThemeToggle />
        </div>
      </header>
      <Hero mark="/logos/icon-logo-color-blue.svg" />
      <footer className="cfoot">
        <span>A working reference compiled from the Houdini Figma files. Not an official Ajaib publication.</span>
        <span>© 2026 This live document built by Adri · <a href="https://adrixdesign.com" className="underline underline-offset-2 hover:text-white">adrixdesign.com</a></span>
      </footer>
    </div>
  )
}
