import { Github } from "lucide-react"

const USERNAME = "Mrcoderv"

// Reads the public contribution calendar, so no token is needed. Refreshes hourly.
export async function GithubContributions() {
  let count: string | undefined
  try {
    const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      next: { revalidate: 3600 },
    })
    if (res.ok) {
      count = (await res.text()).match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1]
    }
  } catch (error) {
    console.error("GitHub contributions error:", error)
  }
  // Show nothing rather than a wrong number.
  if (!count) return null

  return (
    <a
      href={`https://github.com/${USERNAME}`}
      target="_blank"
      rel="noopener noreferrer"
      className="glass flex items-center gap-4 rounded-[20px] p-5 transition-colors hover:border-foreground/50"
    >
      <Github aria-hidden="true" className="h-7 w-7 shrink-0" />
      <span className="display text-4xl leading-none md:text-5xl">{count}</span>
      <span className="text-sm text-muted-foreground">GitHub contributions in the last year</span>
    </a>
  )
}