// Always serves the latest version of the CV from Google Docs.
// The doc must be shared as "Anyone with the link: Viewer".
const DOC_ID = "15UdvSRCvbQAs2jGu6zZMjbO-6sQSzVWiZufOXMWQpfc"
const FILENAME = "Raghav_Vian_Panthi_CV.pdf"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    const res = await fetch(`https://docs.google.com/document/d/${DOC_ID}/export?format=pdf`, {
      cache: "no-store",
    })
    // A private doc returns an HTML sign-in page, so check the type too.
    if (res.ok && res.headers.get("content-type")?.includes("application/pdf")) {
      return new Response(await res.arrayBuffer(), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${FILENAME}"`,
          "Cache-Control": "no-store",
        },
      })
    }
    console.error("CV export failed:", res.status, res.headers.get("content-type"))
  } catch (error) {
    console.error("CV export error:", error)
  }
  // Fall back to the PDF kept in the repo.
  return Response.redirect(new URL("/cv/raghav_panthi_cv.pdf", request.url), 307)
}