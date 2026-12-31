import experience from "@/public/content/experience.json"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"

export function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace
        side="right"
        className="right-[-7rem] top-0 hidden h-[118%] w-auto md:block"
        opacity={0.22}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pr-24 xl:pr-36">
        <SectionHeading
          label="Where I work"
          title={
            <>
              Professional <span className="text-outline">Experience</span>
            </>
          }
          description="Professional experience, collaborative projects, and practical engineering contributions — highlighting the teams I've worked with, problems I've tackled, and technologies I've used."
        />

        <div className="mt-8 grid gap-4 md:mt-16 md:gap-5">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.role}`} delay={index * 110}>
              <article className="glass lift group relative overflow-hidden rounded-[24px] p-5 md:rounded-[30px] md:p-10">
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute -right-2 -top-6 select-none text-[5.5rem] leading-none text-foreground/5 transition-transform duration-700 group-hover:-translate-y-2 md:-top-8 md:text-[11rem]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
                  <div className="max-w-2xl">
                    <p className="eyebrow text-[13px] leading-relaxed md:text-[13px]">
                      {[job.period, job.type].filter(Boolean).join(" · ")}
                    </p>
                    <h3 className="display mt-2.5 text-balance text-[clamp(1.75rem,7.6vw,3.4rem)] md:mt-3">
                      {job.role}
                    </h3>
                    <p className="mt-2.5 text-base text-foreground/85 md:mt-3 md:text-lg">{job.company}</p>
                    {job.location ? <p className="mt-1 text-[13px] text-muted-foreground md:text-sm">{job.location}</p> : null}
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{job.description}</p>
                  </div>

                  {job.skills.length > 0 ? (
                    <ul
                      className="flex flex-wrap gap-1.5 md:max-w-[15rem] md:justify-end md:gap-2"
                      aria-label="Skills used"
                    >
                      {job.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-border px-3 py-1.5 text-[13px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-300 group-hover:border-foreground/30 group-hover:text-foreground md:px-3.5 md:text-[13px] md:tracking-[0.16em]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
