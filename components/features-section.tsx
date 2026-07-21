import { Eye, Bell, Database, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Eye,
    title: "Monitoramento de Vazamentos",
    description:
      "Escaneamos continuamente bancos de dados e vazamentos conhecidos para verificar se suas credenciais foram expostas.",
    href: "/#inicio",
    cta: "Verificar agora",
  },
  {
    icon: Bell,
    title: "Alertas em Tempo Real",
    description:
      "Receba notificações instantâneas quando detectarmos qualquer atividade suspeita relacionada ao seu e-mail ou número.",
    href: "/auth/sign-up",
    cta: "Ativar alertas",
  },
  {
    icon: Database,
    title: "Base de Vazamentos Reais",
    description:
      "Cruzamos seus dados com vazamentos públicos reais como LinkedIn, Facebook, Adobe e outros incidentes documentados.",
    href: "/blog",
    cta: "Ver incidentes",
  },
  {
    icon: Shield,
    title: "Proteção Proativa",
    description:
      "Recomendações personalizadas de segurança baseadas no seu perfil de risco e histórico de ameaças.",
    href: "/como-proteger",
    cta: "Como proteger-se",
  },
]

export function FeaturesSection() {
  return (
    <section id="recursos" className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Recursos</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Proteção completa contra ameaças digitais
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Nosso sistema analisa múltiplas fontes de dados para garantir que sua identidade digital está protegida.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{feature.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                {feature.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
