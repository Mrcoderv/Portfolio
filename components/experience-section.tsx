import experience from "@/public/content/experience.json"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Experience</h2>
        {experience.map((job) => (
          <article key={job.company} className="glass rounded-3xl p-6 md:p-8 mb-4">
            <h3 className="text-2xl font-semibold">{job.role}</h3>
            <p className="text-lg">{job.company}, {job.type.toLowerCase()}</p>
            <p className="text-muted-foreground">{job.period}</p>
            <p className="text-muted-foreground">{job.location}</p>
            <ul className="flex flex-wrap gap-2 mt-4">
              {job.skills.map((s) => (
                <li key={s} className="glass rounded-full px-3 py-1 text-sm">{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}