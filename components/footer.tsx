import { ArrowUp } from "lucide-react"
import { Marquee } from "@/components/site/marquee"
import { LocalTime } from "@/components/site/local-time"

const FOOTER_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
  { label: "Hidden Raghav", href: "/hidden_aagh" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 overflow-hidden border-t border-border">
      <div className="border-b border-border py-5">
        <Marquee
          items={["Let's build something", "AI / Machine Learning", "Full stack", "Nepal"]}
          duration={48}
          gap={2.75}
          itemClassName="display text-[clamp(2rem,5.5vw,4.5rem)] text-outline-faint"
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-32 pt-14 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="display text-3xl leading-none">Raghav Vian Panthi</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Developer from Nepal building AI, data and web products. Open to create, build, collaborations and
              interesting problems.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-foreground" />
              Kathmandu · <LocalTime /> NPT
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline w-fit text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-[10px]">© {year} Raghav Vian Panthi — All rights reserved</p>
          <a
            href="#home"
            className="link-underline inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
