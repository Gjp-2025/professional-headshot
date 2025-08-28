"use client";

import { Badge } from "@/components/ui/badge"
import ModernPricing from "@/components/homepage/modern-pricing"
import { useTranslations } from 'next-intl'

export default function PricingSection() {
  const t = useTranslations('pricing');
  return (
    <section id="pricing" className="pricing-section border-t py-20 md:py-32 bg-muted/30">
      <div className="corp-container px-4 md:px-6">
        <div className="pricing-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="pricing-badge mb-2">
            {t('badge')}
          </Badge>
          <h2 className="pricing-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {t.rich('title', {
              highlight: (chunks) => <span className="pricing-highlight text-primary">{chunks}</span>
            })}
          </h2>
          <p className="pricing-description max-w-[700px] text-muted-foreground text-lg">
            {t('description')}
          </p>
        </div>
        <div className="pricing-content mt-16">
          <ModernPricing />
        </div>
      </div>
    </section>
  )
}