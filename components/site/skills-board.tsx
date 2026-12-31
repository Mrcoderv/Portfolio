"use client"

import { useEffect, useRef, useState } from "react"
import { BarChart3, Code, Database, Globe } from "lucide-react"

export interface Skill {
  name: string
  description?: string
}

export interface SkillCategory {
  title: string
  icon: string
  skills: Skill[]
}

const ICONS: Record<string, typeof Code> = {
  Code,
  BarChart3,
  Globe,
  Database,
}

type BoardVariant = "desktop" | "mobile"

export function SkillsBoard({ categories }: { categories: SkillCategory[] }) {
  const [visible, setVisible] = useState<Record<string, boolean>>({})
  const [activeTitle, setActiveTitle] = useState(categories[0]?.title ?? "")
  const cardRefs = useRef(new Map<string, HTMLDivElement>())

  useEffect(() => {
    const nodes = Array.from(cardRefs.current.values())
    if (nodes.length === 0) return

    if (typeof IntersectionObserver === "undefined") {
      setVisible(Object.fromEntries(nodes.map((node) => [node.dataset.cardKey ?? "", true])))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const key = (entry.target as HTMLElement).dataset.cardKey
          if (!key) return
          setVisible((previous) => (previous[key] ? previous : { ...previous, [key]: true }))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const sorted = categories

  const renderCard = (category: SkillCategory, cardIndex: number, variant: BoardVariant) => {
    const Icon = ICONS[category.icon] ?? Code
    const key = `${variant}-${category.title}`
    const show = Boolean(visible[key])

    return (
      <div
        key={key}
        ref={(node) => {
          if (node) cardRefs.current.set(key, node)
          else cardRefs.current.delete(key)
        }}
        data-card-key={key}
        data-visible={show}
        className="skill-card glass rounded-[24px] p-5 md:rounded-[30px] md:p-7"
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2.5 text-base font-semibold md:gap-3 md:text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground/10 md:h-10 md:w-10 md:rounded-2xl">
              <Icon aria-hidden="true" className="h-[18px] w-[18px] text-foreground md:h-5 md:w-5" />
            </span>
            {category.title}
          </h3>
          <span className="font-mono text-[13px] tracking-[0.24em] text-muted-foreground">
            {String(cardIndex + 1).padStart(2, "0")}
          </span>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2 md:mt-6">
          {category.skills.map((skill) => (
            <li key={skill.name} className="rounded-full border border-border bg-foreground/5 px-3.5 py-1.5 text-sm font-medium">
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="mt-8 md:mt-14">
      <div className="mt-5 lg:hidden">
        <div
          role="group"
          aria-label="Skill categories"
          data-lenis-prevent
          className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1.5"
        >
          {sorted.map((category, index) => {
            const Icon = ICONS[category.icon] ?? Code
            const isActive = activeTitle === category.title
            return (
              <button
                key={category.title}
                type="button"
                aria-pressed={isActive}
                aria-controls={`skills-panel-${index}`}
                onClick={() => setActiveTitle(category.title)}
                className={`inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors duration-300 ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background/50 text-muted-foreground backdrop-blur active:bg-foreground/10"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {category.title}
                <span
                  className={`font-mono text-[13px] ${isActive ? "text-background/70" : "text-muted-foreground"}`}
                >
                  {category.skills.length}
                </span>
              </button>
            )
          })}
        </div>

        {sorted.map((category, cardIndex) => (
          <div
            key={category.title}
            id={`skills-panel-${cardIndex}`}
            hidden={activeTitle !== category.title}
            className="mt-4"
          >
            {renderCard(category, cardIndex, "mobile")}
          </div>
        ))}
      </div>

      <div className="mt-6 hidden gap-5 lg:grid lg:grid-cols-2">
        {sorted.map((category, cardIndex) => renderCard(category, cardIndex, "desktop"))}
      </div>
    </div>
  )
}
