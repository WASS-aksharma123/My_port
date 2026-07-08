import { Award, ArrowUpRight } from "lucide-react"
import { learning } from "../data/portfolio"
import SectionTitle from "./SectionTitle"
import Reveal from "./Reveal"

export default function Learning() {
  return (
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionTitle
          eyebrow="Growth"
          title="Continuous Learning"
          subtitle="Areas I actively study and improve to stay current with modern frontend development."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learning.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              {/* TODO: add a `url` in data to link the certificate */}
              <a
                href={item.url || "#"}
                {...(item.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{item.title}</h3>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
