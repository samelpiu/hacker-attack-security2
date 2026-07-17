import { Suspense } from "react"
import { AuthLoadingScreen } from "@/components/auth-loading-screen"
import { AuthLoadingContent } from "./auth-loading-content"

export default function AuthLoadingPage() {
  return (
    <Suspense
      fallback={
        <AuthLoadingScreen title="Carregando..." description="Aguarde um momento." />
      }
    >
      <AuthLoadingContent />
    </Suspense>
  )
}
