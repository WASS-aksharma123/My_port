import { Briefcase, MapPin, Calendar } from "lucide-react"
import { experience } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

export default function Experience() {
  return (
    <section id="experience" className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionTitle eyebrow="Career" title="Work Experience" />

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-5" aria-hidden="true" />

          {experience.map((job, i) => (
            <Reveal key={i} className="relative pl-14 md:pl-16">
              <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary md:h-11 md:w-11">
                <Briefcase className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              </span>

              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-primary">{job.company}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.location}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {job.responsibilities.map((item, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
