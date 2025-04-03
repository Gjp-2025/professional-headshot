import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import TrustBadges from "@/components/homepage/trust-badges"
import ThreeDBeforeAfterGallery from "@/components/homepage/3d-before-after-gallery"

export default function HeroSection() {
  return (
    <section className="headshot-hero relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-background via-background to-muted/30">
      {/* Decorative elements */}
      <div className="absolute left-0 top-1/4 w-64 h-64 rounded-full bg-accent/10 blur-3xl -translate-x-1/2 z-0"></div>
      <div className="absolute right-0 bottom-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl translate-x-1/2 z-0"></div>
      
      <div className="headshot-hero-container container px-4 md:px-6 relative z-10">
        <div className="headshot-hero-content mx-auto max-w-3xl text-center mb-8">
          <Badge className="headshot-hero-badge mb-4 bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/30" variant="outline">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            PREMIUM PROFESSIONAL HEADSHOT GENERATOR
          </Badge>
          <h1 className="headshot-hero-title text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6">
            Professional Headshots for <span className="headshot-hero-highlight text-primary relative">
              Business & LinkedIn
              <span className="absolute bottom-1 left-0 w-full h-2 bg-accent/20 -z-10 rounded-full"></span>
            </span>
          </h1>
          <p className="headshot-hero-description text-muted-foreground text-lg md:text-xl max-w-[800px] mx-auto">
            Create stunning corporate headshots and LinkedIn profile pictures with AI. Get professional business portraits in minutes that enhance your professional brand.
          </p>
          <div className="headshot-hero-cta mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/login" className="headshot-hero-link w-full sm:w-auto">
              <Button size="lg" className="headshot-btn-primary headshot-hero-button group px-6 py-6 text-lg">
                Create your professional headshots
                <ArrowRight className="headshot-hero-arrow ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        {/* <div className="mt-8">
          <TrustBadges />
        </div> */}

        <div className="headshot-hero-gallery mt-12 relative">
          {/* Decorative border element */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-xl blur-sm opacity-70 z-0"></div>
          <div className="relative z-10">
            <ThreeDBeforeAfterGallery />
          </div>
        </div>
      </div>
    </section>
  )
} 