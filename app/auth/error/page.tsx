import { Shield, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">ShieldCheck</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-foreground">Algo deu errado</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {params?.error ? `Erro: ${params.error}` : "Ocorreu um erro não especificado durante a autenticação."}
          </p>
          <Button asChild className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/auth/login">Voltar ao login</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
