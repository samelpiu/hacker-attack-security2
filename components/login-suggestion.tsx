"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

const VISITED_KEY = "shieldcheck_visited"
const DISMISS_KEY = "shieldcheck_login_suggestion_dismissed"

export function LoginSuggestion() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      const isReturning = localStorage.getItem(VISITED_KEY) === "1"
      const dismissed = sessionStorage.getItem(DISMISS_KEY) === "1"

      // Sugere login apenas para visitantes que ja estiveram no site (retorno),
      // ainda nao estao logados e nao dispensaram a sugestao nesta sessao.
      if (!data.user && isReturning && !dismissed) {
        setShow(true)
      }

      // Marca que o visitante ja acessou o site (para a proxima visita)
      localStorage.setItem(VISITED_KEY, "1")
    })
  }, [])

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1")
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="mx-auto mt-24 max-w-3xl px-4 lg:px-8">
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <UserPlus className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Bem-vindo de volta!</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Entre na sua conta para salvar e acompanhar o histórico das suas análises de segurança.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <Button asChild size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 sm:flex-none">
            <Link href="/auth/login">Entrar</Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent sm:flex-none">
            <Link href="/auth/sign-up">Criar conta</Link>
          </Button>
          <button
            onClick={dismiss}
            aria-label="Dispensar"
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
