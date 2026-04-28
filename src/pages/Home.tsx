import SiteFooter from "@/components/layout/SiteFooter"
import SiteHeader from "@/components/layout/SiteHeader"
import ComparisonSection from "@/components/sections/ComparisonSection"
import FaqSection from "@/components/sections/FaqSection"
import HeroScrollVideo from "@/components/sections/HeroScrollVideo"
import PricingSection from "@/components/sections/PricingSection"
import ScenariosSection from "@/components/sections/ScenariosSection"
import SecuritySection from "@/components/sections/SecuritySection"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <SiteHeader />
      <main>
        <HeroScrollVideo />
        <ComparisonSection />
        <SecuritySection />
        <ScenariosSection />
        <FaqSection />
        <PricingSection />
      </main>
      <SiteFooter />
    </div>
  )
}
