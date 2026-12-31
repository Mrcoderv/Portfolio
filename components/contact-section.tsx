"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import {
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
  Youtube,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"
import { CopyButton } from "@/components/site/copy-button"

interface SocialLink {
  id: string
  platform: string
  username: string
  url: string
  icon: string
}

interface ContactInfo {
  id: string
  type: "email" | "phone" | "location" | "website" | "whatsapp"
  label: string
  value: string
  icon: string
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
}

const FALLBACK_CONTACT: ContactInfo[] = [
  { id: "email", type: "email", label: "Email", value: "mail@raghavpanthi.com.np", icon: "Mail" },
  { id: "phone", type: "phone", label: "Phone", value: "+977 9866421276", icon: "Phone" },
  { id: "whatsapp", type: "whatsapp", label: "WhatsApp", value: "aagh2030", icon: "MessageCircle" },
  { id: "location", type: "location", label: "Location", value: "Nepal", icon: "MapPin" },
]

const WHATSAPP_CONTACT: ContactInfo = {
  id: "whatsapp",
  type: "whatsapp",
  label: "WhatsApp",
  value: "aagh2030",
  icon: "MessageCircle",
}

function normalizeContactInfo(raw: unknown): ContactInfo[] {
  if (!raw) return []

  if (Array.isArray(raw)) {
    return raw
      .filter(
        (entry): entry is ContactInfo =>
          Boolean(entry) && typeof entry === "object" && "label" in entry && "value" in entry,
      )
      .map((entry, index) => ({
        id: entry.id || `contact-${index}`,
        type: entry.type || "email",
        label: entry.label,
        value: entry.value,
        icon: entry.icon || "Mail",
      }))
  }

  if (typeof raw === "object") {
    const record = raw as Record<string, string | undefined>
    const entries: ContactInfo[] = []
    if (record.email) entries.push({ id: "email", type: "email", label: "Email", value: record.email, icon: "Mail" })
    if (record.phone) entries.push({ id: "phone", type: "phone", label: "Phone", value: record.phone, icon: "Phone" })
    if (record.whatsapp)
      entries.push({ id: "whatsapp", type: "whatsapp", label: "WhatsApp", value: record.whatsapp, icon: "MessageCircle" })
    if (record.location)
      entries.push({ id: "location", type: "location", label: "Location", value: record.location, icon: "MapPin" })
    if (record.website)
      entries.push({ id: "website", type: "website", label: "Website", value: record.website, icon: "Globe" })
    return entries
  }

  return []
}

