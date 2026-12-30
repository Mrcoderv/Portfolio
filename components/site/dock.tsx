"use client"

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronUp,
  Code,
  FolderOpen,
  GraduationCap,
  Home,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react"

export type DockItem = {
  id: string
  label: string
  icon: LucideIcon
}

export const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
]

const SECTION_IDS = DOCK_ITEMS.map((item) => item.id)
const COMPACT_DOCK_IDS = new Set(["home", "about", "projects", "contact"])

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: [0, 0.2, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

type DockButtonProps = {
  item: DockItem
  active: boolean
  expanded: boolean
  showLabel: boolean
  mouseX: MotionValue<number>
  reduceMotion: boolean | null
  onSelect: (id: string) => void
}

function DockButton({ item, active, expanded, showLabel, mouseX, reduceMotion, onSelect }: DockButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const Icon = item.icon

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds) return 9999
    return value - bounds.x - bounds.width / 2
  })
  const scaleTarget = useTransform(distance, [-140, 0, 140], [1, 1.5, 1])
  const scale = useSpring(scaleTarget, { stiffness: 420, damping: 26, mass: 0.55 })

  return (
    <div ref={ref} className="group relative flex flex-col items-center">
      <motion.button
        type="button"
        onClick={() => onSelect(item.id)}
        aria-label={item.label}
        aria-current={active ? "location" : undefined}
        style={reduceMotion ? undefined : { scale, transformOrigin: "50% 100%" }}
        className={`relative flex h-10 w-10 items-center justify-center rounded-2xl transition-colors duration-300 sm:h-11 sm:w-11 ${
          active
            ? "bg-foreground text-background"
            : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
        }`}
      >
        <Icon aria-hidden="true" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
        <span
          aria-hidden="true"
          className={`absolute -bottom-[7px] h-[3px] w-[3px] rounded-full bg-foreground transition-opacity duration-300 ${
            active && !showLabel ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.button>

      <AnimatePresence initial={false}>
        {showLabel ? (
          <motion.span
            key="label"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden pt-1.5"
          >
            <span
              className={`block text-center text-[9px] font-medium uppercase tracking-[0.16em] ${
                active ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>

      {!expanded ? (
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground opacity-0 shadow-xl transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {item.label}
        </span>
      ) : null}
    </div>
  )
}

export function Dock({ onNavigate }: { onNavigate: (sectionId: string) => void }) {
  const active = useActiveSection(SECTION_IDS)
  const reduceMotion = useReducedMotion()
  const navRef = useRef<HTMLElement>(null)
  const mouseX = useMotionValue(Infinity)

  const [hovering, setHovering] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)")
    const sync = () => setCompact(query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!pinned) return

    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && event.target instanceof Node && !navRef.current.contains(event.target)) {
        setPinned(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(false)
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [pinned])

  const expanded = pinned || (!compact && hovering)
  const visibleItems = compact ? DOCK_ITEMS.filter((item) => COMPACT_DOCK_IDS.has(item.id)) : DOCK_ITEMS

  const handleSelect = (id: string) => {
    onNavigate(id)
    setPinned(false)
    setHovering(false)
    mouseX.set(Infinity)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return
    mouseX.set(event.clientX)
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-3 pb-[max(0.9rem,env(safe-area-inset-bottom))]">
      <motion.nav
        ref={navRef}
        aria-label="Section dock"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => {
          setHovering(false)
          mouseX.set(Infinity)
        }}
        onPointerMove={handlePointerMove}
        initial={false}
        animate={{
          gap: expanded ? (compact ? 7 : 12) : compact ? 4 : 6,
          paddingLeft: expanded ? 16 : 10,
          paddingRight: expanded ? 12 : 10,
          paddingTop: expanded ? 14 : 9,
          paddingBottom: expanded ? 10 : 9,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.7 }}
        className="dock-glass pointer-events-auto relative flex items-end rounded-[30px]"
      >
        <AnimatePresence>
          {compact && pinned ? (
            <motion.div
              key="dock-sheet"
              initial={{ opacity: 0, y: 18, scale: 0.94, x: "-50%" }}
              animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
              exit={{ opacity: 0, y: 14, scale: 0.96, x: "-50%" }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="dock-glass absolute bottom-full left-1/2 mb-3 w-[min(21rem,calc(100vw-2rem))] rounded-[28px] p-2.5"
            >
              <div className="grid grid-cols-3 gap-1.5">
                {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
                  const isActive = active === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelect(id)}
                      aria-label={label}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[64px] flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 transition-colors duration-200 ${
                        isActive
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em]">{label}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {visibleItems.map((item) => (
          <DockButton
            key={item.id}
            item={item}
            active={active === item.id}
            expanded={expanded}
            showLabel={expanded && !compact}
            mouseX={mouseX}
            reduceMotion={reduceMotion}
            onSelect={handleSelect}
          />
        ))}

        <span aria-hidden="true" className="mx-0.5 mb-2.5 h-7 w-px shrink-0 bg-foreground/15" />

        <motion.button
          type="button"
          onClick={() => setPinned((value) => !value)}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse section dock" : "Expand section dock"}
          className="relative flex h-10 w-7 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors duration-200 hover:text-foreground sm:h-11"
        >
          <motion.span
            className="flex"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <ChevronUp aria-hidden="true" className="h-4 w-4" />
          </motion.span>
        </motion.button>
      </motion.nav>
    </div>
  )
}
