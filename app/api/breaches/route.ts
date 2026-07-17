import { NextResponse } from "next/server"
import {
  buildRecommendations,
  computeScore,
  deriveSeverity,
  generateScan,
  translateDataClass,
  type Breach,
  type ScanResult,
} from "@/lib/scan"
import { createClient } from "@/lib/supabase/server"

const HIBP_ENDPOINT = "https://haveibeenpwned.com/api/v3/breachedaccount"

// Salva a analise no historico do usuario logado. Silenciosamente ignora
// se nao houver usuario autenticado (uso anonimo continua funcionando).
async function saveHistory(result: ScanResult) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from("scan_history").insert({
      user_id: user.id,
      scan_type: result.type,
      query: result.query,
      status: result.status,
      score: result.score,
      breach_count: result.breaches.length,
    })
  } catch {
    // nao bloqueia a resposta da analise caso o salvamento falhe
  }
}

type HibpBreach = {
  Name: string
  Title: string
  Domain: string
  BreachDate: string
  PwnCount: number
  Description: string
  DataClasses: string[]
  IsVerified: boolean
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim()
}

function formatCount(n: number): string {
  return `${n.toLocaleString("pt-BR")} contas`
}

function mapBreach(b: HibpBreach): Breach {
  const exposed = (b.DataClasses ?? []).map(translateDataClass)
  return {
    source: b.Title || b.Name,
    date: b.BreachDate?.slice(0, 7) ?? "—",
    accounts: formatCount(b.PwnCount ?? 0),
    exposed,
    severity: deriveSeverity(exposed),
    details: stripHtml(b.Description ?? ""),
  }
}

export async function POST(request: Request) {
  const { type, query } = await request.json()

  if (!query || typeof query !== "string") {
    return NextResponse.json({ error: "Consulta invalida." }, { status: 400 })
  }

  // A API do HIBP so permite consulta legitima por e-mail. Para telefone,
  // retornamos um resultado ilustrativo baseado em vazamentos reais.
  if (type !== "email") {
    const phoneResult = generateScan(type, query)
    await saveHistory(phoneResult)
    return NextResponse.json(phoneResult satisfies ScanResult)
  }

  const apiKey = process.env.HIBP_API_KEY?.trim()
  if (!apiKey) {
    return NextResponse.json(
      { error: "Chave da API do Have I Been Pwned nao configurada." },
      { status: 500 },
    )
  }

  const url = `${HIBP_ENDPOINT}/${encodeURIComponent(query.trim())}?truncateResponse=false`

  let res: Response
  try {
    res = await fetch(url, {
      headers: {
        "hibp-api-key": apiKey,
        "user-agent": "ShieldCheck-Security-Scanner",
      },
      cache: "no-store",
    })
  } catch {
    return NextResponse.json({ error: "Falha ao conectar ao servico de vazamentos." }, { status: 502 })
  }

  // 404 = nenhum vazamento encontrado (boa noticia)
  if (res.status === 404) {
    const result: ScanResult = {
      status: "safe",
      score: 92,
      query,
      type,
      breaches: [],
      exposedData: [],
      recommendations: buildRecommendations([], true),
    }
    await saveHistory(result)
    return NextResponse.json(result)
  }

  if (res.status === 401) {
    return NextResponse.json({ error: "Chave da API invalida ou expirada." }, { status: 401 })
  }

  if (res.status === 429) {
    return NextResponse.json(
      { error: "Muitas consultas em pouco tempo. Aguarde alguns segundos e tente novamente." },
      { status: 429 },
    )
  }

  if (!res.ok) {
    return NextResponse.json({ error: "Erro ao consultar o servico de vazamentos." }, { status: 502 })
  }

  const data = (await res.json()) as HibpBreach[]
  const breaches = data.map(mapBreach).sort((a, b) => (a.date < b.date ? 1 : -1))
  const exposedData = Array.from(new Set(breaches.flatMap((b) => b.exposed)))

  const result: ScanResult = {
    status: breaches.length > 0 ? "compromised" : "safe",
    score: computeScore(breaches),
    query,
    type,
    breaches,
    exposedData,
    recommendations: buildRecommendations(exposedData, breaches.length === 0),
  }

  await saveHistory(result)
  return NextResponse.json(result)
}
