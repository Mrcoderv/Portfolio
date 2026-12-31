"use client"

import { useEffect, useRef, useState } from "react"
import { Lightbulb, Search, Settings, Sparkles } from "lucide-react"

const STAGES = [
  { title: "Identify the problem", text: "Understanding the problem before writing code.", icon: Search, motion: "scan" },
  { title: "Create the solution", text: "Designing the right solution.", icon: Lightbulb, motion: "glow" },
  { title: "Build", text: "Developing it with the right tools and architecture.", icon: Settings, motion: "turn" },
  { title: "Implement it", text: "Delivering with simplicity, reliability and purpose.", icon: Sparkles, motion: "shine" },
]

export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Step through the stages while on screen; a hovering mouse holds its stage.
  useEffect(() => {
    if (!inView || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setActive((n) => (n + 1) % STAGES.length), 3200)
    return () => window.clearInterval(timer)
  }, [inView, held])

  return (
    <section aria-label="How I work" className="relative py-16 md:py-24">
      <h2 className="display mx-auto mb-8 max-w-6xl px-5 text-balance text-4xl md:mb-12 md:px-8 md:text-6xl">
        What I do
      </h2>
      <ol ref={ref} className="mx-auto grid w-full max-w-6xl px-5 md:grid-cols-4 md:px-8" onMouseLeave={() => setHeld(false)}>
        {STAGES.map(({ title, text, icon: Icon, motion }, i) => (
          <li
            key={title}
            className="stage"
            data-on={inView && active === i}
            onMouseEnter={() => {
              setActive(i)
              setHeld(true)
            }}
          >
            <Icon aria-hidden="true" strokeWidth={0.8} className={`stage-icon stage-${motion}`} />
            <p className="eyebrow text-[13px]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-3 text-balance text-2xl lg:text-3xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}