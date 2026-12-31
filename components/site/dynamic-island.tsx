"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Award, BookOpen, Briefcase, Code, Download, FolderOpen, GraduationCap, Home, Mail, User, X } from "lucide-react"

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

  // Show the full dock once when the site opens.
  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 300)
    return () => window.clearTimeout(timer)
  }, [])

  // Close back to the island 3 seconds after the last interaction, even if the pointer is resting on it.
  // Only keyboard focus holds it open, so keyboard users are not cut off.
  const [focused, setFocused] = useState(false)
  const [activity, setActivity] = useState(0)
  const poke = () => setActivity((n) => n + 1)

  useEffect(() => {
    if (!open || focused) return
    const timer = window.setTimeout(() => {
      if (ref.current?.contains(document.activeElement)) toggleRef.current?.focus({ preventScroll: true })
      setOpen(false)
    }, 3000)
    return () => window.clearTimeout(timer)
  }, [open, focused, activity])

  useEffect(() => {
    if (!open) setFocused(false)
  }, [open])

  const go = (id: string) => {
    onNavigate(id)
  }
  const label = active === "home" ? "Raghav Panthi" : ITEMS.find((i) => i.id === active)?.label

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
      <nav
        ref={ref}
        aria-label="Main navigation"
        className="island pointer-events-auto"
        data-open={open}
        onPointerMove={poke}
        onPointerDown={poke}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <button
          ref={toggleRef}
          type="button"
          className="flex h-11 shrink-0 items-center gap-3 rounded-full pr-2 text-left"
          aria-expanded={open}
          aria-controls="island-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="island-ring" style={{ background: `conic-gradient(#FFB547 ${progress}%, #213654 0)` }}>
            <span className="display flex h-full w-full items-center justify-center rounded-full text-[13px]">
              {open ? <X aria-hidden="true" className="h-4 w-4" /> : "RP"}
            </span>
          </span>
          <span className="island-name display w-32 truncate text-[15px] tracking-wide">{label}</span>
          {!open && <span aria-hidden="true" className="pulse-dot mr-2 h-2 w-2 rounded-full bg-[#5EE0C8]" />}
          <span className="sr-only">{open ? "Close" : "Open"} menu</span>
        </button>

        <div id="island-menu" className="island-body">
          <div className="dock" data-lenis-prevent onScroll={poke}>
            {ITEMS.map(({ id, label, icon: Icon }, i) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                aria-label={label}
                aria-current={active === id ? "location" : undefined}
                className="dock-item"
                style={{ "--i": i } as CSSProperties}
              >
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
            <a
              href="/cv/raghav_panthi_cv.pdf"
              download="Raghav_Vian_Panthi_CV.pdf"
              aria-label="Download CV"
              className="dock-item border border-white/20"
              style={{ "--i": ITEMS.length } as CSSProperties}
            >
              <Download aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span>CV</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}