"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Award,
  BookOpen,
  Briefcase,
  Code,
  FolderOpen,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Settings,
  User,
  X,
  type LucideIcon,
} from "lucide-react"

const dockItems: Array<{ label: string; sectionId: string; icon: LucideIcon }> = [
  { label: "Home", sectionId: "home", icon: Home },
  { label: "Experience", sectionId: "experience", icon: Briefcase },
  { label: "About", sectionId: "about", icon: User },
  { label: "Skills", sectionId: "skills", icon: Code },
  { label: "Education", sectionId: "education", icon: GraduationCap },
  { label: "Projects", sectionId: "projects", icon: FolderOpen },
  { label: "Blog", sectionId: "blog", icon: BookOpen },
  { label: "Certificates", sectionId: "certificates", icon: Award },
  { label: "Contact", sectionId: "contact", icon: Mail },
]

export function DockView({ onNavigate }: { onNavigate: (sectionId: string) => void }) {
  return (
    <div
      role="group"
      aria-label="Section navigation"
      className="hidden items-center gap-1 rounded-2xl border border-white/10 bg-black/20 p-1.5 shadow-inner shadow-white/5 md:flex"
    >
      {dockItems.map(({ label, sectionId, icon: Icon }) => (
        <button
          key={sectionId}
          type="button"
          onClick={() => onNavigate(sectionId)}
          aria-label={label}
          title={label}
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-white/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon aria-hidden="true" className="h-5 w-5" />
          <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/80 px-2 py-1 text-xs text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {label}
          </span>
        </button>
      ))}
    </div>
  )
}

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const scrollToSection = (sectionId: string) => {
    const element = pathname === "/" ? document.getElementById(sectionId) : null
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/#${sectionId}`)
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      aria-label="Main navigation"
      className="glass fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 rounded-2xl"
    >
      <div className="px-3 sm:px-4">
        <div className="flex min-h-14 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="shrink-0 text-lg font-bold text-primary sm:text-xl"
          >
            Raghav Panthi
          </button>

          <DockView onNavigate={scrollToSection} />

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/admin"
              className="hidden h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground md:inline-flex"
              aria-label="Admin"
              title="Admin"
            >
              <Settings aria-hidden="true" className="h-5 w-5" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-border/70 pb-3 pt-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {dockItems.map(({ label, sectionId, icon: Icon }) => (
                <button
                  key={sectionId}
                  type="button"
                  onClick={() => scrollToSection(sectionId)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-white/10"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                  {label}
                </button>
              ))}
              <Link href="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-white/10">
                <Settings aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
