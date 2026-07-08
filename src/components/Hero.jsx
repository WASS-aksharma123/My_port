import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { profile, heroTech } from "../data/portfolio"

const ROLES = ["Frontend Developer", "React.js Developer", "UI Engineer"]

function useTypewriter(words, speed = 90, pause = 1600) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === "") {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
        )
      }, deleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, speed, pause])

  return text
}

const codeLines = [
  { t: "const ", a: "developer", b: " = {" },
  { t: "  name: ", a: "'Akash Kumar Sharma',", indent: true },
  { t: "  role: ", a: "'Frontend Developer',", indent: true },
  { t: "  stack: ", a: "['React', 'JS', 'Tailwind'],", indent: true },
  { t: "  location: ", a: "'Kolkata, India',", indent: true },
  { t: "  available: ", a: "true,", indent: true },
  { t: "}" },
]

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.4]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Hello, I&apos;m
          </span>

          <div className="space-y-2">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {profile.name}
            </h1>
            <p className="flex h-9 items-center font-mono text-lg text-primary sm:text-xl md:text-2xl">
              <span className="text-muted-foreground">{"> "}</span>
              <span className="ml-2">{typed}</span>
              <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary" aria-hidden="true" />
            </p>
          </div>

          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{profile.intro}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-3 pt-2">
            {[
              { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
              { icon: Github, href: profile.github, label: "GitHub" },
              { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: code editor mock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="animate-float rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">developer.js</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
              <code>
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="whitespace-pre"
                  >
                    <span className="mr-4 select-none text-muted-foreground/50">{i + 1}</span>
                    <span className="text-sky-400">{line.t}</span>
                    <span className="text-primary">{line.a}</span>
                    <span className="text-foreground">{line.b}</span>
                  </motion.div>
                ))}
              </code>
            </pre>
          </div>

          {/* Floating tech chips */}
          {heroTech.map((tech, i) => {
            const positions = [
              "-left-3 top-10",
              "-right-3 top-24",
              "-left-4 bottom-20",
              "right-6 -bottom-4",
              "left-1/2 -top-4 -translate-x-1/2",
            ]
            return (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.15 }}
                className={`absolute ${positions[i]} rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-xs text-primary shadow-lg backdrop-blur`}
              >
                {tech}
              </motion.span>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
