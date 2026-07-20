"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Shield } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { AuthLoadingScreen } from "@/components/auth-loading-screen"
import { Button } from "@/components/ui/button"
import { clearAuthPending, readAuthPending, type AuthPendingAction } from "@/lib/auth-pending"

function traduzErro(msg: string): string {
  if (msg.includes("Invalid login credentials")) return "E-mail ou senha incorretos."
  if (msg.includes("Email not confirmed")) return "Confirme seu e-mail antes de entrar."
  if (msg.includes("User already registered")) return "Este e-mail já está cadastrado."
  return msg
}

export function AuthLoadingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const action = (searchParams.get("action") ?? "login") as AuthPendingAction

  const [error, setError] = useState<string | null>(null)

  const isSignup = action === "signup"
  const title = isSignup ? "Criando sua conta..." : "Entrando..."
  const description = isSignup
    ? "Estamos configurando sua conta e preparando tudo para você."
    : "Aguarde enquanto verificamos suas credenciais."

  useEffect(() => {
    let cancelled = false

    async function authenticate() {
      const pending = readAuthPending()
      clearAuthPending()

      if (!pending || pending.action !== action) {
        if (!cancelled) {
          router.replace(action === "signup" ? "/auth/sign-up" : "/auth/login")
        }
        return
      }

      const supabase = createClient()

      try {
        if (action === "signup") {
          const { data, error: signUpError } = await supabase.auth.signUp({
            email: pending.email,
            password: pending.password,
            options: {
              emailRedirectTo:
                process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
                `${window.location.origin}/auth/callback?next=/conta`,
            },
          })
          if (signUpError) throw signUpError

          if (!data.session) {
            const { error: signInError } = await supabase.auth.signInWithPassword({
              email: pending.email,
              password: pending.password,
            })
            if (signInError) throw signInError
          }
        } else {
          const { error: signInError } = await supabase.auth.signInWithPassword({
            email: pending.email,
            password: pending.password,
          })
          if (signInError) throw signInError
        }

        if (!cancelled) {
          router.replace("/conta")
          router.refresh()
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message = err instanceof Error ? traduzErro(err.message) : "Ocorreu um erro"
          setError(message)
        }
      }
    }

    authenticate()

    return () => {
      cancelled = true
    }
  }, [action, router])

  if (error) {
    const backHref = action === "signup" ? "/auth/sign-up" : "/auth/login"
    const backLabel = action === "signup" ? "Voltar ao cadastro" : "Voltar ao login"

    return (
      <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 flex items-center justify-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold tracking-tight text-foreground">ShieldCheck</span>
          </Link>

          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <h1 className="text-2xl font-bold text-foreground">Não foi possível continuar</h1>
            <p className="mt-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
            <Button asChild className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href={backHref}>{backLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return <AuthLoadingScreen title={title} description={description} />
}
