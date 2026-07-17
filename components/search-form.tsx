"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Mail, Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CountryCodeSelect } from "@/components/country-code-select"
import { defaultCountry, type Country } from "@/lib/country-codes"

const tabs = [
  { id: "email", label: "E-mail", icon: Mail, placeholder: "seu@email.com" },
  { id: "phone", label: "Telefone", icon: Phone, placeholder: "11 99999-9999" },
]

export function SearchForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("email")
  const [query, setQuery] = useState("")
  const [country, setCountry] = useState<Country>(defaultCountry)

  const activeConfig = tabs.find((t) => t.id === activeTab)!

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    const value = activeTab === "phone" ? `${country.dial} ${query.trim()}` : query.trim()
    router.push(`/analise?tipo=${activeTab}&q=${encodeURIComponent(value)}`)
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-2 shadow-xl shadow-primary/5">
      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-secondary p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-2 p-2 sm:flex-row">
        {activeTab === "phone" && <CountryCodeSelect value={country} onChange={setCountry} />}
        <div className="relative flex-1">
          {activeTab !== "phone" && (
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          )}
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={activeConfig.placeholder}
            inputMode={activeTab === "phone" ? "tel" : "text"}
            className={`h-12 border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-primary ${
              activeTab === "phone" ? "pl-4" : "pl-10"
            }`}
            aria-label={`Verificar ${activeConfig.label}`}
          />
        </div>
        <Button
          type="submit"
          disabled={!query.trim()}
          className="h-12 gap-2 bg-primary px-6 text-primary-foreground hover:bg-primary/90"
        >
          Iniciar Analise
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}
