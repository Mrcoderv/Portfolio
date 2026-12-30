"use client"

import { useEffect, useState } from "react"

const SHOTS = [
  { src: "/media/hero-face-left.png", focus: "object-left" },
  { src: "/media/hero-face-right.png", focus: "object-right" },
] as const

const HOLD_MS = 5200
const LEAVE_MS = 620

type Phase = "entering" | "holding" | "leaving"

export function PortraitCycle({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>("entering")
  const [reduced, setReduced] = useState(false)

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
    <div className={`relative overflow-hidden ${className}`}>
      <img
        key={shot.src}
        src={shot.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`wipe-shot absolute inset-0 h-full w-full object-cover ${shot.focus} grayscale contrast-110`}
        data-phase={phase}
      />
    </div>
  )
}