function contactHref(info: ContactInfo) {
  if (info.type === "email") return `mailto:${info.value}`
  if (info.type === "phone") return `tel:${info.value.replace(/[^\d+]/g, "")}`
  if (info.type === "whatsapp") return `https://wa.me/${encodeURIComponent(info.value.replace(/^@/, ""))}`
  return null
}

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/api/portfolio-data")
        if (response.ok) {
          const data = await response.json()
          setSocialLinks(data.socialLinks || [])
          setContactInfo(normalizeContactInfo(data.contactInfo))
          return
        }
      } catch {
        // Fall through to localStorage overrides below.
      }

      try {
        const savedSocialLinks = localStorage.getItem("portfolio-social-links")
        const savedContactInfo = localStorage.getItem("portfolio-contact-info")
        if (savedSocialLinks) setSocialLinks(JSON.parse(savedSocialLinks))
        if (savedContactInfo) setContactInfo(normalizeContactInfo(JSON.parse(savedContactInfo)))
      } catch {
        // Ignore malformed local overrides.
      }
    }

    void loadData()
  }, [])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitSuccess(null)

    try {
      const response = await fetch("https://formspree.io/f/mwvqgjrw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setSubmitSuccess(false)
      }
    } catch {
      setSubmitSuccess(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayContactInfo = contactInfo.length > 0 ? contactInfo : FALLBACK_CONTACT
  const visibleContactInfo = [
    ...displayContactInfo.filter((info) => info.label.toLowerCase() !== "whatsapp"),
    WHATSAPP_CONTACT,
  ]

  // 16px on phones keeps iOS Safari from zooming the page when a field takes focus.
  const inputClass =
    "min-h-12 w-full rounded-xl border border-border bg-input px-4 py-3 text-base text-foreground transition-colors duration-200 placeholder:text-muted-foreground focus:border-foreground/50 focus:outline-none focus:ring-2 focus:ring-foreground/20 sm:min-h-0 sm:text-sm"

  return (
    <section id="contact" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace
        side="left"
        className="bottom-0 left-[-8rem] hidden h-[72%] w-auto md:block"
        opacity={0.2}
        style={{
          maskImage: "linear-gradient(to top, #000 8%, transparent 82%)",
          WebkitMaskImage: "linear-gradient(to top, #000 8%, transparent 82%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pl-24 xl:pl-36">
        <SectionHeading
          label="Say hello"
          align="center"
          title={
            <>
              Let&apos;s Build <span className="text-outline">Something</span>
            </>
          }
          description="Have an interesting idea, a challenging problem, or an opportunity to collaborate? I'm always open to connecting with developers, teams, and people building meaningful technology."
        />

        <div className="mt-8 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal variant="left">
            <div className="glass flex h-full flex-col gap-6 rounded-[22px] p-5 md:gap-7 md:rounded-[28px] md:p-8">
              <div>
                <h3 className="display text-2xl md:text-3xl">Contact information</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Based in Nepal — usually replying within a day.
                </p>
              </div>

              <ul className="flex flex-col gap-3.5 md:gap-4">
                {visibleContactInfo.map((info) => {
                  const Icon = iconMap[info.icon] || Mail
                  const href = contactHref(info)
                  const copyable = ["email", "whatsapp", "linkedin", "github"].includes(info.type) ||
                    ["email", "whatsapp", "linkedin", "github"].includes(info.label.toLowerCase())
                  const copyValue = info.type === "email" ? info.value : href || info.value
                  return (
                    <li key={info.id} className="group flex min-w-0 items-center gap-3.5 md:gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/10 md:h-11 md:w-11">
                        <Icon aria-hidden="true" className="h-5 w-5 text-foreground" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block text-[13px]">{info.label}</span>
                        {href ? (
                          <a
                            href={href}
                            target={info.type === "whatsapp" ? "_blank" : undefined}
                            rel={info.type === "whatsapp" ? "noopener noreferrer" : undefined}
                            className="link-underline block truncate text-sm font-medium text-foreground"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <span className="block truncate text-sm font-medium text-foreground">{info.value}</span>
                        )}
                      </span>
                      {copyable ? <CopyButton value={copyValue} label={`${info.label} ${info.type === "email" ? "address" : "link"}`} /> : null}
                    </li>
                  )
                })}
              </ul>

              {socialLinks.length > 0 ? (
                <div className="border-t border-border pt-6">
                  <h4 className="eyebrow text-[13px]">Follow me</h4>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {socialLinks.map((link) => {
                      const IconComponent = iconMap[link.icon] || Globe
                      const copyable = ["github", "linkedin"].some((platform) =>
                        link.platform.toLowerCase().includes(platform),
                      )
                      return (
                        <li key={link.id} className="group flex items-center rounded-full border border-border transition-colors hover:border-foreground/40 hover:text-foreground">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-10 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground active:bg-foreground/10"
                          >
                            <IconComponent aria-hidden="true" className="h-4 w-4" />
                            {link.platform}
                          </a>
                          {copyable ? <span className="mr-1"><CopyButton value={link.url} label={`${link.platform} link`} /></span> : null}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal variant="right" delay={90}>
            <div className="glass h-full rounded-[22px] p-5 md:rounded-[28px] md:p-8">
              <h3 className="display text-2xl md:text-3xl">Send a message</h3>

              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4 md:mt-6 md:gap-5">
                <div className="grid gap-4 md:grid-cols-2 md:gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="eyebrow text-[13px]">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="eyebrow text-[13px]">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="your.email@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="eyebrow text-[13px]">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="What's this about?"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="eyebrow text-[13px]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`${inputClass} resize-y`}
                    placeholder="Write your message..."
                    required
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 w-full rounded-full active:scale-[0.99] sm:h-10 sm:w-auto"
                    disabled={isSubmitting}
                  >
                    <Send aria-hidden="true" className="h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Send message"}
                  </Button>
                  <span role="status" aria-live="polite" className="text-center text-sm text-muted-foreground sm:text-left">
                    {submitSuccess === true ? "Sent! I'll get back to you soon." : null}
                    {submitSuccess === false ? "Failed to send — try again." : null}
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-6 md:mt-12 md:gap-4 md:pt-8">
          <Link
            href="/hidden_aagh"
            className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-foreground/50 hover:bg-foreground hover:text-background"
            aria-label="Hidden Raghav — articles and poems"
          >
            Hidden Raghav
          </Link>
          <a
            href="/cv"
            download="Raghav_Vian_Panthi_CV.pdf"
            className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-foreground/50 hover:bg-foreground hover:text-background"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
