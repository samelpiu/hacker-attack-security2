import { redirect } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnalysisReport } from "@/components/analysis-report"

export default async function AnalisePage({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string; q?: string }>
}) {
  const { tipo, q } = await searchParams

  if (!q) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 pt-28 pb-20 lg:px-8">
        <AnalysisReport key={`${tipo ?? "email"}-${q}`} tipo={tipo ?? "email"} query={q} />
      </main>
      <Footer />
    </div>
  )
}
