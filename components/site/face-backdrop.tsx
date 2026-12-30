"use client"

import { useEffect, useRef, useState } from "react"

const SHOTS = [
  { src: "/media/hero-face-left.png", side: "left" },
  { src: "/media/hero-face-right.png", side: "right" },
] as const

const HOLD_MS = 6400
const LEAVE_MS = 680

type Phase = "entering" | "holding" | "leaving"

export function FaceBackdrop() {
  const ref = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>("entering")
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    const update = () => {
      raf = 0
      const viewport = window.innerHeight
      const max = document.documentElement.scrollHeight - viewport
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const fadeIn = Math.min(1, Math.max(0, (window.scrollY - viewport * 0.75) / (viewport * 0.5)))
      el.style.opacity = String(fadeIn)
      el.style.setProperty("--ambient-p", progress.toFixed(4))
    }
    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize)
    return () => {
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true)
      setPhase("holding")
    }
  }, [])

  useEffect(() => {
    if (reduced) return

    if (phase === "entering") {
      let second = 0
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => setPhase("holding"))
      })
      return () => {
        cancelAnimationFrame(first)
        cancelAnimationFrame(second)
      }
    }

    if (phase === "holding") {
      const timer = window.setTimeout(() => setPhase("leaving"), HOLD_MS)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SHOTS.length)
      setPhase("entering")
    }, LEAVE_MS)
    return () => window.clearTimeout(timer)
  }, [phase, reduced])

  const shot = SHOTS[index]

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      style={{ opacity: 0, transition: "opacity 600ms ease" }}
    >
      <div className={`ambient-rail ambient-rail-${shot.side}`}>
        <img
          key={shot.src}
          src={shot.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="ambient-shot wipe-shot"
          data-phase={phase}
        />
      </div>
    </div>
  )
}
