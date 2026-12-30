import { Reveal } from "@/components/site/reveal"

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  startYear: number
  endYear: number
  status: "pursuing" | "completed"
  gpa?: string
  description: string
}

// What grew out of each stage, taken from the descriptions in education.json.
const GROWTH: Record<string, string[]> = {
  "edu-1": ["Programming", "Algorithms", "Software development", "Projects"],
  "edu-2": ["Mathematics", "Physics", "Chemistry", "Computer"],
  "edu-3": ["Optional maths", "Computer"],
}

function Node({ edu, part }: { edu: Education; part: string }) {
  return (
    <article className="relative z-10 mx-auto w-full max-w-md rounded-3xl border-2 border-[#14213D] bg-white p-5 text-center">
      <p className="text-sm font-semibold text-[#1B7F5C]">
        {part} · {edu.startYear}–{edu.endYear}
        {edu.status === "pursuing" ? " · Studying now" : ""}
      </p>
      <h3 className="display mt-2 text-balance text-2xl md:text-3xl">{edu.degree}</h3>
      <p className="mt-1.5 text-sm font-medium">{edu.school}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{edu.description}</p>
      {edu.gpa ? <p className="mt-2 text-sm font-medium">GPA {edu.gpa}</p> : null}
    </article>
  )
}

/** Leaves in two columns, each joined to the central trunk by a curved branch. */
function Branches({ items, roots = false }: { items: string[]; roots?: boolean }) {
  return (
    <ul className="mx-auto grid w-full max-w-md grid-cols-2 gap-x-10 py-3">
      {items.map((item, i) => {
        const left = i % 2 === 0
        return (
          <li key={item} className="relative flex h-16 items-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 64"
              preserveAspectRatio="none"
              className={`absolute top-0 h-16 w-5 ${left ? "-right-5" : "-left-5 -scale-x-100"} ${roots ? "-scale-y-100" : ""}`}
            >
              <path d="M20 62 C 18 40, 10 32, 0 32" fill="none" stroke={roots ? "#E9A23B" : "#14213D"} strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span
              className={`w-full border-2 px-3 py-2 text-center text-sm font-medium ${
                roots
                  ? "rounded-full border-[#E9A23B] bg-white"
                  : `border-[#1B7F5C] bg-[#E8F2EE] ${left ? "rounded-[1.25rem_0.25rem]" : "rounded-[0.25rem_1.25rem]"}`
              }`}
            >
              {item}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/** A tree read from the ground up: school is the root, BCA is the crown. */
export function EducationList({ education }: { education: Education[] }) {
  const sorted = [...education].sort((a, b) => b.startYear - a.startYear)

  return (
    <div className="relative mt-10 md:mt-16">
      <span aria-hidden="true" className="absolute bottom-24 left-1/2 top-10 w-1.5 -translate-x-1/2 rounded-full bg-[#14213D]" />
      {sorted.map((edu, i) => {
        const isRoot = i === sorted.length - 1
        const leaves = GROWTH[edu.id] ?? []
        return (
          <Reveal key={edu.id} variant="fade">
            {!isRoot ? <Branches items={leaves} /> : null}
            <div className={isRoot ? "pt-10" : ""}>
              <Node edu={edu} part={isRoot ? "Root" : i === 0 ? "Crown" : "Trunk"} />
            </div>
            {isRoot ? <Branches items={leaves} roots /> : null}
          </Reveal>
        )
      })}
    </div>
  )
}
