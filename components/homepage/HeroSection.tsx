import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import TrustBadges from "@/components/homepage/trust-badges"
import ThreeDBeforeAfterGallery from "@/components/homepage/3d-before-after-gallery"

export default function HeroSection() {
  return (
    <section className="headshot-hero relative overflow-hidden py-16 md:py-24">
      <div className="headshot-hero-container container px-4 md:px-6">
        <div className="headshot-hero-content mx-auto max-w-3xl text-center mb-8">
          <Badge className="headshot-hero-badge mb-4" variant="outline">
            PREMIUM PROFESSIONAL HEADSHOT GENERATOR
          </Badge>
          <h1 className="headshot-hero-title text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6">
            Professional Headshots for <span className="headshot-hero-highlight text-primary">Business & LinkedIn</span>
          </h1>
          <p className="headshot-hero-description text-muted-foreground text-lg md:text-xl max-w-[800px] mx-auto">
            Create stunning corporate headshots and LinkedIn profile pictures with AI. Get professional business portraits in minutes that enhance your professional brand.
          </p>
          <div className="headshot-hero-cta mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/login" className="headshot-hero-link w-full sm:w-auto">
              <Button size="lg" className="headshot-hero-button group">
                Create your professional headshots
                <ArrowRight className="headshot-hero-arrow ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        {/* <div className="mt-8">
          <TrustBadges />
        </div> */}

        <div className="headshot-hero-gallery mt-12">
          <ThreeDBeforeAfterGallery />
        </div>
      </div>
    </section>
  )
}