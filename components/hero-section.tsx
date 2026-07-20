import { ShieldCheck, Lock, Zap, AlertTriangle, Database } from "lucide-react"
import { SearchForm } from "@/components/search-form"

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {/* Left column */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-xs font-medium text-primary">Monitoramento ativo 24/7</span>
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Descubra se você já foi <span className="text-primary">alvo de hackers</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground lg:text-lg">
            Verifique se seu e-mail ou número de telefone apareceram em vazamentos de dados públicos.
            Receba um relatório detalhado e proteja-se antes que seja tarde.
          </p>

          <div className="mt-8">
            <SearchForm />
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Verificação gratuita</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-primary" />
              <span>Dados criptografados</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-primary" />
              <span>Relatório instantâneo</span>
            </div>
          </div>
        </div>

        {/* Right column - preview card */}
        <div className="relative">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-primary/5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">relatorio_seguranca.log</span>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="font-semibold text-foreground">3 vazamentos encontrados</p>
                <p className="text-sm text-muted-foreground">Score de segurança: 32/100</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {[
                { label: "LinkedIn (2021)", tag: "ALTA", danger: true },
                { label: "Facebook (2021)", tag: "ALTA", danger: true },
                { label: "Adobe (2013)", tag: "MÉDIA", danger: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5"
                >
                  <span className="flex items-center gap-2 text-sm text-foreground">
                    <Database className="h-4 w-4 text-muted-foreground" />
                    {item.label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      item.danger ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Exemplo de relatório — faça sua análise para ver o seu
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
