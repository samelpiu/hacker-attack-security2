import type { Metadata } from "next"
import Link from "next/link"
import { Mail, MessageCircleQuestion, BookOpen } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { SupportForm } from "@/components/support-form"

export const metadata: Metadata = {
  title: "Suporte | ShieldCheck",
  description: "Precisa de ajuda? Fale com a equipe de suporte do ShieldCheck.",
}

const quickLinks = [
  { icon: MessageCircleQuestion, title: "Perguntas frequentes", desc: "Respostas rápidas para as dúvidas mais comuns.", href: "/faq" },
  { icon: BookOpen, title: "Como proteger-se", desc: "Guia prático de segurança digital.", href: "/como-proteger" },
  { icon: Mail, title: "Reportar ameaça", desc: "Denuncie um golpe ou atividade suspeita.", href: "/reportar" },
]

export default function SuportePage() {
  return (
    <PageShell
      eyebrow="Contato"
      title="Suporte"
      description="Estamos aqui para ajudar. Consulte os recursos rápidos ou envie uma mensagem para a nossa equipe."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {quickLinks.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30"
          >
            <link.icon className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-semibold text-foreground">{link.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{link.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-foreground">Envie uma mensagem</h2>
        <p className="mt-1 text-sm text-muted-foreground">Responderemos no e-mail informado o mais rápido possível.</p>
        <div className="mt-4">
          <SupportForm />
        </div>
      </div>
    </PageShell>
  )
}
