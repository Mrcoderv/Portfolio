import { ArrowUp } from "lucide-react"
import { Marquee } from "@/components/site/marquee"
import { LocalTime } from "@/components/site/local-time"

const FOOTER_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
  { label: "Hidden Raghav", href: "/hidden_aagh" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 overflow-hidden border-t border-border">
      <div className="border-b border-border py-3.5 md:py-5">
        <Marquee
          items={["Let's build something", "Backend engineering", "Full stack", "Nepal"]}
          duration={48}
          gap={2.75}
          itemClassName="display text-[clamp(1.6rem,6vw,4.5rem)] text-outline-faint"
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-10 md:px-8 md:pb-12 md:pt-14">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between md:gap-10">
          <div className="max-w-sm">
            <p className="display text-3xl leading-none">Raghav Vian Panthi</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Software developer from Nepal building practical applications, backend systems, and data-driven solutions. Interested in engineering, problem-solving, and meaningful collaboration.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] text-muted-foreground">
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-foreground" />
              Kathmandu · <LocalTime /> NPT
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-0.5 text-sm sm:grid-cols-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline inline-flex min-h-10 w-fit items-center text-muted-foreground after:bottom-2 transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between md:mt-12 md:gap-4 md:pt-6">
          <p className="eyebrow text-[13px] leading-relaxed">© {year} Raghav Vian Panthi — All rights reserved</p>
          <a
            href="#home"
            className="link-underline inline-flex min-h-10 w-fit items-center gap-2 text-[13px] uppercase tracking-[0.2em] text-muted-foreground after:bottom-2 transition-colors duration-200 hover:text-foreground"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
