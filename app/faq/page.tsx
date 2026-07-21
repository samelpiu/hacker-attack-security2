import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "FAQ | ShieldCheck",
  description: "Perguntas frequentes sobre verificação de vazamentos, monitoramento e privacidade no ShieldCheck.",
}

const faqs = [
  {
    q: "Como o ShieldCheck verifica se meus dados vazaram?",
    a: "Cruzamos o e-mail ou telefone informado com bases públicas de vazamentos conhecidos (como LinkedIn, Adobe e outros incidentes documentados). Mostramos em quais vazamentos suas credenciais apareceram e o tipo de dado exposto.",
  },
  {
    q: "O ShieldCheck armazena minha senha?",
    a: "Não. Nunca pedimos nem armazenamos suas senhas reais. A verificação usa apenas o e-mail ou número de telefone para cruzar com bases de vazamentos.",
  },
  {
    q: "A verificação é gratuita?",
    a: "A verificação básica de e-mail e telefone é gratuita. O monitoramento contínuo e os alertas em tempo real exigem uma conta gratuita.",
  },
  {
    q: "O que faço se meus dados apareceram em um vazamento?",
    a: "Recomendamos trocar imediatamente a senha dos serviços afetados, ativar a verificação em duas etapas e nunca reutilizar senhas. Veja o guia completo na página Como Proteger-se.",
  },
  {
    q: "Com que frequência as bases de dados são atualizadas?",
    a: "Nossas bases são atualizadas continuamente conforme novos vazamentos são documentados publicamente. Usuários com conta recebem alertas quando um novo vazamento envolve seus dados.",
  },
  {
    q: "Meus dados de verificação ficam visíveis para outras pessoas?",
    a: "Não. Os resultados da sua verificação são privados e vinculados apenas à sua conta. Consulte nossa Política de Privacidade para detalhes.",
  },
]

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="Ajuda"
      title="Perguntas Frequentes"
      description="Tudo o que você precisa saber sobre como o ShieldCheck protege sua identidade digital."
    >
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-left text-foreground">{item.q}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </PageShell>
  )
}
