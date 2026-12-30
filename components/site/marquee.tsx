import type { CSSProperties } from "react"

type MarqueeProps = {
  items: string[]
  reverse?: boolean
  duration?: number
  gap?: number
  separator?: string
  className?: string
  itemClassName?: string
}

function MarqueeTrack({
  items,
  reverse,
  duration,
  gap,
  separator,
  itemClassName,
  hidden,
}: Required<Pick<MarqueeProps, "items" | "reverse" | "duration" | "gap" | "separator" | "itemClassName">> & {
  hidden?: boolean
}) {
  return (
    <div
      className="marquee-track"
      data-direction={reverse ? "right" : "left"}
      aria-hidden={hidden ? "true" : undefined}
      style={
        {
          "--marquee-duration": `${duration}s`,
          gap: `${gap}rem`,
          paddingRight: `${gap}rem`,
        } as CSSProperties
      }
    >
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex flex-none items-center whitespace-nowrap">
          <span className={itemClassName}>{item}</span>
          <span aria-hidden="true" className="ml-[var(--marquee-gap)] text-[0.4em] opacity-60">
            <span className="sr-only"> </span>
            {separator}
          </span>
        </span>
      ))}
    </div>
  )
}

export function Marquee({
  items,
  reverse = false,
  duration = 34,
  gap = 2.5,
  separator = "✦",
  className = "",
  itemClassName = "",
}: MarqueeProps) {
  return (
    <div className={`marquee ${className}`} style={{ "--marquee-gap": `${gap}rem` } as CSSProperties}>
      <MarqueeTrack
        items={items}
        reverse={reverse}
        duration={duration}
        gap={gap}
        separator={separator}
        itemClassName={itemClassName}
      />
      <MarqueeTrack
        items={items}
        reverse={reverse}
        duration={duration}
        gap={gap}
        separator={separator}
        itemClassName={itemClassName}
        hidden
      />
    </div>
  )
}
