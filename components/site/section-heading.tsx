import type { ReactNode } from "react"
import { Reveal } from "@/components/site/reveal"

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center"

  return (
    <div className={`relative ${centered ? "text-center" : ""} ${className}`}>
      <Reveal variant="fade">
        <p className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
          <span className="font-mono text-[12px] tracking-[0.3em] text-muted-foreground">{index}</span>
          <span aria-hidden="true" className="accent-rule h-0.5 w-8" />
          <span className="eyebrow">{label}</span>
        </p>
      </Reveal>

      <Reveal delay={70}>
        <h2 className="heading-underline display mt-3 text-balance text-[clamp(2.1rem,9.2vw,6.25rem)] md:mt-4 md:text-[clamp(2.6rem,7vw,6.25rem)]">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal variant="fade" delay={150}>
          <p
            className={`mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground md:mt-5 md:text-base ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
