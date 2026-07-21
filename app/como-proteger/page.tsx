import type { Metadata } from "next"
import { KeyRound, Smartphone, RefreshCw, Mail, Eye, ShieldAlert } from "lucide-react"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Como Proteger-se | ShieldCheck",
  description: "Guia prático de segurança digital para proteger suas contas e sua identidade contra vazamentos.",
}

const tips = [
  {
    icon: KeyRound,
    title: "Use senhas fortes e únicas",
    body: "Nunca reutilize a mesma senha em serviços diferentes. Prefira senhas longas com letras, números e símbolos, ou use um gerenciador de senhas.",
  },
  {
    icon: Smartphone,
    title: "Ative a verificação em duas etapas",
    body: "A autenticação de dois fatores (2FA) adiciona uma camada extra de segurança, mesmo que sua senha vaze.",
  },
  {
    icon: RefreshCw,
    title: "Troque senhas comprometidas",
    body: "Se a verificação indicar que seus dados vazaram, troque imediatamente a senha dos serviços afetados.",
  },
  {
    icon: Mail,
    title: "Desconfie de e-mails suspeitos",
    body: "Nunca clique em links ou baixe anexos de remetentes desconhecidos. Golpes de phishing tentam roubar suas credenciais.",
  },
  {
    icon: Eye,
    title: "Monitore suas contas",
    body: "Acompanhe regularmente atividades incomuns e ative alertas de login nos serviços que você usa.",
  },
  {
    icon: ShieldAlert,
    title: "Mantenha tudo atualizado",
    body: "Atualize sistemas operacionais e aplicativos com frequência para corrigir vulnerabilidades de segurança.",
  },
]

export default function ComoProtegerPage() {
  return (
    <PageShell
      eyebrow="Guia"
      title="Como Proteger-se"
      description="Passos práticos para reduzir o risco de ter sua identidade digital comprometida."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {tips.map((tip) => (
          <div key={tip.title} className="rounded-xl border border-border bg-card p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
              <tip.icon className="h-5 w-5 text-primary" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-foreground">{tip.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{tip.body}</p>
          </div>
        ))}
      </div>
    </PageShell>
  )
}
