import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "Blog | ShieldCheck",
  description: "Artigos e novidades sobre segurança digital, vazamentos de dados e proteção de identidade.",
}

const posts = [
  {
    category: "Segurança",
    title: "Como saber se sua senha foi vazada",
    excerpt:
      "Entenda os sinais de que suas credenciais podem ter sido expostas e o que fazer para se proteger imediatamente.",
    date: "12 de janeiro de 2026",
  },
  {
    category: "Privacidade",
    title: "Por que você nunca deve reutilizar senhas",
    excerpt:
      "Um único vazamento pode comprometer várias contas quando você repete senhas. Veja como isso acontece na prática.",
    date: "5 de janeiro de 2026",
  },
  {
    category: "Prevenção",
    title: "Guia completo de autenticação em duas etapas",
    excerpt:
      "A 2FA é uma das defesas mais eficazes contra invasões. Aprenda a ativá-la nos principais serviços.",
    date: "28 de dezembro de 2025",
  },
  {
    category: "Ameaças",
    title: "Os maiores vazamentos de dados da história",
    excerpt:
      "Relembramos incidentes que expuseram bilhões de credenciais e as lições que ficaram para os usuários.",
    date: "20 de dezembro de 2025",
  },
]

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="Blog"
      title="Novidades e Segurança"
      description="Conteúdos para você entender ameaças digitais e manter sua identidade protegida."
    >
      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article
            key={post.title}
            className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</p>
            <h2 className="mt-2 text-lg font-semibold text-foreground">{post.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{post.excerpt}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{post.date}</span>
              <span className="inline-flex items-center gap-1 text-sm text-primary">
                Ler artigo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Quer verificar seus dados agora?{" "}
        <Link href="/#inicio" className="text-primary hover:underline">
          Faça uma verificação gratuita
        </Link>
        .
      </p>
    </PageShell>
  )
}
