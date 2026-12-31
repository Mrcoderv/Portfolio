"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Github, Globe, Linkedin, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/site/section-heading"
import { Reveal } from "@/components/site/reveal"
import { GhostFace } from "@/components/site/ghost-face"
import { CopyButton } from "@/components/site/copy-button"

interface Contact {
  id: string
  type: "email" | "phone" | "linkedin" | "github" | "website" | "whatsapp"
  label: string
  value: string
  url?: string
}

interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startYear: string
  endYear: string
  description?: string
}

const whatsappContact: Contact = {
  id: "whatsapp",
  type: "whatsapp",
  label: "WhatsApp",
  value: "aagh2030",
  url: "https://wa.me/aagh2030",
}

const defaultContacts: Contact[] = [
  { id: "default-1", type: "email", label: "Email", value: "mail@raghavpanthi.com.np" },
  { id: "default-2", type: "phone", label: "Phone", value: "+977 9866421276" },
  whatsappContact,
  {
    id: "default-4",
    type: "website",
    label: "LinkedIn",
    value: "linkedin.com/in/raghav-vian-panthi",
    url: "https://linkedin.com/in/raghav-vian-panthi",
  },
]

const defaultEducation: Education[] = [
  {
    id: "edu-1",
    institution: "Pokhara University",
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Science",
    startYear: "2023",
    endYear: "2027",
    description: "Currently in 7th Semester",
  },
]

function getContactIcon(type: string) {
  switch (type) {
    case "email":
      return Mail
    case "phone":
      return Phone
    case "whatsapp":
      return MessageCircle
    case "linkedin":
      return Linkedin
    case "github":
      return Github
    case "website":
      return Globe
    default:
      return User
  }
}

export function AboutSection({ stats }: { stats?: ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>(defaultContacts)
  const [education, setEducation] = useState<Education[]>(defaultEducation)
  const displayContacts = [...contacts.filter((contact) => contact.label.toLowerCase() !== "whatsapp"), whatsappContact]

  useEffect(() => {
    try {
      const savedContacts = localStorage.getItem("portfolio-contacts")
      const savedEducation = localStorage.getItem("portfolio-education")
      const parsedContacts = savedContacts ? JSON.parse(savedContacts) : null
      const parsedEducation = savedEducation ? JSON.parse(savedEducation) : null

      if (Array.isArray(parsedContacts) && parsedContacts.length > 0) setContacts(parsedContacts)
      if (Array.isArray(parsedEducation) && parsedEducation.length > 0) setEducation(parsedEducation)
    } catch {
      // Corrupt local overrides fall back to the defaults already in state.
    }
  }, [])

  return (
    <section id="about" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="left" className="left-[-8rem] top-[12%] hidden h-[95%] w-auto lg:block" opacity={0.2} />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pl-24 xl:pl-36">
        <SectionHeading
          label="Who I am"
          title={
            <>
              About <span className="text-outline">me</span>
            </>
          }
          description="Get to know more about my journey, passion, and what drives me in the world of technology."
        />

        <div className="mt-8 grid items-start gap-8 md:mt-16 md:gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <Reveal variant="left">
            <figure className="relative">
              <div className="glass relative overflow-hidden rounded-[26px] p-2 md:rounded-[32px]">
                <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px]">
                  <img
                    src="/media/site-portrait.png"
                    alt="Raghav Vian Panthi"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-center grayscale contrast-110 transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent"
                  />
                  <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <span className="display text-xl leading-none md:text-2xl">Raghav Vian Panthi</span>
                    <span className="eyebrow rounded-full border border-border bg-background/60 px-3 py-1.5 text-[13px] backdrop-blur">
                      Nepal
                    </span>
                  </figcaption>
                </div>
              </div>

            </figure>
          </Reveal>

          <div className="flex flex-col gap-7 md:gap-8">
            <Reveal variant="right">
              <div>
                <h3 className="display text-3xl md:text-4xl">Who am I?</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {"I'm a software developer and BCA student at Pokhara University, interested in building practical software solutions and solving real-world problems through technology."}
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {"My experience spans backend engineering, full-stack development, and machine learning. I enjoy working with Go and Python, designing APIs, building application backends, working with databases, and exploring software architecture."}
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {"Beyond individual projects, I've collaborated with international teams through Omdena and currently contribute to software development at AsterGaze Technologies."}
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {"I believe good software starts with understanding the problem, designing the right solution, and implementing it with simplicity, reliability, and purpose."}
                </p>
              </div>
            </Reveal>

            {stats}

            <Reveal variant="right" delay={90}>
              <div>
                <h3 className="display text-2xl md:text-3xl">Education</h3>
                <div className="mt-4 grid gap-3">
                  {education.map((edu) => (
                    <Card key={edu.id} className="glass border-0 shadow-none">
                      <CardContent className="p-4">
                        <h4 className="text-base font-semibold">
                          {edu.degree} in {edu.field}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground">
                          {edu.startYear} – {edu.endYear}
                        </p>
                        {edu.description ? (
                          <p className="mt-2 text-sm text-muted-foreground">{edu.description}</p>
                        ) : null}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={160}>
              <div>
                <h3 className="display text-2xl md:text-3xl">Reach me</h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <li className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                      <User aria-hidden="true" className="h-5 w-5 text-foreground" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium">Name</span>
                      <span className="block text-sm text-muted-foreground">Raghav Vian Panthi</span>
                    </span>
                  </li>
                  {displayContacts.map((contact) => {
                    const IconComponent = getContactIcon(contact.type)
                    const copyable = ["email", "whatsapp", "linkedin", "github"].includes(contact.type) ||
                      ["email", "whatsapp", "linkedin", "github"].includes(contact.label.toLowerCase())
                    const copyValue = contact.type === "email" ? contact.value : contact.url || contact.value
                    return (
                      <li key={contact.id} className="group glass flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                          <IconComponent aria-hidden="true" className="h-5 w-5 text-foreground" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium">{contact.label}</span>
                          {contact.url ? (
                            <a
                              href={contact.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline block truncate text-sm text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {contact.value}
                            </a>
                          ) : (
                            <span className="block truncate text-sm text-muted-foreground">{contact.value}</span>
                          )}
                        </span>
                        {copyable ? <CopyButton value={copyValue} label={`${contact.label} ${contact.type === "email" ? "address" : "link"}`} /> : null}
                      </li>
                    )
                  })}
                  <li className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                      <MapPin aria-hidden="true" className="h-5 w-5 text-foreground" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium">Location</span>
                      <span className="block text-sm text-muted-foreground">Nepal</span>
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
