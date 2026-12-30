"use client"

import { useState } from "react"
import { GraduationCap, Minus, Plus } from "lucide-react"
import { Reveal } from "@/components/site/reveal"

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  startYear: number
  endYear: number
  status: "pursuing" | "completed"
  gpa?: string
  description: string
}

export function EducationList({ education }: { education: Education[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(education[0]?.id ?? null)

  return (
    <div className="mt-8 flex flex-col gap-3.5 md:mt-16 md:gap-4">
      {education.map((edu, index) => {
        const open = expandedId === edu.id
        const contentId = `education-panel-${edu.id}`

        return (
          <Reveal key={edu.id} delay={index * 90}>
            <article
              className={`glass overflow-hidden rounded-[24px] transition-colors duration-500 md:rounded-[30px] ${open ? "border-foreground/25" : ""}`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(open ? null : edu.id)}
                aria-expanded={open}
                aria-controls={contentId}
                className="flex w-full items-center gap-3.5 rounded-[24px] p-4 text-left active:bg-foreground/[0.04] md:gap-6 md:rounded-[30px] md:p-7"
              >
                <span className="display shrink-0 text-3xl leading-none text-foreground/30 md:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="eyebrow text-[12px]">
                      {edu.startYear} — {edu.endYear}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium uppercase tracking-[0.14em] ${
                        edu.status === "pursuing"
                          ? "bg-foreground text-background"
                          : "border border-border text-muted-foreground"
                      }`}
                    >
                      {edu.status === "pursuing" ? "Pursuing" : "Completed"}
                    </span>
                  </span>
                  <span className="display mt-2 block text-balance text-xl md:text-3xl">{edu.degree}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {edu.school} · {edu.field}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300"
                >
                  {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <div
                id={contentId}
                className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-border px-4 py-4 md:px-7 md:py-5 md:pl-[5.75rem]">
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{edu.description}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                      <div>
                        <dt className="eyebrow text-[12px]">Field</dt>
                        <dd className="mt-1 text-sm font-medium">{edu.field}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-[12px]">Duration</dt>
                        <dd className="mt-1 text-sm font-medium">
                          {edu.startYear} – {edu.endYear}
                        </dd>
                      </div>
                      {edu.gpa ? (
                        <div>
                          <dt className="eyebrow text-[12px]">GPA</dt>
                          <dd className="mt-1 text-sm font-medium">{edu.gpa}</dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
