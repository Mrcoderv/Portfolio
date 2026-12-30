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

export function SkillsBoard({ categories }: { categories: SkillCategory[] }) {
  const [sortBy, setSortBy] = useState<"name" | "level">("name")
  const [visible, setVisible] = useState<Record<number, boolean>>({})
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const cards = cardRefs.current.filter((card): card is HTMLDivElement => Boolean(card))
    if (cards.length === 0) return

    if (typeof IntersectionObserver === "undefined") {
      setVisible(Object.fromEntries(cards.map((_, index) => [index, true])))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number((entry.target as HTMLElement).dataset.index)
          setVisible((previous) => (previous[index] ? previous : { ...previous, [index]: true }))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  const sorted = categories.map((category) => ({
    ...category,
    skills: [...category.skills].sort((a, b) =>
      sortBy === "level" ? b.level - a.level : a.name.localeCompare(b.name),
    ),
  }))

  return (
    <div className="mt-10 md:mt-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="eyebrow">{categories.reduce((total, category) => total + category.skills.length, 0)} tracked skills</p>
        <div
          role="group"
          aria-label="Sort skills"
          className="glass-soft flex items-center gap-1 rounded-full p-1"
        >
          {(["name", "level"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={sortBy === option}
              onClick={() => setSortBy(option)}
              className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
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

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {sorted.map((category, cardIndex) => {
          const Icon = ICONS[category.icon] ?? Code
          const show = Boolean(visible[cardIndex])
          return (
            <div
              key={category.title}
              ref={(node) => {
                cardRefs.current[cardIndex] = node
              }}
              data-index={cardIndex}
              data-visible={show}
              className="skill-card glass rounded-[30px] p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-foreground/10">
                    <Icon aria-hidden="true" className="h-5 w-5 text-foreground" />
                  </span>
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
                  {String(cardIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-6 flex flex-col gap-5">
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
                      className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10"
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
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{skill.description}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
