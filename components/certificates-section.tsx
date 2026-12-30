import certificatesData from "@/public/content/certificate.json"
import { ArrowUpRight, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"

interface Certificate {
  id: string
  title: string
  organization: string
  issueDate: string
  expirationDate?: string
  certificateUrl?: string
}

export function CertificatesSection() {
  const certificates = certificatesData as Certificate[]

  return (
    <section id="certificates" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="left" className="left-[-9rem] top-[14%] hidden h-[100%] w-auto lg:block" opacity={0.2} />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pl-24 xl:pl-36">
        <SectionHeading
          index="08"
          label="Proof of work"
          title={
            <>
              Certifications <span className="text-outline">&amp; awards</span>
            </>
          }
          description="Professional certifications and achievements earned through continuous learning and practical application."
        />

        <div className="mt-8 grid gap-3.5 md:mt-16 md:grid-cols-2 md:gap-4">
          {certificates.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 80}>
              <article className="glass lift group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-[22px] p-5 md:gap-6 md:rounded-[28px] md:p-7">
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute right-2 top-1 select-none text-[3.75rem] leading-none text-foreground/5 md:text-[5.5rem]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    <Award aria-hidden="true" className="h-4 w-4 text-foreground" />
                    {cert.organization}
                    <span aria-hidden="true">·</span>
                    {cert.issueDate}
                  </p>
                  <h3 className="mt-4 max-w-xl text-balance text-lg font-semibold leading-snug md:text-xl">
                    {cert.title}
                  </h3>
                  {cert.expirationDate ? (
                    <p className="mt-2 text-xs text-muted-foreground">Expires {cert.expirationDate}</p>
                  ) : null}
                </div>

                {cert.certificateUrl ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="relative h-11 w-fit rounded-full bg-transparent px-4 md:h-8 md:px-3"
                    asChild
                  >
                    <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer">
                      View certificate
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </Button>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
