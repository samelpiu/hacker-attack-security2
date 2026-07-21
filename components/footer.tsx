import { Shield } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">ShieldCheck</span>
            </div>
            <p className="mt-3 leading-relaxed text-sm text-muted-foreground">
              Sistema avançado de segurança digital para proteger sua identidade contra ameaças cibernéticas.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Produto</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><Link href="/#inicio" className="text-sm text-muted-foreground hover:text-foreground">Verificar Email</Link></li>
              <li><Link href="/#inicio" className="text-sm text-muted-foreground hover:text-foreground">Verificar Telefone</Link></li>
              <li><Link href="/#recursos" className="text-sm text-muted-foreground hover:text-foreground">Recursos</Link></li>
              <li><Link href="/#recursos" className="text-sm text-muted-foreground hover:text-foreground">Monitoramento</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Segurança</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><Link href="/privacidade" className="text-sm text-muted-foreground hover:text-foreground">Política de Privacidade</Link></li>
              <li><Link href="/termos" className="text-sm text-muted-foreground hover:text-foreground">Termos de Uso</Link></li>
              <li><Link href="/como-proteger" className="text-sm text-muted-foreground hover:text-foreground">Como Proteger-se</Link></li>
              <li><Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contato</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><Link href="/suporte" className="text-sm text-muted-foreground hover:text-foreground">Suporte</Link></li>
              <li><Link href="/reportar" className="text-sm text-muted-foreground hover:text-foreground">Reportar Ameaça</Link></li>
              <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link></li>
              <li><Link href="/sobre" className="text-sm text-muted-foreground hover:text-foreground">Sobre Nós</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 ShieldCheck. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            Sistemas operacionais — Monitoramento ativo
          </div>
        </div>
      </div>
    </footer>
  )
}
