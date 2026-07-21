import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Política de Privacidade | ShieldCheck",
  description: "Como o ShieldCheck coleta, usa e protege seus dados pessoais.",
}

const sections = [
  {
    title: "1. Dados que coletamos",
    body: "Coletamos apenas o e-mail ou número de telefone que você informa para verificação, além de dados de conta (e-mail de cadastro) caso você crie uma conta. Não coletamos nem armazenamos suas senhas reais.",
  },
  {
    title: "2. Como usamos seus dados",
    body: "Utilizamos os dados informados exclusivamente para cruzar com bases públicas de vazamentos e apresentar os resultados da verificação. Para usuários com conta, usamos o e-mail para enviar alertas de segurança.",
  },
  {
    title: "3. Compartilhamento de dados",
    body: "Não vendemos nem compartilhamos seus dados pessoais com terceiros para fins de marketing. Dados podem ser compartilhados apenas quando exigido por lei ou ordem judicial.",
  },
  {
    title: "4. Armazenamento e segurança",
    body: "Os dados são armazenados de forma criptografada e o acesso é restrito. Resultados de verificação ficam vinculados apenas à sua conta e não são visíveis para outros usuários.",
  },
  {
    title: "5. Seus direitos",
    body: "Você pode solicitar a exclusão da sua conta e dos dados associados a qualquer momento entrando em contato com o suporte.",
  },
]

export default function PrivacidadePage() {
  return (
    <PageShell
      eyebrow="Segurança"
      title="Política de Privacidade"
      description="Última atualização: janeiro de 2026. Levamos sua privacidade a sério e explicamos aqui, de forma clara, como tratamos seus dados."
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
