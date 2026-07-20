"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  ShieldAlert,
  Loader2,
  AlertTriangle,
  Clock,
  Users,
  ArrowLeft,
  Database,
  RotateCcw,
  Info,
  ExternalLink,
  KeyRound,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { typeLabels, type ScanResult } from "@/lib/scan"

const scanSteps = [
  "Conectando ao Have I Been Pwned...",
  "Cruzando o alvo com registros expostos...",
  "Verificando bases de vazamentos conhecidas...",
  "Calculando o nível de exposição...",
  "Gerando relatório de segurança...",
]

export function AnalysisReport({ tipo, query }: { tipo: string; query: string }) {
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [stepIndex, setStepIndex] = useState(0)

  useEffect(() => {
    let cancelled = false

    const stepTimer = setInterval(() => {
      setStepIndex((prev) => (prev < scanSteps.length - 1 ? prev + 1 : prev))
    }, 600)

    const started = Date.now()

    async function run() {
      try {
        const res = await fetch("/api/breaches", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: tipo, query }),
        })
        const data = await res.json()
        // Garante um tempo minimo de exibicao da animacao
        const elapsed = Date.now() - started
        const wait = Math.max(0, 2600 - elapsed)
        setTimeout(() => {
          if (cancelled) return
          clearInterval(stepTimer)
          if (!res.ok) {
            setError(data?.error ?? "Não foi possível concluir a análise.")
          } else {
            setResult(data as ScanResult)
          }
        }, wait)
      } catch {
        if (cancelled) return
        clearInterval(stepTimer)
        setError("Falha de conexão ao realizar a análise. Tente novamente.")
      }
    }

    run()

    return () => {
      cancelled = true
      clearInterval(stepTimer)
    }
  }, [tipo, query])

  if (error) {
    return <ErrorView message={error} />
  }

  if (!result) {
    return <ScanningView step={stepIndex} query={query} tipo={tipo} />
  }

  if (result.status === "info") {
    return <InfoView result={result} />
  }

  return <ReportView result={result} />
}

