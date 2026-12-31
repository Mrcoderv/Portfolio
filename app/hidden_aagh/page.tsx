"use client"

import { useEffect, useState } from "react"
import { Noto_Sans_Devanagari } from "next/font/google"
import { Navigation } from "@/components/navigation"
import { HiddenSections } from "@/components/site/hidden-sections"

// The poems are written in Nepali; this fallback keeps Devanagari legible on devices without system support.
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
})

interface Post {
  post_no: number
  post_type: string
  title: string
  author: string
  content: string
  summary?: string
  tags?: string[]
  category?: string
  language?: string
  status: string
  created_at: string
}

const POEM_POST_TYPE = "poem"
const POEM_CONTENT_CLASS =
  "whitespace-pre-wrap rounded-2xl border border-border bg-foreground/[0.04] " +
  "px-4 py-5 font-sans text-base font-medium leading-loose text-foreground md:text-lg"

export default function HiddenAaghPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/hidden/aagh.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch aagh.json: ${res.status}`)
        }
        return res.json()
      })
      .then((data: { posts: Post[] }) => {
        setPosts(data.posts || [])
      })
      .catch((err) => {
        console.error("Failed to load aagh.json:", err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <div className={`aagh-page min-h-screen bg-background text-foreground ${devanagari.variable}`}>
      <Navigation />
      <main className="mx-auto w-full max-w-3xl px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-24 sm:px-6 md:pt-28">
        <header className="mb-8 text-center md:mb-12">
          <p className="eyebrow text-[10px]">A quiet corner</p>
          <h1 className="display mt-3 text-balance text-[clamp(2.4rem,10vw,3.5rem)]">
            Aagh — <span className="text-outline">Articles &amp; Poems</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
            A quiet corner for thoughts, stories, and verse.
          </p>
        </header>

        {loading && (
          <div className="flex justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {!loading && posts.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">No posts yet.</p>
        )}

        <div id="writing" className="flex scroll-mt-24 flex-col gap-5 md:gap-8">
          {posts.map((post) => {
            const isPoem = post.post_type.toLowerCase() === POEM_POST_TYPE

            return (
              <article
                key={post.post_no}
                className={`glass rounded-[24px] p-5 md:rounded-[30px] md:p-8 ${isPoem ? "border-foreground/20" : ""}`}
              >
                <header className="mb-4 md:mb-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h2 className="text-balance text-lg font-semibold leading-snug md:text-2xl">{post.title}</h2>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {post.post_type}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-muted-foreground">
                    By {post.author} &bull;{" "}
                    {new Date(post.created_at).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </header>

                {post.summary && (
                  <p className="mb-4 border-l-2 border-foreground/25 pl-3 text-sm italic leading-relaxed text-muted-foreground">
                    {post.summary}
                  </p>
                )}

                <pre className={isPoem ? POEM_CONTENT_CLASS : "mb-4 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-foreground/90 md:text-base"}>
                  {post.content}
                </pre>

                {post.tags && post.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <HiddenSections />
      </main>
    </div>
  )
}
