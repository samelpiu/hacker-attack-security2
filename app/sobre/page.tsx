import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Sobre Nós | ShieldCheck",
  description: "Conheça a missão do ShieldCheck: tornar a segurança digital acessível a todos.",
}

const stats = [
  { value: "+15 bilhões", label: "de credenciais monitoradas" },
  { value: "24/7", label: "de monitoramento contínuo" },
  { value: "100%", label: "focado em privacidade" },
]

export default function SobrePage() {
  return (
    <PageShell
      eyebrow="Sobre"
      title="Sobre Nós"
      description="O ShieldCheck nasceu com uma missão simples: dar às pessoas o poder de saber se seus dados foram expostos e como se proteger."
    >
      <div className="flex flex-col gap-8">
        <section>
          <h2 className="text-lg font-semibold text-foreground">Nossa missão</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Vazamentos de dados acontecem todos os dias, mas a maioria das pessoas não sabe quando é afetada. Criamos
            uma ferramenta simples e transparente que cruza seus dados com vazamentos reais e documentados, ajudando
            você a agir antes que seja tarde.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">O que fazemos</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Verificamos e-mails e telefones contra bases públicas de vazamentos, oferecemos monitoramento contínuo com
            alertas em tempo real e fornecemos orientações práticas de segurança para todos os perfis de usuário.
          </p>
        </section>

        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-6 text-center">
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 text-center">
          <h2 className="text-lg font-semibold text-foreground">Pronto para verificar seus dados?</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Faça uma verificação gratuita agora e descubra se sua identidade digital está segura.
          </p>
          <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/#inicio">Verificar agora</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  )
}
