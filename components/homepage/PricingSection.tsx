import { Badge } from "@/components/ui/badge"
import ModernPricing from "@/components/homepage/modern-pricing"

export default function PricingSection() {
  return (
    <section id="pricing" className="pricing-section border-t py-20 md:py-32 bg-muted/30">
      <div className="corp-container px-4 md:px-6">
        <div className="pricing-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="pricing-badge mb-2">
            Professional Pricing
          </Badge>
          <h2 className="pricing-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Premium Business Headshots at <span className="pricing-highlight text-primary">Affordable Rates</span>
          </h2>
          <p className="pricing-description max-w-[700px] text-muted-foreground text-lg">
            Professional corporate photographers charge $300-$600 for business headshot sessions. Our AI delivers studio-quality professional headshots for LinkedIn and corporate use at a fraction of the cost.
          </p>
        </div>
        <div className="pricing-content mt-16">
          <ModernPricing />
        </div>
      </div>
    </section>
  )
}