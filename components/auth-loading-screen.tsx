import { Shield } from "lucide-react"
import Link from "next/link"
import { Spinner } from "@/components/ui/spinner"

type AuthLoadingScreenProps = {
  title: string
  description: string
}

export function AuthLoadingScreen({ title, description }: AuthLoadingScreenProps) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">ShieldCheck</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <Spinner className="size-8 text-primary" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  )
}
