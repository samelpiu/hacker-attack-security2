"use client"

import { useEffect, useState } from "react"
import { Shield, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { User as SupabaseUser } from "@supabase/supabase-js"

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [loaded, setLoaded] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoaded(true)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoaded(true)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUser(null)
    setMobileOpen(false)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-primary" />
          <span className="text-lg font-bold tracking-tight text-foreground">ShieldCheck</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/#inicio" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Verificar
          </Link>
          <Link href="/#recursos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Recursos
          </Link>
          {user && (
            <Link href="/conta" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Minha conta
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {loaded && user ? (
            <>
              <Button asChild variant="ghost" size="sm" className="gap-2">
                <Link href="/conta">
                  <LayoutDashboard className="h-4 w-4" />
                  <span className="max-w-[160px] truncate">{user.email}</span>
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            </>
          ) : loaded ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/auth/login">Entrar</Link>
              </Button>
              <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/auth/sign-up">Criar conta</Link>
              </Button>
            </>
          ) : null}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-foreground md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link href="/#inicio" className="text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>
              Verificar
            </Link>
            <Link href="/#recursos" className="text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>
              Recursos
            </Link>
            {loaded && user ? (
              <>
                <Link
                  href="/conta"
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <User className="h-4 w-4" />
                  Minha conta
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="mt-2 w-full gap-2 bg-transparent"
                >
                  <LogOut className="h-4 w-4" />
                  Sair
                </Button>
              </>
            ) : (
              <div className="mt-2 flex flex-col gap-2">
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <Link href="/auth/login" onClick={() => setMobileOpen(false)}>
                    Entrar
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="/auth/sign-up" onClick={() => setMobileOpen(false)}>
                    Criar conta
                  </Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
