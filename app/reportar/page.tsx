import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { SupportForm } from "@/components/support-form"

export const metadata: Metadata = {
  title: "Reportar Ameaça | ShieldCheck",
  description: "Denuncie golpes, tentativas de phishing ou atividades suspeitas para a equipe do ShieldCheck.",
}

export default function ReportarPage() {
  return (
    <PageShell
      eyebrow="Segurança"
      title="Reportar Ameaça"
      description="Encontrou um golpe, e-mail de phishing ou atividade suspeita? Envie os detalhes e nossa equipe irá analisar."
    >
      <SupportForm subjectLabel="Tipo de ameaça" />
    </PageShell>
  )
}
