const experiences = [
  {
    role: "Jefe de Departamento Backend",
    company: "Gyoza Technology Studio",
    period: "Feb 2021 — Presente",
    location: "España · Remoto",
    color: "bg-lavender",
    highlights: [
      "Liderazgo del equipo backend: code reviews, mentoría y validación de desarrollos para garantizar calidad y entregas puntuales por sprint.",
      "Interlocutor técnico con clientes: traduzco requisitos de negocio en arquitecturas viables y sostenibles.",
      "CI/CD en producción con tasa de éxito significativa en cada release, minimizando errores en entornos productivos.",
      "Diseño de estrategias de crecimiento sostenible basadas en arquitectura limpia y modular, reduciendo tiempos de onboarding de nuevos devs.",
    ],
    tags: ["Symfony", "PHP", "Docker", "CI/CD", "Scrum", "Liderazgo"],
  },
  {
    role: "Backend Developer",
    company: "Gyoza Technology Studio",
    period: "Feb 2021 — Presente",
    location: "España · Remoto",
    color: "bg-mint",
    highlights: [
      "Diseño y desarrollo de APIs RESTful con Symfony consumidas por frontends de alto tráfico.",
      "Integración de pasarelas de pago: Stripe, Redsys y Paycomet bajo normativas PCI-DSS, incrementando la tasa de pagos exitosos.",
      "Sistemas de autenticación 2FA vía email y SMS, cumpliendo estándares de seguridad modernos.",
      "Disponibilidad del 99.9% y reducción del 40% en tickets de soporte en APIs de clientes clave.",
    ],
    tags: ["API REST", "Stripe", "Redsys", "2FA", "Seguridad", "MySQL"],
  },
  {
    role: "Fullstack Developer",
    company: "Global Alumni",
    period: "Ago 2020 — Feb 2021",
    location: "España · Remoto",
    color: "bg-rose-pastel",
    highlights: [
      "Desarrollo de aplicaciones web a medida: HTML5, CSS3, JavaScript, React, PHP Symfony y MySQL.",
      "Integración de APIs externas como HubSpot y Salesforce CRM, optimizando la sincronización de datos entre sistemas.",
    ],
    tags: ["React", "PHP", "Salesforce", "HubSpot", "MySQL"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
          — Experiencia
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-16 text-balance leading-tight">
          Trayectoria profesional
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative md:pl-20">
                {/* Timeline dot */}
                <div
                  className={`hidden md:block absolute left-4 top-1 w-5 h-5 rounded-full border-2 border-background ${exp.color}`}
                />

                <div className="p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-medium text-lg text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-primary font-medium text-sm">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-muted-foreground">{exp.period}</p>
                      <p className="text-xs text-muted-foreground">{exp.location}</p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag-tech">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-primary mb-6">
              — Formación
            </p>
            <div className="flex flex-col gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border">
                <p className="font-medium text-foreground text-sm">Fullstack Developer</p>
                <p className="text-primary text-xs mt-0.5">Bootcamp Upgrade Hub España · 2020</p>
              </div>
              <div className="p-5 rounded-2xl bg-card border border-border">
                <p className="font-medium text-foreground text-sm">Ingeniería Civil</p>
                <p className="text-primary text-xs mt-0.5">Universidad de Carabobo, Venezuela · 2018</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-primary mb-6">
              — Idiomas
            </p>
            <div className="flex flex-col gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border flex items-center justify-between">
                <p className="font-medium text-foreground text-sm">Castellano</p>
                <span className="tag bg-lavender text-foreground border border-border">Nativo</span>
              </div>
              <div className="p-5 rounded-2xl bg-card border border-border flex items-center justify-between">
                <p className="font-medium text-foreground text-sm">Inglés</p>
                <span className="tag bg-muted text-muted-foreground border border-border">Técnico funcional · En progreso</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
