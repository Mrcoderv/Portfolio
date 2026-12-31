import { ArrowUpRight, PenLine } from "lucide-react"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"

const MEDIUM_PROFILE = "https://medium.com/@raghavp791"
const MEDIUM_FEED = "https://medium.com/feed/@raghavp791"

type MediumPost = {
  title: string
  link: string
  date: string
  tags: string[]
}

function unwrapCdata(value: string) {
  const match = value.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/)
  return (match ? match[1] : value).trim()
}

function decodeEntities(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
}

function parseMediumFeed(xml: string): MediumPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []

  return items.map((raw) => {
    const titleBlock = raw.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "Untitled"
    const link = raw.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim() ?? MEDIUM_PROFILE
    const pubDate = raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() ?? ""
    const parsedDate = pubDate ? new Date(pubDate) : null

    const tags = Array.from(raw.matchAll(/<category>([\s\S]*?)<\/category>/g))
      .map((match) => decodeEntities(unwrapCdata(match[1])))
      .slice(0, 3)

    return {
      title: decodeEntities(unwrapCdata(titleBlock)),
      link,
      date:
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
          : "",
      tags,
    }
  })
}

async function getMediumPosts(): Promise<MediumPost[]> {
  try {
    const response = await fetch(MEDIUM_FEED, {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-feed)" },
    })
    if (!response.ok) return []
    return parseMediumFeed(await response.text()).slice(0, 6)
  } catch {
    return []
  }
}

export async function BlogSection() {
  const posts = await getMediumPosts()

  return (
    <section id="blog" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="right" className="right-[-9rem] top-[6%] hidden h-[105%] w-auto lg:block" opacity={0.2} />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pr-24 xl:pr-36">
        <SectionHeading
          label="Writing"
          title={
            <>
              Technical <span className="text-outline">Writing</span>
            </>
          }
          description="Sharing what I learn while exploring software engineering, Go, backend architecture, data science, and practical development — one concept and one experiment at a time."
        />

        {posts.length > 0 ? (
          <ul className="mt-8 grid gap-3.5 md:mt-16 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {posts.map((post, index) => (
              <li key={post.link} className="h-full">
                <Reveal className="h-full" delay={index * 70}>
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass lift group flex h-full flex-col justify-between gap-6 rounded-[22px] p-5 active:scale-[0.99] md:gap-8 md:rounded-[28px] md:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="display text-3xl leading-none text-foreground/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-border p-2 text-muted-foreground transition-colors duration-300 group-hover:border-foreground/40 group-hover:text-foreground">
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3 className="text-balance text-lg font-semibold leading-snug">{post.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] uppercase tracking-[0.16em] text-muted-foreground">
                        {post.date ? <span>{post.date}</span> : null}
                        {post.tags.map((tag) => (
                          <span key={tag}>#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-8 md:mt-16" variant="fade">
            <div className="glass flex flex-col items-start gap-4 rounded-[22px] p-6 md:rounded-[28px] md:p-10">
              <PenLine aria-hidden="true" className="h-6 w-6 text-foreground" />
              <h3 className="display text-3xl">Writing lives on Medium</h3>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                I write about Go, clean architecture, data science and building products. Head over to Medium to read
                the latest posts.
              </p>
              <a
                href={MEDIUM_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                Read on Medium
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        )}

        <Reveal variant="fade" delay={140}>
          <div className="mt-8 md:mt-10">
            <a
              href={MEDIUM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground"
            >
              View all articles on Medium
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
