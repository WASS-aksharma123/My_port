import { Download, MapPin, Briefcase, GraduationCap, CheckCircle2 } from "lucide-react"
import { profile, aboutCards } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"
import akash from "/akash.jpeg"

const icons = [MapPin, Briefcase, GraduationCap, CheckCircle2]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle eyebrow="About" title="About Me" />

      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-2xl border border-primary/30" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
            {/* TODO: replace /public/profile.jpg with your professional photo */}
            <img
              src={akash}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal>
            <p className="text-pretty leading-relaxed text-muted-foreground">{profile.summary}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {aboutCards.map((card, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={card.label} delay={i * 0.08}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-muted-foreground">{card.label}</p>
                      <p className="text-sm font-semibold">{card.value}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1}>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
