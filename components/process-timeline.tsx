"use client"

import { useEffect, useRef, useState } from "react"
import { Lightbulb, Search, Settings, Sparkles } from "lucide-react"

const STAGES = [
  { title: "Identify the problem", text: "Understanding the problem before writing code.", icon: Search, motion: "scan" },
  { title: "Create the solution", text: "Designing the right solution.", icon: Lightbulb, motion: "glow" },
  { title: "Build", text: "Developing it with the right tools and architecture.", icon: Settings, motion: "turn" },
  { title: "Implement it", text: "Delivering with simplicity, reliability and purpose.", icon: Sparkles, motion: "shine" },
]

export function ProcessTimeline({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLOListElement>(null)
  // 0–3: the bar is heading out from that point. 3: all lit. 4: final sparkle. -1: reset.
  const [step, setStep] = useState(-1)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // One loop: the bar fills in 2.25s, a short sparkle follows, then it repeats.
  useEffect(() => {
    if (!inView) {
      setStep(-1)
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(3)
      return
    }
    const times = [50, 800, 1550, 2300, 2750] // start of steps 0, 1, 2, 3, 4
    let timers: number[] = []
    const run = () => {
      setStep(-1)
      timers = times.map((time, n) => window.setTimeout(() => setStep(n), time))
      timers.push(window.setTimeout(run, 3500))
    }
    run()
    return () => timers.forEach(window.clearTimeout)
  }, [inView])

  return (
    <section
      aria-label="How I work"
      className={compact ? "hero-process" : "process-section relative py-16 md:py-24"}
    >
      <h2
        className={`display mx-auto max-w-6xl px-5 md:px-8 ${compact ? "mb-3 text-2xl" : "mb-8 text-balance text-4xl md:mb-12 md:text-6xl"}`}
      >
        What I do
      </h2>
      <ol ref={ref} className="stages mx-auto grid w-full max-w-6xl px-5 md:grid-cols-4 md:px-8" data-step={step}>
        {STAGES.map(({ title, text, icon: Icon, motion }, i) => (
          <li key={title} className="stage" data-on={step >= i}>
            <span aria-hidden="true" className="stage-point">✦</span>
            {i < STAGES.length - 1 ? <span aria-hidden="true" className="stage-bar" /> : null}
            <Icon aria-hidden="true" strokeWidth={0.8} className={`stage-icon stage-${motion}`} />
            <p className="eyebrow text-[13px]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-3 text-balance text-2xl lg:text-3xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
        {step === 4 ? (
          <li aria-hidden="true" className="stages-spark">
            {Array.from({ length: 12 }, (_, n) => (
              <span key={n} style={{ left: `${(n * 37) % 97}%`, top: `${(n * 53) % 89}%` }}>✦</span>
            ))}
          </li>
        ) : null}
      </ol>
    </section>
  )
}