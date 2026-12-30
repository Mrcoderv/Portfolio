import experience from "@/public/content/experience.json"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"

export function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 md:py-32">
      <GhostFace
        side="right"
        className="right-[-7rem] top-0 hidden h-[118%] w-auto md:block"
        opacity={0.22}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pr-24 xl:pr-36">
        <SectionHeading
          index="02"
          label="Where I work"
          title={
            <>
              Experience <span className="text-outline">so far</span>
            </>
          }
          description="A short timeline of teams and tools — where I build, what I ship, and the stack I reach for."
        />

        <div className="mt-12 grid gap-5 md:mt-16">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 110}>
              <article className="glass lift group relative overflow-hidden rounded-[30px] p-6 md:p-10">
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute -right-2 -top-8 select-none text-[7.5rem] leading-none text-foreground/5 transition-transform duration-700 group-hover:-translate-y-2 md:text-[11rem]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="eyebrow">
                      {job.period} · {job.type}
                    </p>
                    <h3 className="display mt-3 text-balance text-[clamp(1.9rem,4.2vw,3.4rem)]">{job.role}</h3>
                    <p className="mt-3 text-lg text-foreground/85">{job.company}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
                  </div>

                  <ul className="flex flex-wrap gap-2 md:max-w-[15rem] md:justify-end" aria-label="Skills used">
                    {job.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 group-hover:border-foreground/30 group-hover:text-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
