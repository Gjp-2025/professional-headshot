"use client"

import Link from "next/link"
import type React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PricingFeature {
  icon: React.ReactNode
  text: string
  tooltip?: string
}

interface PricingTier {
  title: string
  price: string
  description: string
  features: string[]
  buttonText: string
  popular?: boolean
  bestValue?: boolean
}

export default function ModernPricing() {
  const tiers: PricingTier[] = [
    {
      title: "Business Starter",
      price: "1 Credit",
      description: "Perfect for professionals needing a LinkedIn profile upgrade.",
      features: ["4 Professional Business Headshots"],
      buttonText: "Choose Business Starter",
    },
    {
      title: "Corporate Standard",
      price: "3 Credits",
      description: "Ideal for executives requiring multiple professional headshot options.",
      features: ["12 Premium Business Portraits"],
      buttonText: "Choose Corporate Standard",
      popular: true,
    },
    {
      title: "Executive Premium",
      price: "5 Credits",
      description: "Complete professional image solution for business leaders.",
      features: ["20 Executive-Grade Corporate Headshots"],
      buttonText: "Choose Executive Premium",
      bestValue: true,
    },
  ]

  return (
    <div className="business-pricing-wrapper mx-auto max-w-4xl px-4">
      <div className="pricing-container flex flex-col items-center justify-center space-y-8">
        {/* Pricing Cards */}
        <div className="pricing-cards-grid mt-8 grid gap-6 md:grid-cols-3 lg:gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={cn(
                "business-plan-card rounded-lg border bg-background p-6 transition-all hover:shadow-md",
                tier.popular && "popular-plan border-primary shadow-lg"
              )}
            >
              {tier.popular && (
                <div className="plan-popularity-label absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Most Popular
                </div>
              )}

              {tier.bestValue && (
                <div className="value-label absolute -top-3 right-6 rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white dark:bg-blue-500">
                  <span className="value-label-content flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Best Value
                  </span>
                </div>
              )}

              <h3 className="plan-title text-xl font-bold">{tier.title}</h3>

              <div className="plan-price mt-4 flex items-baseline">
                <span className="price-amount text-5xl font-extrabold">{tier.price}</span>
              </div>

              <p className="plan-description mt-4 text-sm text-muted-foreground">{tier.description}</p>

              <ul className="plan-features my-6 space-y-4">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="plan-feature-item flex items-center gap-2 text-sm">
                    <Check className="feature-check h-5 w-5 text-primary" />
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/login" className="plan-cta mt-8 block w-full" aria-label={`Select ${tier.title} plan`}>
                <Button
                  className={cn(
                    "plan-button w-full",
                    tier.popular
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/80"
                  )}
                  aria-label={`Select ${tier.title} plan`}
                >
                  {tier.buttonText}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <p className="pricing-footnote mt-4 text-center text-sm text-muted-foreground">
          All plans include a 7-day satisfaction guarantee. Need a custom plan?{" "}
          <Link 
            href="/contact" 
            className="contact-link text-primary hover:underline"
            aria-label="Contact our sales team">
            Contact sales
          </Link>
        </p>
      </div>
    </div>
  )
}



