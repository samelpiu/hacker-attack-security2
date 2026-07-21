"use client"

import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function SupportForm({ subjectLabel = "Assunto" }: { subjectLabel?: string }) {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Mensagem enviada!</h2>
        <p className="leading-relaxed text-muted-foreground">
          Recebemos sua mensagem e nossa equipe responderá no e-mail informado em breve.
        </p>
        <Button variant="outline" className="mt-2 bg-transparent" onClick={() => setSubmitted(false)}>
          Enviar outra mensagem
        </Button>
      </div>
    )
  }

  return (
    <form
      className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" name="name" required placeholder="Seu nome" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" required placeholder="voce@exemplo.com" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="subject">{subjectLabel}</Label>
        <Input id="subject" name="subject" required placeholder={subjectLabel} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Mensagem</Label>
        <Textarea id="message" name="message" required rows={5} placeholder="Descreva sua dúvida ou problema..." />
      </div>
      <Button type="submit" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
        <Send className="h-4 w-4" />
        Enviar mensagem
      </Button>
    </form>
  )
}
