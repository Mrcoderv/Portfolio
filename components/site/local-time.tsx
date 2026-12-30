"use client"

import { useEffect, useState } from "react"

export function LocalTime() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kathmandu",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date())

    const tick = () => setTime(format())
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  return <span suppressHydrationWarning>{time || "--:--"}</span>
}
