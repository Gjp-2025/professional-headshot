import { Badge } from "@/components/ui/badge"
import ModernPricing from "@/components/homepage/modern-pricing"

export default function PricingSection() {
  return (
    <section id="pricing" className="border-t py-20 md:py-32 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="mb-2">
            Professional Pricing
          </Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Premium Business Headshots at <span className="text-primary">Affordable Rates</span>
          </h2>
          <p className="max-w-[700px] text-muted-foreground text-lg">
            Professional corporate photographers charge $300-$600 for business headshot sessions. Our AI delivers studio-quality professional headshots for LinkedIn and corporate use at a fraction of the cost.
          </p>
        </div>
        <div className="mt-16">
          <ModernPricing />
        </div>
      </div>
    </section>
  )
}