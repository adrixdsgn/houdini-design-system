import Link from "next/link"

import { Button } from "@/components/ui/button"
import { logos } from "@/lib/data"

export default function Home() {
  const mark = logos.find((l) => l.group === "Ajaib Logo" && l.name.startsWith("Icon Logo") && l.variant === "Color=White")

  return (
    <main className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#02225d] px-6 py-16 text-white sm:px-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#ffffff24_1.2px,transparent_1.8px)] bg-size-[28px_28px]"
      />
      <div className="relative max-w-3xl">
        {mark && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/logos/${mark.file}`} alt="Ajaib" className="mb-8 h-12 w-auto" />
        )}
        <h1 className="text-[clamp(3rem,9vw,7rem)] leading-[1.02] font-black tracking-tight">
          Houdini
          <br />
          Design <span className="text-[#6ea8ff]">System.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-[#c3c9da]">
          Color, type, spacing, components and logos in one place, so design and engineering build from the same source.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-11 rounded-full bg-white px-8 font-bold text-[#02225d] hover:bg-white/90">
            <Link href="/overview">Get started</Link>
          </Button>
          <Button asChild size="lg" variant="ghost" className="h-11 rounded-full border border-white/50 px-8 font-bold text-white hover:bg-white/10 hover:text-white">
            <Link href="/components">Browse components</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
