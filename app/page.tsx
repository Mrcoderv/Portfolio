import { HeroSection } from "@/components/hero-section"
import { ExperienceSection } from "@/components/experience-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import { ProjectsSection } from "@/components/projects-section"
import { BlogSection } from "@/components/blog-section"
import { CertificatesSection } from "@/components/certificates-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import StructuredData from "@/components/structured-data"
import { Chrome } from "@/components/site/chrome"
import { FaceBackdrop } from "@/components/site/face-backdrop"
import { Marquee } from "@/components/site/marquee"
import { GithubContributions } from "@/components/site/github-contributions"
import { ProcessTimeline } from "@/components/process-timeline"
import projectsData from "@/public/content/projects.json"

export const revalidate = 3600

const TICKER_TOP = [
  "Full Stack Development",
  "Backend Engineering",
  "AI/ML",
  "Fintech · NEPSE",
  "Data Visualisation",
  "Nepal",
]

const TICKER_MID = [
  "Go",
  "Python",
  "React",
  "Next.js",
  "FastAPI",
  "Spring Boot",
  "JavaFX",
  "SQL",
]

export default function Home() {
  return (
    <>
      <StructuredData />
      <Chrome />
      <FaceBackdrop />
      <Navigation />

      <main className="relative z-10">
        <HeroSection />
        <ProcessTimeline />

        <div className="relative z-10 border-y border-border bg-background/70 py-3 backdrop-blur-sm md:py-4">
          <Marquee
            items={TICKER_TOP}
            duration={40}
            itemClassName="display text-[clamp(1.45rem,5vw,3.25rem)] text-foreground/85"
          />
        </div>

        <ExperienceSection />
        <AboutSection stats={<GithubContributions />} />

        <div className="relative z-10 border-y border-border bg-background/70 py-3 backdrop-blur-sm md:py-4">
          <Marquee
            items={TICKER_MID}
            duration={44}
            reverse
            separator="—"
            itemClassName="display text-[clamp(1.45rem,5vw,3.25rem)] text-outline"
          />
        </div>

        <SkillsSection />
        <ProjectsSection initialProjects={projectsData} />
        <BlogSection />
        <CertificatesSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
