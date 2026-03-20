const steps = [
  {
    number: "01",
    title: "Llamada inicial",
    description: "30 min para entender tu proyecto y contexto técnico.",
  },
  {
    number: "02",
    title: "Propuesta técnica",
    description: "Arquitectura, stack, plazos y presupuesto claros.",
  },
  {
    number: "03",
    title: "Desarrollo iterativo",
    description: "Entregas semanales, comunicación directa, sin sorpresas.",
  },
  {
    number: "04",
    title: "Entrega & soporte",
    description: "Deploy, documentación y acompañamiento post-lanzamiento.",
  },
]

export function Process() {
  return (
    <section id="process" className="section-padding max-w-6xl mx-auto">
      <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
        — Proceso
      </p>
      <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance leading-tight mb-16">
        Cómo trabajo
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col gap-4">
            {/* Number circle */}
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0"
              style={{ backgroundColor: "var(--brand)" }}
              aria-hidden="true"
            >
              {step.number}
            </div>

            {/* Connector line — only between items on desktop */}
            <div className="hidden lg:block" />

            <div>
              <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Horizontal connector for desktop — decorative */}
      <div
        className="hidden lg:flex items-center gap-0 mt-0 -mt-[calc(theme(spacing.8)+theme(spacing.11)+2.25rem)] mb-[calc(theme(spacing.8)+theme(spacing.11)+2.25rem)] pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}
