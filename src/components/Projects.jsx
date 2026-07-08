import { ArrowRight } from "lucide-react"
import { projects, profile } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import ProjectCard from "./ProjectCard"
import Reveal from "./Reveal"

export default function Projects() {
  return (
    <section id="projects" className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionTitle
          eyebrow="Projects"
          title="Featured Work"
          subtitle="A selection of applications and interfaces I've built with React and modern frontend tooling."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
