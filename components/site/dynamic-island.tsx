"use client"

import { useEffect, useRef, useState } from "react"
import { Award, BookOpen, Briefcase, ChevronDown, Code, Download, FolderOpen, GraduationCap, Home, Mail, User } from "lucide-react"

const ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
]

export function DynamicIsland({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")
  const [progress, setProgress] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
      // The active section is the last one whose top has passed 40% of the screen.
      let current = "home"
      for (const { id } of ITEMS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    onNavigate(id)
  }
  const label = active === "home" ? "Raghav Panthi" : ITEMS.find((i) => i.id === active)?.label

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
      <nav ref={ref} aria-label="Main navigation" className="island pointer-events-auto" data-open={open}>
        <button
          ref={toggleRef}
          type="button"
          className="flex h-12 w-full items-center gap-3 rounded-full pl-1.5 pr-4 text-left"
          aria-expanded={open}
          aria-controls="island-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className="island-ring"
            style={{ background: `conic-gradient(var(--foreground) ${progress}%, var(--muted) 0)` }}
          >
            <span className="display flex h-full w-full items-center justify-center rounded-full text-[13px]">RP</span>
          </span>
          <span className="display min-w-0 flex-1 truncate text-[15px] tracking-wide">{label}</span>
          <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-foreground" />
          <span className="sr-only">Open to work. {open ? "Close" : "Open"} menu</span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>

        <div id="island-menu" className="island-body">
          <div className="min-h-0 overflow-hidden">
            <div className="max-h-[calc(100svh-6rem)] overflow-y-auto p-2.5 pt-1">
              <ul className="grid grid-cols-3 gap-1.5">
                {ITEMS.map(({ id, label, icon: Icon }) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => go(id)}
                      aria-current={active === id ? "location" : undefined}
                      className={`flex min-h-16 w-full flex-col items-center justify-center gap-1.5 rounded-2xl text-xs font-medium transition-colors ${
                        active === id ? "bg-primary text-primary-foreground" : "bg-white/[0.07] hover:bg-white/15"
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
              <a
                href="/cv/raghav_panthi_cv.pdf"
                download="Raghav_Vian_Panthi_CV.pdf"
                className="mt-2 flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 text-sm"
              >
                <Download aria-hidden="true" className="h-4 w-4" /> Download CV
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}