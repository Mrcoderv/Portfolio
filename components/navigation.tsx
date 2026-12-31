"use client"

import { useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import { DynamicIsland } from "@/components/site/dynamic-island"

export function Navigation() {
  const router = useRouter()
  const lenis = useLenis()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      if (lenis) lenis.scrollTo(element)
      else element.scrollIntoView({ behavior: "smooth" })
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  return <DynamicIsland onNavigate={scrollToSection} />
}
