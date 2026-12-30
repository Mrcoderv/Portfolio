import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { EducationSection } from "@/components/education-section"
import { BlogSection } from "@/components/blog-section"
import { CertificatesSection } from "@/components/certificates-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import StructuredData from "@/components/structured-data"
import projectsData from "@/public/content/projects.json"

export default function Home() {
  return (
    <>
      <StructuredData />
      <main className="min-h-screen bg-background">
        <Navigation />
        <HeroSection />
        <ExperienceSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <ProjectsSection initialProjects={projectsData} />
        <BlogSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </>
  )
}
