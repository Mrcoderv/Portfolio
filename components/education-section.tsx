import educationData from "@/public/content/education.json"
import { SectionHeading } from "@/components/site/section-heading"
import { GhostFace } from "@/components/site/ghost-face"
import { EducationList, type Education } from "@/components/site/education-list"

export function EducationSection() {
  const education = educationData as Education[]

  return (
    <section id="education" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="right" className="right-[-8rem] top-[8%] hidden h-[100%] w-auto lg:block" opacity={0.2} />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pr-24 xl:pr-36">
        <SectionHeading
          index="05"
          label="Academics"
          title={
            <>
              Education <span className="text-outline">path</span>
            </>
          }
          description="Academic background and achievements in computer science and applications — tap any entry to open the details."
        />

        <EducationList education={education} />
      </div>
    </section>
  )
}
