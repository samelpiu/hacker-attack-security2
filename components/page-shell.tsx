import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 pt-28 pb-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <nav className="flex items-center gap-1 text-xs text-muted-foreground" aria-label="Trilha de navegação">
            <Link href="/" className="transition-colors hover:text-foreground">
              Início
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">{title}</span>
          </nav>

          <header className="mt-6">
            {eyebrow && (
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
            )}
            <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
              {title}
            </h1>
            {description && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{description}</p>}
          </header>

          <div className="mt-10">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
