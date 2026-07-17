import { redirect } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { Mail, Phone, ShieldCheck, ShieldAlert, Info, Clock, Search } from "lucide-react"

type ScanRow = {
  id: string
  scan_type: string
  query: string
  status: string
  score: number
  breach_count: number
  created_at: string
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default async function ContaPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: history } = await supabase
    .from("scan_history")
    .select("id, scan_type, query, status, score, breach_count, created_at")
    .order("created_at", { ascending: false })
    .limit(50)

  const scans = (history ?? []) as ScanRow[]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 lg:px-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-foreground">Minha conta</h1>
          <p className="text-sm text-muted-foreground">
            Conectado como <span className="font-medium text-foreground">{user.email}</span>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/#inicio">
              <Search className="h-4 w-4" />
              Nova analise
            </Link>
          </Button>
        </div>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Historico de analises</h2>

          {scans.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
              <Clock className="h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Voce ainda nao fez nenhuma analise. Suas verificacoes aparecerao aqui.
              </p>
              <Button asChild size="sm" className="mt-1 bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/#inicio">Fazer primeira analise</Link>
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {scans.map((scan) => (
                <li key={scan.id}>
                  <Link
                    href={`/analise?tipo=${encodeURIComponent(scan.scan_type)}&q=${encodeURIComponent(scan.query)}`}
                    className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary">
                      {scan.scan_type === "email" ? (
                        <Mail className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Phone className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-sm font-medium text-foreground">{scan.query}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatDate(scan.created_at)}
                      </p>
                    </div>

                    <StatusBadge status={scan.status} breachCount={scan.breach_count} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

function StatusBadge({ status, breachCount }: { status: string; breachCount: number }) {
  if (status === "compromised") {
    return (
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-destructive/15 px-3 py-1 text-xs font-bold text-destructive">
        <ShieldAlert className="h-3.5 w-3.5" />
        {breachCount} {breachCount === 1 ? "vazamento" : "vazamentos"}
      </span>
    )
  }
  if (status === "safe") {
    return (
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
        <ShieldCheck className="h-3.5 w-3.5" />
        Seguro
      </span>
    )
  }
  return (
    <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-warning/15 px-3 py-1 text-xs font-bold text-warning">
      <Info className="h-3.5 w-3.5" />
      Informativo
    </span>
  )
}
