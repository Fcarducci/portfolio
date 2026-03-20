const skills = [
  "PHP / Symfony",
  "API REST",
  "Node.js",
  "JavaScript",
  "MySQL / NoSQL",
  "Docker",
  "Git / CI/CD",
  "Stripe / Redsys",
  "Paycomet",
  "OpenAI / IA",
  "2FA / Seguridad",
  "Scrum / Agile",
  "Shell / Linux",
  "Postman",
]

const stats = [
  { value: "4+", label: "años de experiencia" },
  { value: "99.9%", label: "uptime en producción" },
  { value: "-40%", label: "reducción tickets soporte" },
  { value: "4", label: "proyectos activos" },
]

export function About() {
  return (
    <section id="about" className="section-padding max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left: text */}
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-primary mb-4">
            — Sobre mí
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 text-balance leading-tight">
            Código limpio,<br />productos que perduran.
          </h2>

          {/* Metrics — before paragraphs */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {stats.map((s) => (
              <div
                key={s.label}
                className="metric-card p-4 rounded-2xl bg-card border border-border"
              >
                <p className="font-serif text-3xl mb-1" style={{ color: "var(--brand)" }}>
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground leading-snug">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Text with avatar inline */}
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <div className="flex items-start gap-4">
              {/* Avatar FC */}
              <div
                className="shrink-0 w-20 h-20 rounded-full flex items-center justify-center text-white font-serif text-xl select-none"
                style={{ background: "var(--brand)" }}
                aria-label="Avatar de Francesco Carducci"
              >
                FC
              </div>
              <p>
                Soy ingeniero civil reconvertido en desarrollador backend — algo que puede sonar raro, pero que me dio una cosa que no enseñan en ningún bootcamp:{" "}
                <span className="text-foreground font-medium">
                  pensar en sistemas, no solo en funciones
                </span>
                .
              </p>
            </div>
            <p>
              Llevo más de 4 años en{" "}
              <span className="text-foreground font-medium">Gyoza Technology Studio</span>
              , donde pasé de desarrollador backend a liderar el departamento de desarrollo. Mi día a día es traducir necesidades de negocio en arquitectura técnica sostenible, mentorizar a mi equipo y hablar con clientes sin perder el rigor técnico.
            </p>
            <p>
              Mi relación con la IA no es la del que pega prompts y reza. Integro modelos con{" "}
              <span className="text-foreground font-medium">
                criterio: validación de outputs, gestión de errores, costes controlados y seguridad en cada capa
              </span>
              . Construyo con IA como lo que es: una herramienta potente que necesita un arquitecto detrás.
            </p>
          </div>
        </div>

        {/* Right: skills */}
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-primary mb-6">
            — Stack & herramientas
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="tag-tech">
                {skill}
              </span>
            ))}
          </div>

          {/* AI callout card */}
          <div
            className="mt-8 p-6 rounded-2xl border border-border relative overflow-hidden"
            style={{ backgroundColor: "var(--badge-bg)" }}
          >
            <div className="relative z-10">
              <p
                className="text-xs font-medium tracking-widest uppercase mb-3"
                style={{ color: "var(--brand)" }}
              >
                IA con criterio
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                No se trata de usar ChatGPT para escribir código. Se trata de diseñar sistemas donde la IA es un componente más —{" "}
                <strong>con fallbacks, con tests, con monitoreo y con responsabilidad técnica</strong>. Eso es lo que ofrezco.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
