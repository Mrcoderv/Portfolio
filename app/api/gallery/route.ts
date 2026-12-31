import { readdir } from "node:fs/promises"
import path from "node:path"

// Lists the photos at build time, so adding one only needs a commit and push.
export const dynamic = "force-static"

export async function GET() {
  const files = await readdir(path.join(process.cwd(), "public/hidden/gallery")).catch(() => [] as string[])
  return Response.json(
    files
      .filter((file) => /\.(jpe?g|png|webp|gif)$/i.test(file))
      .sort()
      .map((file) => `/hidden/gallery/${encodeURIComponent(file)}`),
  )
}