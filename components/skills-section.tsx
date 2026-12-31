import skillsData from "@/public/content/skills.json"
import { SectionHeading } from "@/components/site/section-heading"
import { ContributionDots } from "@/components/site/contribution-dots"
import { GhostFace } from "@/components/site/ghost-face"
import { SkillsBoard, type SkillCategory } from "@/components/site/skills-board"

export function SkillsSection() {
  const categories = (skillsData as { skillCategories: SkillCategory[] }).skillCategories

  return (
    <section id="skills" className="relative overflow-hidden pb-16 pt-24 md:py-32">
      <GhostFace side="left" className="left-[-9rem] top-1/4 hidden h-[110%] w-auto md:block" opacity={0.2} />
      <ContributionDots />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8 lg:pl-24 xl:pl-36">
        <SectionHeading
          label="Toolkit"
          title={
            <>
              Technical <span className="text-outline">Skills</span>
            </>
          }
          description="Technologies, languages, and tools I work with to design, develop, and deliver software — from backend systems and full-stack applications to data-driven and machine learning solutions."
        />

        <SkillsBoard categories={categories} />
      </div>
    </section>
  )
}
