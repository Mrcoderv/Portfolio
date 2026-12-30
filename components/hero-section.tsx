"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const panels = [
  { title: "Raghav Vian Panthi", sub: "Developer and BCA student at Pokhara University", text: "Scroll to see where I work now." },
  { title: "Full Stack Developer", sub: "AsterGaze Technologies, since Sep 2026", text: "Hybrid role in Kathmandu, working with Go." },
]

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(0)
  const [links, setLinks] = useState<Array<{ platform: string; url: string }>>([])
  const [cvUrl, setCvUrl] = useState("")

  useEffect(() => {
    fetch("/api/portfolio-data")
      .then((r) => r.json())
      .then((d) => {
        setLinks(d.socialLinks || [])
        setCvUrl(d.cvUrl || "")
      })
      .catch(() => {})

    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const { top, height } = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -top / (height - window.innerHeight)))
      el.style.setProperty("--p", String(p))
      setStage(p < 0.5 ? 0 : 1)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section id="home" ref={ref} className="dark relative h-[260vh] bg-black text-foreground">
      <div className="face-stage" data-stage={stage}>
        <img src="/media/hero-face-left.png" alt="Raghav Vian Panthi" className="face face-l" />
        <img src="/media/hero-face-right.png" alt="" className="face face-r" />

        {panels.map((p, i) => (
          <div key={p.title} className={`face-panel face-panel-${i} glass`} data-on={stage === i}>
            {i === 0 ? (
              <h1 className="text-3xl md:text-5xl font-bold">{p.title}</h1>
            ) : (
              <h2 className="text-3xl md:text-5xl font-bold">{p.title}</h2>
            )}
            <p className="text-lg mt-2">{p.sub}</p>
            <p className="text-muted-foreground mt-2">{p.text}</p>
            <div className="flex flex-wrap gap-3 mt-5 justify-center">
              <Button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Contact me
              </Button>
              <Button variant="outline" asChild>
                <a href={cvUrl || "/cv/raghav_panthi_cv.pdf"} download="Raghav_Vian_Panthi_CV.pdf">Download CV</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 mt-4 justify-center text-sm">
              {links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {l.platform}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
