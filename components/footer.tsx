import { Shield } from "lucide-react"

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
              Sistema avancado de seguranca digital para proteger sua identidade contra ameacas ciberneticas.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Produto</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><a href="#inicio" className="text-sm text-muted-foreground hover:text-foreground">Verificar Email</a></li>
              <li><a href="#inicio" className="text-sm text-muted-foreground hover:text-foreground">Verificar Telefone</a></li>
              <li><a href="#recursos" className="text-sm text-muted-foreground hover:text-foreground">Recursos</a></li>
              <li><a href="#recursos" className="text-sm text-muted-foreground hover:text-foreground">Monitoramento</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Seguranca</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Politica de Privacidade</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Termos de Uso</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Como Proteger-se</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contato</h4>
            <ul className="mt-3 flex flex-col gap-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Suporte</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Reportar Ameaca</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Sobre Nos</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 ShieldCheck. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            Sistemas operacionais - Monitoramento ativo
          </div>
        </div>
      </div>
    </footer>
  )
}
