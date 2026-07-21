import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Termos de Uso | ShieldCheck",
  description: "Termos e condições para o uso da plataforma ShieldCheck.",
}

const sections = [
  {
    title: "1. Aceitação dos termos",
    body: "Ao utilizar o ShieldCheck, você concorda com estes Termos de Uso. Se não concordar, não utilize a plataforma.",
  },
  {
    title: "2. Uso permitido",
    body: "O ShieldCheck deve ser usado apenas para verificar dados dos quais você é o titular ou tem autorização para verificar. É proibido usar o serviço para investigar terceiros sem consentimento.",
  },
  {
    title: "3. Natureza das informações",
    body: "As verificações são baseadas em bases públicas de vazamentos documentados. Não garantimos que todos os vazamentos existentes estejam cobertos, e a ausência de resultados não significa segurança absoluta.",
  },
  {
    title: "4. Contas de usuário",
    body: "Você é responsável por manter a confidencialidade das suas credenciais de acesso e por todas as atividades realizadas na sua conta.",
  },
  {
    title: "5. Limitação de responsabilidade",
    body: "O ShieldCheck é uma ferramenta de conscientização e prevenção. Não nos responsabilizamos por danos decorrentes de vazamentos de dados originados em terceiros.",
  },
  {
    title: "6. Alterações nos termos",
    body: "Podemos atualizar estes termos periodicamente. Alterações relevantes serão comunicadas aos usuários com conta.",
  },
]

export default function TermosPage() {
  return (
    <PageShell
      eyebrow="Segurança"
      title="Termos de Uso"
      description="Última atualização: janeiro de 2026. Leia com atenção as condições para uso da nossa plataforma."
    >
      <div className="flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </PageShell>
  )
}
