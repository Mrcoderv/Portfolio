"use client"

import { useEffect, useState } from "react"
import social from "@/public/content/social.json"

export function SocialHub() {
  // Links show straight away; live numbers and posts replace them when they arrive.
  const [cards, setCards] = useState(social)

  useEffect(() => {
    fetch("/api/social")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setCards)
      .catch((err) => console.error("Failed to load social data:", err))
  }, [])

  return (
    <section aria-label="Find me online" className="mb-10 grid gap-3 sm:grid-cols-2 md:mb-14">
      {cards.map((card) => (
        <div key={card.id} className="glass rounded-[20px] p-5">
          <a href={card.url} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-3 hover:underline">
            <span className="text-lg font-semibold">{card.name}</span>
            {card.followers && (
              <span className="text-sm text-muted-foreground">
                {card.followers} {card.id === "youtube" ? "subscribers" : "followers"}
              </span>
            )}
          </a>
          {card.latest.url && (
            <a href={card.latest.url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-muted-foreground hover:text-foreground">
              Latest: {card.latest.title}
            </a>
          )}
        </div>
      ))}
    </section>
  )
}