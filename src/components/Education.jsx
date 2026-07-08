import { GraduationCap, BookOpen } from "lucide-react"
import { education } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle eyebrow="Education" title="Academic Background" />

      <div className="mx-auto max-w-3xl">
        {education.map((edu, i) => (
          <Reveal key={i}>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold md:text-xl">{edu.degree}</h3>
                  <p className="mt-1 text-primary">{edu.school}</p>
                  <span className="mt-2 inline-block rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
                    {edu.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.areas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
