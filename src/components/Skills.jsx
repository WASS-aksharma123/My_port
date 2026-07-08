import { Code2, Database, Wrench, Sparkles } from "lucide-react"
import { skillGroups } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

const icons = [Code2, Database, Wrench, Sparkles]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle
        eyebrow="Skills"
        title="Tech I Work With"
        subtitle="A snapshot of the tools and technologies I use to build modern web applications."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
