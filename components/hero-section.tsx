"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Download, Mail } from "lucide-react"
import { useLenis } from "lenis/react"
import { ProcessTimeline } from "@/components/process-timeline"
import { Button } from "@/components/ui/button"

const panels = [
  {
    kicker: "Hello, I'm",
    title: "Raghav Vian Panthi",
    role: "Full Stack Developer | Backend Engineering | Go | Python | AI/ML",
    note: "I build software that turns real-world problems into practical, reliable solutions. My work spans backend engineering, full-stack application development, and AI/ML, with a growing focus on Go and scalable backend systems.",
  },
  {
    kicker: "Currently",
    title: "Full Stack Intern",
    sub: "@ AsterGaze Technologies",
    note: "Contributing to software development and backend engineering. I also collaborate on international projects, exploring data science, machine learning, and technology-driven solutions. Based in: Kathmandu, Nepal",
  },
]

const SHOTS = [
  { src: "/media/hero-face-left.png", alt: "Black and white portrait of Raghav Vian Panthi" },
  { src: "/media/hero-face-right.png", alt: "Black and white close-up portrait of Raghav Vian Panthi" },
] as const

const LEAVE_MS = 620

type ShotPhase = "entering" | "holding" | "leaving"

type SocialLink = { platform: string; url: string }

export function HeroSection() {
  const lenis = useLenis()
  const ref = useRef<HTMLElement>(null)
  const stageRef = useRef(0)
  const [stage, setStage] = useState(0)
  const [shot, setShot] = useState(0)
  const [shotPhase, setShotPhase] = useState<ShotPhase>("entering")
  const [links, setLinks] = useState<SocialLink[]>([])
  const [cvUrl, setCvUrl] = useState("")

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (!element) return
    if (lenis) lenis.scrollTo(element)
    else element.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    fetch("/api/portfolio-data")
      .then((response) => response.json())
      .then((data) => {
        setLinks(data.socialLinks || [])
        setCvUrl(data.cvUrl || "")
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    const update = () => {
      raf = 0
      const { top, height } = el.getBoundingClientRect()
      const range = height - window.innerHeight
      const progress = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0
      el.style.setProperty("--p", progress.toFixed(4))
      const nextStage = progress < 0.5 ? 0 : 1
      stageRef.current = nextStage
      setStage(nextStage)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // The mounted photo plays its enter transition, then settles into "holding".
  useEffect(() => {
    if (shotPhase !== "entering") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShotPhase("holding")
      return
    }
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setShotPhase("holding"))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [shotPhase])

  // Scroll crossed into the other stage: finish the current photo's exit first.
  useEffect(() => {
    if (shotPhase !== "holding" || stage === shot) return
    setShotPhase("leaving")
  }, [stage, shot, shotPhase])

  // Only once the outgoing photo is fully gone does the next one mount.
  useEffect(() => {
    if (shotPhase !== "leaving") return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(() => {
      const next = stageRef.current
      if (next !== shot) setShot(next)
      setShotPhase("entering")
    }, reduced ? 0 : LEAVE_MS)
    return () => window.clearTimeout(timer)
  }, [shotPhase, shot])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    let current = 0
    let target = 0

    const tick = () => {
      current += (target - current) * 0.08
      el.style.setProperty("--px", current.toFixed(2))
      if (Math.abs(target - current) > 0.05) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -240 || rect.top > window.innerHeight) return
      target = ((event.clientX - rect.left) / rect.width - 0.5) * 34
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      target = 0
      if (!raf) raf = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="home" ref={ref} className="relative h-[230vh] text-foreground md:h-[280vh]">
      <div className="face-stage" data-stage={stage}>
        <div className="hero-wordmark" aria-hidden="true">
          <span className="text-outline-faint px-4 text-center">Raghav</span>
          <span className="text-outline-faint px-4 text-center">Panthi</span>
        </div>

        <span className="hero-spotlight hero-spotlight-0" data-on={shot === 0} aria-hidden="true" />
        <span className="hero-spotlight hero-spotlight-1" data-on={shot === 1} aria-hidden="true" />

        <div className="hero-portrait">
          <div className="hero-portrait-inner">
            <img
              key={shot}
              src={SHOTS[shot].src}
              alt={SHOTS[shot].alt}
              className={`hero-shot hero-shot-${shot} wipe-shot`}
              data-phase={shotPhase}
              decoding="async"
              fetchPriority={shot === 0 ? "high" : "low"}
            />
          </div>
        </div>

        <div className="hero-vignette" aria-hidden="true" />

        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 md:flex hero-scroll">
          <span className="eyebrow text-[13px]">Scroll</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground/30 pt-1.5">
            <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-foreground" />
          </span>
        </div>

        <ProcessTimeline compact />

        {panels.map((panel, index) => (
          <div key={panel.title} className={`face-panel face-panel-${index} glass`} data-on={stage === index}>
            <p className="eyebrow text-[13px] md:text-[13px]">{panel.kicker}</p>
            {index === 0 ? (
              <h1 className="display mt-2.5 text-balance text-[clamp(1.95rem,10.2vw,4.6rem)] md:mt-4 md:text-[clamp(2.4rem,5.2vw,4.6rem)]">
                {panel.title}
              </h1>
            ) : (
              <h2 className="display mt-2.5 text-balance text-[clamp(1.95rem,10.2vw,4.6rem)] md:mt-4 md:text-[clamp(2.4rem,5.2vw,4.6rem)]">
                {panel.title}
              </h2>
            )}
            {panel.role ? <p className="eyebrow mt-2 text-pretty text-[13px]">{panel.role}</p> : null}
            {panel.sub ? (
              <p className="mt-2 text-pretty text-base text-foreground md:mt-3 md:text-lg">{panel.sub}</p>
            ) : null}
            {panel.note ? (
              <p className="face-panel-note mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground md:mt-2 md:text-sm">
                {panel.note}
              </p>
            ) : null}

            {index === 0 ? (
              <div className="mt-3.5 md:mt-6">
                <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
                  <Button
                    size="lg"
                    className="h-11 rounded-full px-5 active:scale-[0.98] md:h-10 md:px-6"
                    onClick={() => scrollToSection("contact")}
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Contact Me
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 rounded-full border-foreground/25 bg-transparent px-5 md:h-10 md:px-6"
                    onClick={() => scrollToSection("projects")}
                  >
                    Explore Projects
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 rounded-full border-foreground/25 bg-transparent px-5 active:scale-[0.98] md:h-10 md:px-6"
                    asChild
                  >
                    <a href={cvUrl || "/cv/raghav_panthi_cv.pdf"} download="Raghav_Vian_Panthi_CV.pdf">
                      <Download aria-hidden="true" className="h-4 w-4" />
                      Download CV
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-3.5 md:mt-6">
                <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 rounded-full border-foreground/25 bg-transparent px-5 active:scale-[0.98] md:h-10 md:px-6"
                    onClick={() => scrollToSection("experience")}
                  >
                    View experience
                  </Button>
                  <Button
                    size="lg"
                    className="h-11 rounded-full px-5 active:scale-[0.98] md:h-10 md:px-6"
                    onClick={() => scrollToSection("projects")}
                  >
                    See projects
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {index === 0 && links.length > 0 ? (
              <div className="face-panel-socials mt-3 md:mt-5">
                <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0 text-sm text-muted-foreground md:gap-x-5 md:gap-y-2">
                  {links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-block py-1.5 transition-colors duration-200 hover:text-foreground md:py-0"
                      >
                        {link.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}
