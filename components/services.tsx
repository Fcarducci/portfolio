import { Shield, Zap, Brain, Code2, CreditCard, Users } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "APIs RESTful robustas",
    description:
      "Diseño y desarrollo de APIs con Symfony y Node.js, pensadas para alto tráfico, fácil mantenimiento y evolución sin deuda técnica.",
  },
  {
    icon: CreditCard,
    title: "Pasarelas de pago",
    description:
      "Integración de Stripe, Redsys y Paycomet bajo normativas PCI-DSS. Flujos de checkout personalizados, webhooks y gestión de errores.",
  },
  {
    icon: Shield,
    title: "Seguridad & autenticación",
    description:
      "Implementación de 2FA (email/SMS), gestión de sesiones seguras, protección contra ataques comunes y auditoría de endpoints.",
  },
  {
    icon: Brain,
    title: "Integración de IA con criterio",
    description:
      "Incorporo modelos de IA en productos reales: con validación de outputs, control de costes, fallbacks robustos y responsabilidad técnica en cada capa.",
  },
  {
    icon: Zap,
    title: "Arquitectura escalable",
    description:
      "Diseño modular y limpio que permite crecer sin reescribir. Onboarding rápido para nuevos devs y documentación técnica útil.",
  },
  {
    icon: Users,
    title: "Consultoría técnica & liderazgo",
    description:
      "Acompañamiento técnico a equipos, code reviews, mentoría de devs junior y representación técnica en reuniones con clientes.",
  },
]

export function Services() {
  return (
    <section id="services" className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
          — Servicios
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance leading-tight">
            Lo que puedo<br />hacer por ti
          </h2>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed shrink-0">
            Ya sea para un proyecto puntual, una consultoría o incorporarme a tu equipo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--badge-bg)" }}
                >
                  <Icon size={18} style={{ color: "var(--brand)" }} />
                </div>
                <h3 className="font-medium text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Contextual CTA */}
        <div
          className="mt-10 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ backgroundColor: "var(--badge-bg)" }}
        >
          <p className="text-sm font-medium text-foreground">
            ¿Tienes un proyecto en mente?
          </p>
          <a
            href="mailto:fcarducci20@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border text-sm font-medium transition-colors hover:bg-[--brand] hover:text-white hover:border-[--brand]"
            style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
          >
            Hablemos →
          </a>
        </div>
      </div>
    </section>
  )
}
