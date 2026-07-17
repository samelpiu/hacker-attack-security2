import { Shield, MailCheck } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">ShieldCheck</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <MailCheck className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-foreground">Conta criada!</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Enviamos um e-mail de confirmacao para voce. Confirme seu endereco de e-mail antes de entrar na sua conta.
          </p>
          <Button asChild className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/auth/login">Ir para o login</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
