"use client"

import { usePathname, useRouter } from "next/navigation"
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
          className="glass pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5"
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
              <span className="eyebrow mt-1 hidden text-[11px] sm:block">AI / ML Developer</span>
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 sm:gap-2 md:px-3"
            >
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
              <span className="eyebrow text-[11px] tracking-[0.16em] md:text-[12px] md:tracking-[0.32em]">
                Open<span className="hidden min-[380px]:inline"> to work</span>
              </span>
            </span>
          </div>
        </nav>
      </header>

      <Dock onNavigate={scrollToSection} />
    </>
  )
}
