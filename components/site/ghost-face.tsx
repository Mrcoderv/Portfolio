import type { CSSProperties } from "react"

type GhostFaceProps = {
  side?: "left" | "right"
  className?: string
  style?: CSSProperties
  opacity?: number
  flip?: boolean
}

const FACES = {
  left: {
    src: "/media/hero-face-left.png",
    mask: "linear-gradient(to right, #000 18%, transparent 88%)",
  },
  right: {
    src: "/media/hero-face-right.png",
    mask: "linear-gradient(to left, #000 18%, transparent 88%)",
  },
} as const

export function GhostFace({ side = "left", className = "", style, opacity = 0.16, flip = false }: GhostFaceProps) {
  const face = FACES[side]

  return (
    <img
      src={face.src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`ghost-face pointer-events-none absolute select-none ${className}`}
      style={{
        opacity,
        maskImage: face.mask,
        WebkitMaskImage: face.mask,
        ...(flip ? { transform: "scaleX(-1)" } : null),
        ...style,
      }}
    />
  )
}
