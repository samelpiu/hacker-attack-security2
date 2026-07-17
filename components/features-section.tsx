import { Eye, Bell, Database, Shield } from "lucide-react"

const features = [
  {
    icon: Eye,
    title: "Monitoramento de Vazamentos",
    description:
      "Escaneamos continuamente bancos de dados e vazamentos conhecidos para verificar se suas credenciais foram expostas.",
  },
  {
    icon: Bell,
    title: "Alertas em Tempo Real",
    description:
      "Receba notificacoes instantaneas quando detectarmos qualquer atividade suspeita relacionada ao seu email ou numero.",
  },
  {
    icon: Database,
    title: "Base de Vazamentos Reais",
    description:
      "Cruzamos seus dados com vazamentos publicos reais como LinkedIn, Facebook, Adobe e outros incidentes documentados.",
  },
  {
    icon: Shield,
    title: "Protecao Proativa",
    description:
      "Recomendacoes personalizadas de seguranca baseadas no seu perfil de risco e historico de ameacas.",
  },
]

export function FeaturesSection() {
  return (
    <section id="recursos" className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Recursos</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Protecao completa contra ameacas digitais
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Nosso sistema analisa multiplas fontes de dados para garantir que sua identidade digital esta protegida.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
