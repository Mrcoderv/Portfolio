"use client"

import { useState } from "react"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"

interface Project {
  id: string
  title: string
  description: string
  category: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  startDate?: string
  endDate?: string
  highlights?: string[]
}

interface ProjectsSectionProps {
  initialProjects: Project[]
}

export function ProjectsSection({ initialProjects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = ["all", ...Array.from(new Set(initialProjects.map((project) => project.category)))]
  const filteredProjects =
    selectedCategory === "all"
      ? initialProjects
      : initialProjects.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="left" className="left-[-10rem] top-[10%] hidden h-[105%] w-auto lg:block" opacity={0.2} />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pl-24 xl:pl-36">
        <SectionHeading
          label="Selected work"
          title={
            <>
              Projects <span className="text-outline">&amp; Engineering</span>
            </>
          }
          description="A collection of projects, experiments, and engineering solutions I've built — spanning backend systems, full-stack applications, financial technology, and machine learning."
        />

        <Reveal variant="fade" delay={120}>
          <div
            role="group"
            aria-label="Filter projects by category"
            data-lenis-prevent
            className="no-scrollbar -mx-5 mt-7 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:-mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 md:mt-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 shrink-0 snap-start rounded-full border px-4 text-[13px] font-medium uppercase tracking-[0.16em] transition-all duration-300 active:scale-[0.97] sm:min-h-0 sm:py-2 ${
                  selectedCategory === category
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:gap-5 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const featured = selectedCategory === "all" && index === 0
            return (
              <Reveal
                key={`${selectedCategory}-${project.id}`}
                className={featured ? "md:col-span-2" : ""}
                delay={index * 70}
              >
                <article className="glass lift group relative flex h-full flex-col overflow-hidden rounded-[22px] md:rounded-[28px]">
                  <div className={`relative overflow-hidden ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div aria-hidden="true" className="display flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/25 to-card px-6 text-center text-3xl">
                        {project.title.split(" – ")[0]}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-border bg-background/60 px-3 py-1 text-[13px] font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur">
                      {project.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="display absolute bottom-2 right-4 select-none text-4xl leading-none text-foreground/30 md:text-5xl"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3.5 p-4 md:gap-4 md:p-6">
                    <h3 className="display text-balance text-xl md:text-2xl">{project.title}</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-border px-2.5 py-1 text-[13px] uppercase tracking-[0.14em] text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {project.githubUrl ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-10 rounded-full bg-transparent px-4 md:h-8 md:px-3"
                          asChild
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github aria-hidden="true" className="h-4 w-4" />
                            Code
                          </a>
                        </Button>
                      ) : null}
                      {project.liveUrl && project.liveUrl !== "#" ? (
                        <Button size="sm" className="h-10 rounded-full px-4 md:h-8 md:px-3" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink aria-hidden="true" className="h-4 w-4" />
                            Live demo
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <p className="mt-12 text-center text-muted-foreground">No projects found in this category.</p>
        ) : null}
      </div>
    </section>
  )
}