function ScanningView({ step, query, tipo }: { step: number; query: string; tipo: string }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      </div>
      <h1 className="mt-8 text-2xl font-bold text-foreground">Analisando segurança</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {typeLabels[tipo] ?? "Alvo"}: <span className="font-mono text-foreground">{query}</span>
      </p>

      <div className="mt-8 w-full max-w-md">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${((step + 1) / scanSteps.length) * 100}%` }}
          />
        </div>
        <p className="mt-4 font-mono text-sm text-muted-foreground">{scanSteps[step]}</p>
      </div>
    </div>
  )
}

function ErrorView({ message }: { message: string }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-destructive/20 bg-destructive/10">
        <AlertTriangle className="h-9 w-9 text-destructive" />
      </div>
      <h1 className="mt-6 text-2xl font-bold text-foreground">Não foi possível analisar</h1>
      <p className="mt-2 max-w-md text-pretty text-muted-foreground">{message}</p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="outline" className="gap-2 bg-transparent">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <Button asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/#inicio">
            <RotateCcw className="h-4 w-4" />
            Tentar novamente
          </Link>
        </Button>
      </div>
    </div>
  )
}

function InfoView({ result }: { result: ScanResult }) {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button asChild variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="gap-2 bg-transparent">
          <Link href="/#inicio">
            <RotateCcw className="h-4 w-4" />
            Nova análise
          </Link>
        </Button>
      </div>

      {/* Cabeçalho informativo */}
      <div className="mt-6 flex flex-col items-center gap-5 rounded-2xl border border-warning/30 bg-warning/5 p-8 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-warning/30 bg-warning/10">
          <Info className="h-9 w-9 text-warning" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Verificação por telefone indisponível</h1>
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">{result.note}</p>
          <p className="mt-3 font-mono text-sm text-foreground">
            {typeLabels[result.type] ?? "Alvo"}: {result.query}
          </p>
        </div>
      </div>

      {/* CTA para busca por e-mail */}
      <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            Para uma verificação <span className="font-semibold text-foreground">real e ao vivo</span>, faça a busca
            pelo seu e-mail na base oficial do Have I Been Pwned.
          </p>
        </div>
        <Button asChild size="sm" className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/#inicio">Verificar por e-mail</Link>
        </Button>
      </div>

      {/* Vazamentos conhecidos (conhecimento publico) */}
      {result.knownBreaches && result.knownBreaches.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-1 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Database className="h-5 w-5 text-accent" />
            Grandes vazamentos que expuseram telefones
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Estes são incidentes reais e públicos. Aparecer aqui{" "}
            <span className="font-semibold text-foreground">não significa</span> que o seu número foi comprometido — são
            apenas exemplos conhecidos de exposição de telefones.
          </p>
          <div className="flex flex-col gap-3">
            {result.knownBreaches.map((breach, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{breach.source}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{breach.details}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      breach.severity === "alta"
                        ? "bg-destructive/15 text-destructive"
                        : breach.severity === "media"
                          ? "bg-warning/15 text-warning"
                          : "bg-primary/15 text-primary"
                    }`}
                  >
                    {breach.severity.toUpperCase()}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {breach.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {breach.accounts}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {breach.exposed.map((e) => (
                    <span
                      key={e}
                      className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recomendacoes */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Como proteger seu telefone
        </h2>
        <div className="rounded-xl border border-border bg-card p-6">
          <ul className="flex flex-col gap-4">
            {result.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-sm text-foreground">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SecurityGuide />

      <div className="mt-10 flex justify-center">
        <Button asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/#inicio">
            <RotateCcw className="h-4 w-4" />
            Fazer nova análise
          </Link>
        </Button>
      </div>
    </div>
  )
}

function ScoreGauge({ score, status }: { score: number; status: ScanResult["status"] }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color = status === "safe" ? "var(--success)" : score < 40 ? "var(--destructive)" : "var(--warning)"

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--secondary)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">de 100</span>
      </div>
    </div>
  )
}

function ReportView({ result }: { result: ScanResult }) {
  const safe = result.status === "safe"
  const highSeverity = result.breaches.filter((b) => b.severity === "alta").length

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button asChild variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="gap-2 bg-transparent">
          <Link href="/#inicio">
            <RotateCcw className="h-4 w-4" />
            Nova análise
          </Link>
        </Button>
      </div>

      {/* Selo de fonte real */}
      <div className="mt-6 flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
        <p className="text-sm text-muted-foreground">
          Verificação realizada em tempo real na base de dados oficial do{" "}
          <span className="font-semibold text-foreground">Have I Been Pwned</span>.
        </p>
      </div>

      {/* Summary card */}
      <div
        className={`mt-6 flex flex-col items-center gap-6 rounded-2xl border p-8 sm:flex-row sm:items-center sm:gap-8 ${
          safe ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5"
        }`}
      >
        <ScoreGauge score={result.score} status={result.status} />
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            {safe ? (
              <ShieldCheck className="h-6 w-6 text-success" />
            ) : (
              <ShieldAlert className="h-6 w-6 text-destructive" />
            )}
            <h1 className="text-2xl font-bold text-foreground">
              {safe ? "Você está protegido" : `${result.breaches.length} vazamentos encontrados`}
            </h1>
          </div>
          <p className="mt-2 max-w-md text-pretty text-muted-foreground">
            {safe
              ? "Não encontramos vazamentos relacionados a este alvo. Continue monitorando periodicamente."
              : "Este dado apareceu em vazamentos de dados públicos. Veja abaixo em quais e o que fazer."}
          </p>
          <p className="mt-3 font-mono text-sm text-foreground">
            {typeLabels[result.type] ?? "Alvo"}: {result.query}
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={AlertTriangle}
          label="Vazamentos encontrados"
          value={result.breaches.length}
          danger={result.breaches.length > 0}
        />
        <StatCard icon={ShieldAlert} label="De alta severidade" value={highSeverity} danger={highSeverity > 0} />
        <StatCard
          icon={Database}
          label="Tipos de dados expostos"
          value={result.exposedData.length}
          danger={result.exposedData.length > 0}
        />
      </div>

      {/* Exposed data */}
      {result.exposedData.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Database className="h-5 w-5 text-accent" />
            Dados Expostos
          </h2>
          <div className="flex flex-wrap gap-2">
            {result.exposedData.map((data) => (
              <span
                key={data}
                className="rounded-full border border-destructive/20 bg-destructive/5 px-3 py-1.5 text-sm text-destructive"
              >
                {data}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Breaches list */}
      {result.breaches.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <AlertTriangle className="h-5 w-5 text-accent" />
            Vazamentos Encontrados
          </h2>
          <div className="flex flex-col gap-3">
            {result.breaches.map((breach, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{breach.source}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{breach.details}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      breach.severity === "alta"
                        ? "bg-destructive/15 text-destructive"
                        : breach.severity === "media"
                          ? "bg-warning/15 text-warning"
                          : "bg-primary/15 text-primary"
                    }`}
                  >
                    {breach.severity.toUpperCase()}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {breach.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {breach.accounts}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {breach.exposed.map((e) => (
                    <span
                      key={e}
                      className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommendations */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <ShieldCheck className="h-5 w-5 text-primary" />
          Recomendações de Segurança
        </h2>
        <div className="rounded-xl border border-border bg-card p-6">
          <ul className="flex flex-col gap-4">
            {result.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-sm text-foreground">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guia de seguranca da conta */}
      <SecurityGuide />

      <div className="mt-10 flex justify-center">
        <Button asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/#inicio">
            <RotateCcw className="h-4 w-4" />
            Fazer nova análise
          </Link>
        </Button>
      </div>
    </div>
  )
}

const guides = [
  {
    provider: "Conta Google / Gmail",
    icon: KeyRound,
    steps: [
      "Acesse myaccount.google.com/device-activity",
      "Revise a lista de dispositivos com acesso à sua conta",
      "Clique em qualquer aparelho desconhecido e selecione 'Sair'",
    ],
    url: "https://myaccount.google.com/device-activity",
    cta: "Ver dispositivos Google",
  },
  {
    provider: "Apple ID (iPhone / iCloud)",
    icon: Smartphone,
    steps: [
      "Acesse account.apple.com e faça login",
      "Vá até a seção 'Dispositivos'",
      "Remova qualquer aparelho que você não reconhece",
    ],
    url: "https://account.apple.com",
    cta: "Ver dispositivos Apple",
  },
  {
    provider: "Conta Microsoft / Outlook",
    icon: KeyRound,
    steps: [
      "Acesse account.microsoft.com/devices",
      "Confira os dispositivos vinculados à sua conta",
      "Remova acessos suspeitos e altere a senha",
    ],
    url: "https://account.microsoft.com/devices",
    cta: "Ver dispositivos Microsoft",
  },
]

function SecurityGuide() {
  return (
    <section className="mt-8">
      <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-foreground">
        <Smartphone className="h-5 w-5 text-primary" />
        Verifique seus dispositivos conectados
      </h2>
      <p className="mb-4 max-w-2xl text-sm text-muted-foreground">
        Por segurança, nenhum site consegue (nem deveria) listar os aparelhos logados na sua conta. Somente você, logado
        na sua própria conta, pode ver e desconectar dispositivos. Siga os guias oficiais abaixo:
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {guides.map((g) => (
          <div key={g.provider} className="flex flex-col rounded-xl border border-border bg-card p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <g.icon className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-3 font-semibold text-foreground">{g.provider}</p>
            <ol className="mt-3 flex flex-1 flex-col gap-2">
              {g.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <Button asChild variant="outline" size="sm" className="mt-4 w-full gap-2 bg-transparent">
              <a href={g.url} target="_blank" rel="noopener noreferrer">
                {g.cta}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  danger,
}: {
  icon: React.ElementType
  label: string
  value: number
  danger: boolean
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
          danger ? "bg-destructive/10" : "bg-primary/10"
        }`}
      >
        <Icon className={`h-5 w-5 ${danger ? "text-destructive" : "text-primary"}`} />
      </div>
      <p className="mt-3 text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
