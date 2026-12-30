"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { BarChart3, Code, Database, Globe } from "lucide-react"

export interface Skill {
  name: string
  level: number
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
  const [sortBy, setSortBy] = useState<"name" | "level">("name")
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

  const sorted = categories.map((category) => ({
    ...category,
    skills: [...category.skills].sort((a, b) =>
      sortBy === "level" ? b.level - a.level : a.name.localeCompare(b.name),
    ),
  }))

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
          <span className="font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
            {String(cardIndex + 1).padStart(2, "0")}
          </span>
        </div>

        <ul className="mt-4 flex flex-col gap-4 md:mt-6 md:gap-5">
          {category.skills.map((skill, skillIndex) => (
            <li key={skill.name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{skill.level}%</span>
              </div>
              <div
                role="progressbar"
                aria-label={`${skill.name} proficiency`}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/10 md:mt-2"
              >
                <span
                  className="skill-bar block h-full rounded-full bg-foreground"
                  style={
                    {
                      "--bar-level": `${skill.level}%`,
                      transitionDelay: `${120 + skillIndex * 70}ms`,
                    } as CSSProperties
                  }
                />
              </div>
              {skill.description ? (
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{skill.description}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="mt-8 md:mt-14">
      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-4">
        <p className="eyebrow text-[10px] md:text-[11px]">
          {categories.reduce((total, category) => total + category.skills.length, 0)} tracked skills
        </p>
        <div
          role="group"
          aria-label="Sort skills"
          className="glass-soft grid grid-cols-2 items-center gap-1 rounded-full p-1 md:inline-flex"
        >
          {(["name", "level"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={sortBy === option}
              onClick={() => setSortBy(option)}
              className={`min-h-10 rounded-full px-3 py-2 text-center text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 md:px-4 md:tracking-[0.16em] ${
                sortBy === option
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sort by {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 lg:hidden">
        <div
          role="group"
          aria-label="Skill categories"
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
                  className={`font-mono text-[10px] ${isActive ? "text-background/70" : "text-muted-foreground/70"}`}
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
