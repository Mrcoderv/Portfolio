const USERNAME = "Mrcoderv"
// GitHub's greens, from no activity (level 0) to most active (level 4).
const FILLS = ["currentColor", "#0e8a3a", "#26a641", "#39d353", "#57e86b"]

// Decorative grid of the last year's contributions: one dot per day. Refreshes hourly.
export async function ContributionDots() {
  let days: { row: number; week: number; level: number }[] = []
  try {
    const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      next: { revalidate: 3600 },
    })
    if (res.ok) {
      const html = await res.text()
      days = Array.from(
        html.matchAll(/id="contribution-day-component-(\d+)-(\d+)" data-level="(\d)"/g),
        ([, row, week, level]) => ({ row: +row, week: +week, level: +level }),
      )
    }
  } catch (error) {
    console.error("GitHub calendar error:", error)
  }
  if (!days.length) return null

  const weeks = Math.max(...days.map((day) => day.week)) + 1

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${weeks * 10} 70`}
      className="pointer-events-none absolute inset-x-0 top-6 w-full text-foreground opacity-40 md:top-10"
    >
      {days.map(({ row, week, level }) => (
        <circle
          key={`${row}-${week}`}
          cx={week * 10 + 5}
          cy={row * 10 + 5}
          r={3.5}
          fill={FILLS[level]}
          fillOpacity={level ? 1 : 0.15}
        />
      ))}
    </svg>
  )
}