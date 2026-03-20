"use client"

import { useState } from "react"
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react"

const EMAIL = "fcarducci20@gmail.com"

const externalLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/francesco-carducci",
    href: "https://www.linkedin.com/in/francesco-carducci-0b8b41140/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/fcarducci",
    href: "https://github.com/fcarducci",
  },
]

const budgetOptions = [
  { value: "", label: "Presupuesto estimado" },
  { value: "<1000", label: "< 1.000€" },
  { value: "1000-5000", label: "1.000 – 5.000€" },
  { value: "5000+", label: "5.000€+" },
  { value: "hire", label: "Incorporación a equipo" },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  function handleCopyEmail() {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch("https://formspree.io/f/xojkrlbe", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })

      if (res.ok) {
        setSubmitted(true)
        form.reset()
      } else {
        setError("Hubo un problema al enviar. Por favor escríbeme directamente a fcarducci20@gmail.com")
      }
    } catch {
      setError("Error de conexión. Por favor escríbeme directamente a fcarducci20@gmail.com")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-padding max-w-6xl mx-auto">
      {/* Availability badge */}
      <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground tracking-widest uppercase font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Disponible para proyectos
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left: heading + form */}
        <div>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance leading-tight">
            Hablemos de tu<br />próximo proyecto.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
            Si estás buscando un desarrollador backend con visión técnica real, que entienda de negocio y que sepa cuándo usar IA y cuándo no —{" "}
            <span className="text-foreground font-medium">estás en el lugar correcto</span>.
          </p>

          {/* Contact form */}
          {submitted ? (
            <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50 text-center">
              <p className="text-sm font-medium text-emerald-700">
                ¡Mensaje enviado! Te respondo en menos de 24h.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4"
              noValidate
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs text-muted-foreground font-medium tracking-wide">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs text-muted-foreground font-medium tracking-wide">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="budget" className="text-xs text-muted-foreground font-medium tracking-wide">
                  Presupuesto
                </label>
                <select
                  id="budget"
                  name="budget"
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition appearance-none cursor-pointer"
                >
                  {budgetOptions.map((o) => (
                    <option key={o.value} value={o.value} disabled={o.value === ""}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs text-muted-foreground font-medium tracking-wide">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Cuéntame sobre tu proyecto..."
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 leading-relaxed">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white transition-opacity hover:opacity-90 mt-1 disabled:opacity-60"
                style={{ backgroundColor: "var(--brand)" }}
              >
                {loading ? "Enviando..." : "Enviar mensaje →"}
              </button>
            </form>
          )}
        </div>

        {/* Right: contact links — aligned to same start height as form */}
        <div className="flex flex-col gap-4">
          {/* Spacer that matches heading + paragraph height so cards start at form top */}
          <div className="hidden md:block" style={{ height: "calc(2rem + 1.5rem + 3.5rem + 4rem + 2rem)" }} aria-hidden />

          {/* Email — copy to clipboard */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors text-left w-full"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "var(--badge-bg)" }}
            >
              <Mail size={18} style={{ color: "var(--brand)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Email</p>
              <p className="text-sm text-foreground font-medium truncate">{EMAIL}</p>
            </div>
            <span className="text-xs font-medium shrink-0 transition-colors"
              style={{ color: copied ? "#16a34a" : "var(--slate-mid)" }}>
              {copied ? "Copiado" : "Copiar"}
            </span>
          </button>

          {/* External links */}
          {externalLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "var(--badge-bg)" }}
                >
                  <Icon size={18} style={{ color: "var(--brand)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-0.5">{link.label}</p>
                  <p className="text-sm text-foreground font-medium truncate">{link.value}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                />
              </a>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-serif text-lg text-foreground">
          Francesco<span style={{ color: "var(--brand)" }}>.</span>
        </p>
        <p className="text-xs text-muted-foreground text-center">
          Diseñado y construido con criterio. {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/francesco-carducci-0b8b41140/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://github.com/fcarducci"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="mailto:fcarducci20@gmail.com"
            aria-label="Email"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </footer>
    </section>
  )
}
