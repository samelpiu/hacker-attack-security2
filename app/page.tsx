import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"
import { LoginSuggestion } from "@/components/login-suggestion"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <LoginSuggestion />
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
