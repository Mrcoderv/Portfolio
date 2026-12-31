"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ProcessObject, type ObjectKind } from "@/components/process-objects"

const STAGES: { title: string; text: string; kind?: ObjectKind }[] = [
  { title: "Identify the problem", text: "Understanding the problem before writing code.", kind: "lens" as ObjectKind },
  { title: "Create the solution", text: "Designing the right solution.", kind: "bulb" as ObjectKind },
  { title: "Build", text: "Developing it with the right tools and architecture.", kind: "gear" as ObjectKind },
  { title: "Implement it", text: "Delivering with simplicity, reliability and purpose.", kind: "star" as ObjectKind },
  { title: "The happiness I get", text: "Seeing the work make a meaningful difference is the most rewarding part." },
]

export function ProcessTimeline({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLOListElement>(null)
  // 0–4: the bar is heading out from that point. 5: final sparkle. -1: reset.
  const [step, setStep] = useState(-1)
  const [inView, setInView] = useState(false)
  const [portalReady, setPortalReady] = useState(false)

  useEffect(() => setPortalReady(true), [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // The progress line moves through all five stages, then holds the completed state briefly.
  useEffect(() => {
    if (!inView) {
      setStep(-1)
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(STAGES.length - 1)
      return
    }
    const times = [50, 1000, 1950, 2900, 3850, 4800] // start of stages 0–4, then the completed state
    let timers: number[] = []
    const run = () => {
      setStep(-1)
      timers = times.map((time, n) => window.setTimeout(() => setStep(n), time))
      timers.push(window.setTimeout(run, 6400))
    }
    run()
    return () => timers.forEach(window.clearTimeout)
  }, [inView])

  return (
    <section
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--mx", ((event.clientX - bounds.left) / bounds.width - 0.5).toFixed(2))
        event.currentTarget.style.setProperty("--my", ((event.clientY - bounds.top) / bounds.height - 0.5).toFixed(2))
      }}
      aria-label="How I work"
      className={compact ? "hero-process" : "process-section relative py-16 md:py-24"}
    >
      <h2
        className={`display mx-auto max-w-6xl px-5 md:px-8 ${compact ? "mb-3 text-2xl" : "mb-8 text-balance text-4xl md:mb-12 md:text-6xl"}`}
      >
        What I do
      </h2>
      {portalReady && step === STAGES.length
        ? createPortal(
            <div className="meteor-shower" aria-hidden="true">
              {[
                ["14%", "4%"],
                ["38%", "16%"],
                ["72%", "8%"],
                ["92%", "28%"],
                ["54%", "42%"],
                ["84%", "61%"],
              ].map(([left, top], index) => (
                <span key={index} style={{ left, top, animationDelay: `${index * 110}ms` }} />
              ))}
            </div>,
            document.body,
          )
        : null}
      <ol ref={ref} className="stages mx-auto grid w-full max-w-6xl px-5 lg:grid-cols-5 md:px-8" data-step={step}>
        {STAGES.map(({ title, text, kind }, i) => (
          <li key={title} className="stage" data-on={step >= i} data-active={step === i}>
            {kind ? <ProcessObject kind={kind} /> : null}
            <span aria-hidden="true" className="stage-point">{i === STAGES.length - 1 ? "☄" : "✦"}</span>
            {i < STAGES.length - 1 ? <span aria-hidden="true" className="stage-bar" /> : null}
            <p className="eyebrow text-[13px]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mt-3 text-balance text-2xl lg:text-3xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
        {step === STAGES.length ? (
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