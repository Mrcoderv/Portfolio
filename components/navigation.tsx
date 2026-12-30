"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Settings } from "lucide-react"
import { Dock } from "@/components/site/dock"

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()

  const scrollToSection = (sectionId: string) => {
    const element = pathname === "/" ? document.getElementById(sectionId) : null
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
        <nav
          aria-label="Main navigation"
          className="glass pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 sm:px-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="group flex items-center gap-2.5 text-left"
            aria-label="Raghav Panthi — back to top"
          >
            <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-foreground text-base leading-none text-background transition-transform duration-300 group-hover:-rotate-6">
              RP
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="display text-sm tracking-wide sm:text-base">Raghav Panthi</span>
              <span className="eyebrow mt-1 hidden text-[9px] sm:block">AI / ML Developer</span>
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 md:inline-flex">
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-foreground" />
              <span className="eyebrow text-[10px]">Open to work</span>
            </span>
            <Link
              href="/admin"
              aria-label="Admin"
              title="Admin"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors duration-200 hover:bg-foreground/10 hover:text-foreground"
            >
              <Settings aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      </header>

      <Dock onNavigate={scrollToSection} />
    </>
  )
}
