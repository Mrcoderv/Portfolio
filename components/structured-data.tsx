export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Raghav Vian Panthi",
    alternateName: "Raghav Panthi",
    description:
      "Full Stack Developer from Nepal working in backend engineering with Go and Python, full-stack development, and AI/ML.",
    url: "https://raghavpanthi.com.np",
    image: "https://raghavpanthi.com.np/media/og-thumbnail.png",
    sameAs: ["https://github.com/raghavpanthi", "https://linkedin.com/in/raghavpanthi"],
    jobTitle: "Full Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Computer Applications Program",
    },
    knowsAbout: [
      "Full Stack Development",
      "Backend Engineering",
      "Go",
      "Python",
      "Machine Learning",
      "Java Programming",
      "Python Development",
      "JavaScript",
      "React.js",
      "Next.js",
      "Web Development",
      "Full Stack Development",
      "Software Engineering",
    ],
    nationality: {
      "@type": "Country",
      name: "Nepal",
    },
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
