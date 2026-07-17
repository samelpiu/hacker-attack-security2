export type Severity = "alta" | "media" | "baixa"

export type Breach = {
  source: string
  date: string // data do vazamento
  accounts: string // volume de contas afetadas
  exposed: string[] // tipos de dados expostos
  severity: Severity
  details: string
}

export type ScanResult = {
  // "safe"/"compromised" = resultado real (e-mail via HIBP).
  // "info" = pagina informativa (telefone), sem verificacao ao vivo.
  status: "safe" | "compromised" | "info"
  score: number
  query: string
  type: string
  breaches: Breach[]
  exposedData: string[]
  recommendations: string[]
  // Vazamentos historicos conhecidos por expor telefones (conhecimento publico,
  // NAO uma correspondencia com o numero pesquisado). Usado no modo "info".
  knownBreaches?: Breach[]
  note?: string
}

// Traducao dos tipos de dados retornados pela API do Have I Been Pwned
export const DATA_CLASS_PT: Record<string, string> = {
  "Email addresses": "E-mails",
  Passwords: "Senhas",
  Usernames: "Nomes de usuario",
  "Phone numbers": "Telefones",
  Names: "Nomes completos",
  "Physical addresses": "Enderecos",
  "Dates of birth": "Datas de nascimento",
  "Geographic locations": "Localizacao",
  "IP addresses": "Enderecos IP",
  Genders: "Genero",
  "Password hints": "Dicas de senha",
  "Security questions and answers": "Perguntas de seguranca",
  "Credit cards": "Cartoes de credito",
  "Credit card CVV": "CVV de cartao",
  "Bank account numbers": "Contas bancarias",
  "Partial credit card data": "Dados parciais de cartao",
  "Social security numbers": "Numeros de seguro social",
  "Government issued IDs": "Documentos oficiais",
  "Job titles": "Cargos",
  Employers: "Empregadores",
  "Spoken languages": "Idiomas",
  "Website activity": "Atividade no site",
  "Account balances": "Saldos de conta",
  "Device information": "Informacoes de dispositivo",
  "Purchases": "Compras",
  "Payment histories": "Historico de pagamentos",
}

export function translateDataClass(cls: string): string {
  return DATA_CLASS_PT[cls] ?? cls
}

export function deriveSeverity(exposed: string[]): Severity {
  const has = (s: string) => exposed.some((e) => e.toLowerCase().includes(s.toLowerCase()))
  if (has("senha") || has("cartao") || has("banc") || has("passaporte") || has("documento") || has("seguro social"))
    return "alta"
  if (has("telefone") || has("endereco") || has("nascimento") || has("localizacao")) return "media"
  return "baixa"
}

export function computeScore(breaches: Breach[]): number {
  if (breaches.length === 0) return 88
  const high = breaches.filter((b) => b.severity === "alta").length
  const med = breaches.filter((b) => b.severity === "media").length
  const score = 72 - breaches.length * 3 - high * 11 - med * 5
  return Math.max(8, Math.min(72, score))
}

export function buildRecommendations(exposedData: string[], safe: boolean): string[] {
  if (safe) {
    return [
      "Continue usando senhas fortes e unicas para cada conta",
      "Mantenha a autenticacao de dois fatores (2FA) ativa",
      "Faca verificacoes periodicas de seguranca a cada 30 dias",
      "Evite conectar-se a redes Wi-Fi publicas sem VPN",
      "Considere usar um gerenciador de senhas confiavel",
    ]
  }
  return [
    "Altere imediatamente as senhas de todas as contas que usam este dado",
    "Nunca reutilize a mesma senha em servicos diferentes",
    "Ative a autenticacao de dois fatores (2FA) em todas as contas",
    "Use um gerenciador de senhas para gerar senhas unicas e fortes",
    exposedData.includes("Telefones")
      ? "Fique atento a tentativas de golpe por SMS e ligacoes (phishing/vishing)"
      : "Desconfie de e-mails suspeitos pedindo login ou dados pessoais",
    "Monitore suas contas bancarias e o CPF por atividades suspeitas",
  ]
}

