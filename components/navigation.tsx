"use client"

import { usePathname, useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import { DynamicIsland } from "@/components/site/dynamic-island"

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const lenis = useLenis()

  const scrollToSection = (sectionId: string) => {
    const element = pathname === "/" ? document.getElementById(sectionId) : null
    if (element) {
      if (lenis) lenis.scrollTo(element)
      else element.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  return <DynamicIsland onNavigate={scrollToSection} />
}
