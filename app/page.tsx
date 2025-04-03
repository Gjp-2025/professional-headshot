import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import HeroSection from "@/components/homepage/HeroSection"
import BrandsSection from "@/components/homepage/BrandsSection"
import ProcessSection from "@/components/homepage/ProcessSection"
import FeaturesSection from "@/components/homepage/FeaturesSection"
import ExamplesSection from "@/components/homepage/ExamplesSection"
import TestimonialsSection from "@/components/homepage/TestimonialsSection"
import PricingSection from "@/components/homepage/PricingSection"
import FAQSection from "@/components/homepage/FAQSection"
import CTASection from "@/components/homepage/CTASection"
import UseCasesSection from "@/components/homepage/UseCasesSection"
import PhotoTipsSection from "@/components/homepage/PhotoTipsSection"
import SuccessStoriesSection from "@/components/homepage/SuccessStoriesSection"

export const dynamic = "force-dynamic"

export default async function Index() {
  const supabase = createServerComponentClient({ cookies })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    return redirect("/overview")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ExamplesSection />
        <ProcessSection />
        <UseCasesSection />
        <PhotoTipsSection />
        <PricingSection />
        <SuccessStoriesSection />
        <TestimonialsSection />
        <BrandsSection />
        <FAQSection />
        <CTASection />
      </div>
    </div>
  )
}
