"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, Search, Check } from "lucide-react"
import { countries, type Country } from "@/lib/country-codes"

interface CountryCodeSelectProps {
  value: Country
  onChange: (country: Country) => void
}

export function CountryCodeSelect({ value, onChange }: CountryCodeSelectProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Fecha ao clicar fora
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Foca a busca ao abrir
  useEffect(() => {
    if (!open) return
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  const filtered = countries.filter((c) => {
    const q = search.toLowerCase().trim()
    if (!q) return true
    return c.name.toLowerCase().includes(q) || c.dial.includes(q) || c.code.toLowerCase().includes(q)
  })

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => {
            if (!o) setSearch("")
            return !o
          })
        }}
        className="flex h-12 items-center gap-2 rounded-md border border-border bg-background px-3 text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Selecionar codigo do pais"
        aria-expanded={open}
      >
        <span className="text-lg leading-none">{value.flag}</span>
        <span className="font-mono text-sm font-medium">{value.dial}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="border-b border-border p-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar pais ou codigo..."
                className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>
          <ul className="max-h-64 overflow-y-auto p-1" role="listbox">
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">Nenhum pais encontrado</li>
            )}
            {filtered.map((country) => {
              const selected = country.code === value.code
              return (
                <li key={country.code}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(country)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-secondary ${
                      selected ? "bg-secondary" : ""
                    }`}
                    role="option"
                    aria-selected={selected}
                  >
                    <span className="text-lg leading-none">{country.flag}</span>
                    <span className="flex-1 truncate text-foreground">{country.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{country.dial}</span>
                    {selected && <Check className="h-4 w-4 text-primary" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
