"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-30"
          style={{ background: "var(--lavender)", filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full opacity-25"
          style={{ background: "var(--mint)", filter: "blur(80px)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-20"
          style={{ background: "var(--rose)", filter: "blur(100px)" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground tracking-widest uppercase font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Disponible para nuevos proyectos — GMT+2 España
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight text-foreground mb-6 text-balance">
            Backend Dev<br />
            <span className="text-primary">& AI Builder</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-4 text-pretty">
            Hola, soy{" "}
            <span className="text-foreground font-medium">Francesco Carducci</span>
            . Desarrollador backend con{" "}
            <span className="text-foreground font-medium">
              criterio técnico
            </span>
            , especializado en APIs robustas, pasarelas de pago e integración de IA
            — no como cualquiera, sino con{" "}
            <span className="text-foreground font-medium">
              seguridad real y productos que escalan
            </span>
            .
          </p>

          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-2">
            Actualmente Jefe de Departamento Backend en{" "}
            <span className="text-primary underline underline-offset-4">
              Gyoza Technology Studio
            </span>
            {"."}
          </p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-12">
            Llevo más de 4 años construyendo soluciones para marcas que sí reconoces.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Ver proyectos
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:bg-muted transition-colors"
            >
              Cuéntame tu proyecto
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/francesco-carducci-0b8b41140/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Francesco Carducci"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/fcarducci"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Francesco Carducci"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="mailto:fcarducci20@gmail.com"
              aria-label="Email de Francesco Carducci"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail size={20} />
            </a>
            <span className="h-px flex-1 max-w-16 bg-border" />
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              GMT+2 · España
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  )
}
