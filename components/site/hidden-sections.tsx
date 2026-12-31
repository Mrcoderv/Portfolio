"use client"

import { useEffect, useState } from "react"
import social from "@/public/content/social.json"

type Post = { title: string; url: string }
type Card = { id: string; name: string; url: string; followers: string; posts: Post[] }

export function HiddenSections() {
  const [cards, setCards] = useState(social as Card[])
  const [photos, setPhotos] = useState<string[]>([])

  useEffect(() => {
    const load = (url: string) => fetch(url).then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
    load("/api/social").then(setCards).catch((err) => console.error("Failed to load social data:", err))
    load("/api/gallery").then(setPhotos).catch((err) => console.error("Failed to load gallery:", err))
  }, [])

  return (
    <>
      {cards.map((card) => (
        <section key={card.id} id={card.id} className="glass mt-8 scroll-mt-24 rounded-[24px] p-5 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display text-3xl">{card.name}</h2>
            {card.followers ? (
              <span className="text-sm text-muted-foreground">
                {card.followers} {card.id === "youtube" ? "subscribers" : "followers"}
              </span>
            ) : null}
          </div>
          <ul className="mt-4 space-y-2">
            {card.posts
              .filter((post) => post.url)
              .map((post) => (
                <li key={post.url}>
                  <a href={post.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {post.title || "Latest post"}
                  </a>
                </li>
              ))}
          </ul>
          <a
            href={card.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium hover:border-foreground/50"
          >
            Visit {card.name}
          </a>
        </section>
      ))}

      <section id="gallery" className="mt-8 scroll-mt-24">
        <h2 className="display text-3xl">Gallery</h2>
        {photos.length ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((src, index) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                <img
                  src={src}
                  alt={`Gallery photo ${index + 1}`}
                  loading="lazy"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-muted-foreground">No photos yet.</p>
        )}
      </section>
    </>
  )
}