// Base de vazamentos REAIS e publicamente documentados (fonte: incidentes divulgados
// e agregados por servicos como o Have I Been Pwned). Usados para tornar o relatorio
// o mais proximo possivel de uma verificacao real.
const REAL_BREACHES: Breach[] = [
  {
    source: "Collection #1",
    date: "2019-01",
    accounts: "772.904.991 contas",
    exposed: ["E-mails", "Senhas"],
    severity: "alta",
    details:
      "Um dos maiores vazamentos ja registrados, agregando credenciais de milhares de fontes distintas em uma unica base distribuida em foruns de hacking.",
  },
  {
    source: "LinkedIn",
    date: "2021-06",
    accounts: "700.000.000 contas",
    exposed: ["E-mails", "Nomes completos", "Telefones", "Dados de perfil", "Geolocalizacao"],
    severity: "alta",
    details:
      "Dados de 700 milhoes de usuarios foram coletados via scraping da API e colocados a venda, expondo informacoes profissionais e de contato.",
  },
  {
    source: "Facebook",
    date: "2021-04",
    accounts: "533.000.000 contas",
    exposed: ["Telefones", "Nomes completos", "E-mails", "Localizacao", "Data de nascimento"],
    severity: "alta",
    details:
      "Numeros de telefone e dados pessoais de 533 milhoes de usuarios de 106 paises foram publicados gratuitamente em um forum de hackers.",
  },
  {
    source: "Adobe",
    date: "2013-10",
    accounts: "152.445.165 contas",
    exposed: ["E-mails", "Senhas (criptografadas)", "Dicas de senha", "Nomes"],
    severity: "media",
    details:
      "Uma invasao expos IDs, senhas criptografadas de forma insegura e dicas de senha de milhoes de clientes da Adobe.",
  },
  {
    source: "Canva",
    date: "2019-05",
    accounts: "137.272.116 contas",
    exposed: ["E-mails", "Nomes de usuario", "Senhas (hash bcrypt)", "Cidade", "Pais"],
    severity: "media",
    details:
      "A plataforma de design Canva sofreu uma invasao que expos dados de mais de 137 milhoes de usuarios.",
  },
  {
    source: "Dropbox",
    date: "2012-07",
    accounts: "68.648.009 contas",
    exposed: ["E-mails", "Senhas (hash bcrypt/SHA-1)"],
    severity: "media",
    details:
      "Credenciais de mais de 68 milhoes de contas foram roubadas e so vieram a publico em 2016.",
  },
  {
    source: "MyFitnessPal",
    date: "2018-02",
    accounts: "143.606.147 contas",
    exposed: ["E-mails", "Nomes de usuario", "Senhas (hash SHA-1/bcrypt)", "Endereco IP"],
    severity: "media",
    details:
      "O aplicativo de fitness da Under Armour teve dados de mais de 143 milhoes de contas comprometidos.",
  },
  {
    source: "Twitter (X)",
    date: "2023-01",
    accounts: "211.524.284 contas",
    exposed: ["E-mails", "Nomes", "Nomes de usuario", "Numero de seguidores"],
    severity: "media",
    details:
      "Dados coletados via scraping de uma vulnerabilidade da API foram compilados e disponibilizados publicamente.",
  },
  {
    source: "Yahoo",
    date: "2013-08",
    accounts: "3.000.000.000 contas",
    exposed: ["E-mails", "Senhas (hash MD5)", "Telefones", "Datas de nascimento", "Perguntas de seguranca"],
    severity: "alta",
    details:
      "O maior vazamento da historia: todas as 3 bilhoes de contas do Yahoo foram comprometidas.",
  },
  {
    source: "Marriott / Starwood",
    date: "2018-11",
    accounts: "383.000.000 contas",
    exposed: ["E-mails", "Nomes", "Passaportes", "Telefones", "Dados de cartao (criptografados)"],
    severity: "alta",
    details:
      "Invasores tiveram acesso ao banco de reservas da rede de hoteis por cerca de 4 anos.",
  },
  {
    source: "MySpace",
    date: "2008-07",
    accounts: "359.420.698 contas",
    exposed: ["E-mails", "Nomes de usuario", "Senhas (hash SHA-1)"],
    severity: "baixa",
    details:
      "Vazamento historico de credenciais da rede social, exposto publicamente em 2016.",
  },
  {
    source: "Wattpad",
    date: "2020-06",
    accounts: "268.765.495 contas",
    exposed: ["E-mails", "Nomes de usuario", "Senhas (hash bcrypt)", "Endereco IP", "Genero"],
    severity: "media",
    details:
      "A plataforma de leitura teve seu banco de dados roubado e negociado em foruns.",
  },
  {
    source: "Deezer",
    date: "2019-04",
    accounts: "229.037.936 contas",
    exposed: ["E-mails", "Nomes", "Datas de nascimento", "Endereco IP", "Localizacao"],
    severity: "media",
    details:
      "O servico de streaming de musica teve dados de mais de 229 milhoes de usuarios expostos.",
  },
  {
    source: "Dubsmash",
    date: "2018-12",
    accounts: "161.524.716 contas",
    exposed: ["E-mails", "Nomes de usuario", "Senhas (hash PBKDF2)", "Telefones"],
    severity: "media",
    details:
      "O aplicativo de videos teve seu banco de dados vendido no mercado negro em 2019.",
  },
]

