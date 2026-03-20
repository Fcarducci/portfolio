"use client"

const projects = [
  {
    name: "Goiko",
    category: "Restauración · E-commerce",
    description:
      "Plataforma de pedidos y reservas para la cadena de hamburgueserías premium. Backend robusto con API REST en Symfony, gestión de stock en tiempo real y pasarela de pago integrada.",
    tags: ["Symfony", "API REST", "Stripe", "MySQL"],
    impact: "Resultado: disponibilidad 99.9%, integración de pagos sin incidencias desde lanzamiento.",
    confidential: true,
  },
  {
    name: "Enasui",
    category: "SaaS · Gestión",
    description:
      "Sistema de gestión empresarial con autenticación 2FA, roles de usuario, dashboards de métricas y sincronización con servicios de terceros.",
    tags: ["Symfony", "2FA", "API REST", "Docker"],
    impact: "Resultado: onboarding de nuevos usuarios reducido un 60% con 2FA automático.",
    confidential: true,
  },
  {
    name: "Manolo Bakes",
    category: "Retail · Pastelería Premium",
    description:
      "Tienda online con catálogo dinámico, sistema de pedidos personalizados, pasarela de pago (Redsys) y lógica de logística integrada.",
    tags: ["PHP", "Redsys", "Logística API", "MySQL"],
    impact: "Resultado: sistema de pedidos activo con cero caídas en temporada alta.",
    confidential: true,
  },
  {
    name: "Edented",
    category: "Healthtech · Dental",
    description:
      "Plataforma para clínicas dentales: gestión de pacientes, citas, historial clínico y sistema de notificaciones vía email y SMS.",
    tags: ["Symfony", "SMS Gateway", "2FA", "Docker"],
    impact: "Resultado: notificaciones SMS/email con tasa de entrega del 98%.",
    confidential: true,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding max-w-6xl mx-auto">
      <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
        — Proyectos
      </p>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance leading-tight">
          Trabajos seleccionados
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed shrink-0">
          Proyectos reales con clientes reales.{" "}
          <span className="italic">Algunos detalles son confidenciales</span>{" "}
          por acuerdo con las empresas.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <article
            key={i}
            className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-sm transition-all duration-300 flex flex-col"
          >
            {/* Accent bar */}
            <div
              className="absolute top-0 left-6 right-6 h-0.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: "var(--brand)" }}
            />

            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-serif text-2xl text-foreground">{project.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 tracking-wide">
                  {project.category}
                </p>
              </div>
              {project.confidential && (
                <span className="tag bg-muted text-muted-foreground border border-border shrink-0">
                  NDA
                </span>
              )}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
              {project.description}
            </p>

            {/* Impact line */}
            <p className="text-[13px] font-semibold mb-5" style={{ color: "var(--brand)" }}>
              {"→ "}{project.impact}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-tech">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Contextual CTA */}
      <div
        className="mt-10 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{ backgroundColor: "var(--badge-bg)" }}
      >
        <p className="text-sm font-medium text-foreground">
          ¿Quieres algo similar para tu producto?
        </p>
        <a
          href="mailto:fcarducci20@gmail.com"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border text-sm font-medium transition-colors hover:bg-[--brand] hover:text-white hover:border-[--brand]"
          style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
        >
          Hablemos →
        </a>
      </div>
    </section>
  )
}
