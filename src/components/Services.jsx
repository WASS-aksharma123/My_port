import {
  Smartphone,
  Code2,
  Figma,
  Plug,
  LayoutDashboard,
  Bug,
  Rocket,
  Gauge,
  Search,
} from "lucide-react"
import { services } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

const icons = [Smartphone, Code2, Figma, Plug, LayoutDashboard, Bug, Rocket, Gauge, Search]

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle
        eyebrow="Services"
        title="What I Can Help With"
        subtitle="Frontend services I offer to individuals, startups, and teams."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
