import { useId, type CSSProperties, type ReactNode } from "react"

export type ObjectKind = "lens" | "bulb" | "gear" | "star"

const gearPoints = Array.from({ length: 48 }, (_, index) => {
  const angle = ((index - 0.5) * Math.PI) / 24
  const radius = index % 4 < 2 ? 46 : 37
  return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`
}).join(" L")

const GEAR_PATH = `M${gearPoints}Z M50 34a16 16 0 1 0 .01 0Z`
const STAR_PATH = "M50 4 L60 40 L96 50 L60 60 L50 96 L40 60 L4 50 L40 40Z"
const DEPTH_SLICES = [-12, -9, -6, -3]

/** Lightweight decorative 3D forms built from stacked SVG slices and CSS transforms. */
export function ProcessObject({ kind }: { kind: ObjectKind }) {
  const id = useId().replace(/:/g, "")
  const gradient = (name: string) => `url(#${id}${name})`
  const slice = (z: number, children: ReactNode) => (
    <svg key={z} viewBox="0 0 100 100" style={{ transform: `translateZ(${z}px)` } as CSSProperties}>
      {children}
    </svg>
  )

  return (
    <div className={`obj obj-${kind}`} aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id={`${id}steel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e8eef7" />
            <stop offset=".35" stopColor="#8da0bc" />
            <stop offset=".6" stopColor="#3a4c6a" />
            <stop offset="1" stopColor="#b7c6dc" />
          </linearGradient>
          <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe2ae" />
            <stop offset=".5" stopColor="#ffb547" />
            <stop offset="1" stopColor="#8a4f3c" />
          </linearGradient>
          <radialGradient id={`${id}glass`} cx=".34" cy=".28" r=".8">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset=".3" stopColor="#9fb8d8" stopOpacity=".16" />
            <stop offset="1" stopColor="#7f9cc4" stopOpacity=".42" />
          </radialGradient>
          <radialGradient id={`${id}light`}>
            <stop offset="0" stopColor="#fff3d6" />
            <stop offset=".35" stopColor="#ffb547" stopOpacity=".65" />
            <stop offset="1" stopColor="#ffb547" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <div className="obj-float">
        <div className="obj-spin">
          {kind === "lens" ? (
            <>
              {DEPTH_SLICES.map((z) =>
                slice(
                  z,
                  <g fill="none" stroke="#2c3c58" strokeWidth="9" strokeLinecap="round">
                    <circle cx="42" cy="42" r="29" />
                    <path d="M65 65 90 90" />
                  </g>,
                ),
              )}
              {slice(
                0,
                <>
                  <circle cx="42" cy="42" r="29" fill={gradient("glass")} stroke={gradient("steel")} strokeWidth="8" />
                  <path d="M64 64 90 90" stroke={gradient("gold")} strokeWidth="10" strokeLinecap="round" />
                </>,
              )}
              {slice(5, <path d="M24 36a21 21 0 0 1 17-15" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />)}
            </>
          ) : kind === "bulb" ? (
            <>
              {slice(-9, <path d="M50 8a30 30 0 0 1 17 55q-5 4-5 11H38q0-7-5-11A30 30 0 0 1 50 8Z" fill="#35496b" fillOpacity=".35" />)}
              {slice(-2, <><circle className="obj-light" cx="50" cy="40" r="36" fill={gradient("light")} /><path d="M42 74 45 44l5 8 5-8 3 30" fill="none" stroke="#ffd58c" strokeWidth="2" /></>)}
              {slice(8, <><path d="M50 8a30 30 0 0 1 17 55q-5 4-5 11H38q0-7-5-11A30 30 0 0 1 50 8Z" fill={gradient("glass")} stroke="#b7c6dc" strokeOpacity=".7" strokeWidth="1.2" /><path d="M29 32a23 23 0 0 1 15-16" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" /></>)}
              {slice(10, <g fill={gradient("steel")}><rect x="37" y="74" width="26" height="6" rx="3" /><rect x="38" y="81" width="24" height="6" rx="3" /><rect x="42" y="88" width="16" height="6" rx="3" /></g>)}
            </>
          ) : kind === "gear" ? (
            <div className="obj-turn">
              {DEPTH_SLICES.map((z) => slice(z, <path d={GEAR_PATH} fill="#2c3c58" stroke="#52698f" strokeWidth=".6" fillRule="evenodd" />))}
              {slice(0, <><path d={GEAR_PATH} fill={gradient("steel")} fillRule="evenodd" /><circle cx="50" cy="50" r="27" fill="none" stroke="#263652" strokeWidth="3" /><circle cx="50" cy="50" r="19" fill="none" stroke={gradient("gold")} strokeWidth="4" /></>)}
            </div>
          ) : (
            <>
              {DEPTH_SLICES.map((z) => slice(z, <path d={STAR_PATH} fill="#7a4a48" fillOpacity=".55" />))}
              {slice(0, <><path d={STAR_PATH} fill={gradient("gold")} fillOpacity=".85" /><path d="M50 4V50L40 40ZM96 50H50L60 40ZM50 96V50L60 60ZM4 50H50L40 60Z" fill="#fff" fillOpacity=".38" /><path d="M50 4 60 40 50 50ZM50 96 40 60 50 50Z" fill="#3a2438" fillOpacity=".28" /></>)}
              {slice(9, <path d="M80 10l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#e8eef7" />)}
            </>
          )}
        </div>
      </div>
      <span className="obj-shadow" />
    </div>
  )
}