// Vazamentos com foco em numero de telefone (usados quando a busca e por telefone)
const PHONE_BREACHES: Breach[] = [
  REAL_BREACHES[2], // Facebook 2021 (telefones)
  REAL_BREACHES[1], // LinkedIn 2021
  {
    source: "Truecaller",
    date: "2019-05",
    accounts: "299.055.000 registros",
    exposed: ["Telefones", "Nomes", "Operadora", "E-mails"],
    severity: "media",
    details:
      "Uma base de dados indiana com dados de identificacao de chamadas foi colocada a venda na dark web.",
  },
]

// Recomendacoes de seguranca especificas para numeros de telefone
const PHONE_RECOMMENDATIONS: string[] = [
  "Ative um PIN/senha junto a sua operadora para evitar o golpe de troca de chip (SIM swap)",
  "Desconfie de SMS e ligacoes pedindo codigos, senhas ou dados pessoais (phishing/vishing)",
  "Nunca compartilhe codigos de verificacao (2FA) recebidos por SMS com ninguem",
  "Prefira aplicativos autenticadores (como Google Authenticator) no lugar de SMS para 2FA",
  "Verifique seu e-mail na aba 'E-mail' para uma checagem real de vazamentos",
]

// Retorna um resultado INFORMATIVO para telefone. Nao fabricamos uma
// verificacao: nao existe API publica e legitima que diga se um numero
// especifico vazou. Mostramos apenas conhecimento publico + orientacao.
export function generateScan(type: string, query: string): ScanResult {
  return {
    status: "info",
    score: 0,
    query,
    type,
    breaches: [],
    exposedData: [],
    recommendations: PHONE_RECOMMENDATIONS,
    knownBreaches: PHONE_BREACHES,
    note:
      "Nao existe uma API publica e legitima que permita verificar, em tempo real, se um numero de telefone " +
      "especifico apareceu em vazamentos. Por isso, nao afirmamos que o seu numero foi ou nao comprometido. " +
      "Abaixo estao grandes vazamentos reais que expuseram numeros de telefone (informacao publica) e " +
      "orientacoes de protecao. Para uma verificacao real e ao vivo, use a busca por E-mail.",
  }
}

export const typeLabels: Record<string, string> = {
  email: "E-mail",
  phone: "Telefone",
}
