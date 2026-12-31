import social from "@/public/content/social.json"

export const revalidate = 3600

type Card = (typeof social)[number]

async function get(url: string) {
  const res = await fetch(url, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).hostname}`)
  return res
}

// Needs YOUTUBE_API_KEY (YouTube Data API v3) in the hosting environment.
async function youtube(card: Card): Promise<Card> {
  const key = process.env.YOUTUBE_API_KEY
  if (!key) return card
  const api = "https://www.googleapis.com/youtube/v3"
  const channel = (await (await get(`${api}/channels?part=statistics,contentDetails&forHandle=RaghavVian&key=${key}`)).json()).items?.[0]
  if (!channel) return card
  const uploads = channel.contentDetails.relatedPlaylists.uploads
  const videos = (await (await get(`${api}/playlistItems?part=snippet&maxResults=3&playlistId=${uploads}&key=${key}`)).json()).items ?? []
  return {
    ...card,
    followers: channel.statistics.hiddenSubscriberCount ? "" : Number(channel.statistics.subscriberCount).toLocaleString("en-US"),
    posts: videos.map(({ snippet }: any) => ({
      title: snippet.title,
      url: `https://www.youtube.com/watch?v=${snippet.resourceId.videoId}`,
    })),
  }
}

async function medium(card: Card): Promise<Card> {
  const xml = await (await get("https://medium.com/feed/@raghavp791")).text()
  const posts = (xml.match(/<item>[\s\S]*?<\/item>/g) ?? []).slice(0, 3).map((item) => ({
    title: item.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/)?.[1] ?? "",
    url: item.match(/<link>([^<]+)<\/link>/)?.[1] ?? "",
  }))
  return posts.length ? { ...card, posts } : card
}

export async function GET() {
  const cards = await Promise.all(
    social.map(async (card) => {
      try {
        if (card.id === "youtube") return await youtube(card)
        if (card.id === "medium") return await medium(card)
      } catch (error) {
        console.error(`${card.name} fetch failed:`, error)
      }
      return card
    }),
  )
  return Response.json(cards)
}