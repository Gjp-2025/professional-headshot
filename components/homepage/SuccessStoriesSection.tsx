import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const successStories = [
  {
    title: "Global Tech Firm Unified Team Profiles in 48 Hours",
    description: "A Fortune 500 tech company with 350+ team members across 15 countries needed consistent professional headshots for their website redesign. Traditional photography would have taken months and cost $50,000+.",
    results: "Using our platform, they uploaded employee photos and received professional, consistent headshots within 48 hours. The project cost was reduced by 85%, and HR reported a 92% satisfaction rate from employees.",
    image: "/homepage/example0001.png",
    logo: "/logos/tech-logo.svg"
  },
  {
    title: "Financial Services Startup Enhanced Brand Credibility",
    description: "A growing fintech startup with 25 team members needed to establish credibility quickly. Their team had inconsistent, low-quality profile photos across platforms, undermining their professional image.",
    results: "Our AI headshots provided them with consistent, professional portraits that enhanced their website and pitch materials. They reported a 40% increase in positive feedback during investor meetings following the upgrade.",
    image: "/homepage/example0002.png",
    logo: "/logos/finance-logo.svg"
  },
  {
    title: "Remote SaaS Company Maintained Visual Consistency",
    description: "A fully-remote SaaS company struggled with team cohesion in visual marketing materials. With team members across different time zones, coordinating professional photoshoots was impossible.",
    results: "Our platform allowed team members to generate consistent headshots regardless of location. The company achieved visual unity in their marketing materials and team pages, strengthening their brand identity.",
    image: "/homepage/example0003.png",
    logo: "/logos/saas-logo.svg"
  }
]

export default function SuccessStoriesSection() {
  return (
    <section className="headshot-success py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background overflow-hidden">
      <div className="headshot-success-container container px-4 md:px-8 mx-auto">
        <div className="headshot-success-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-success-badge mb-2">
            Client Success
          </Badge>
          <h2 className="headshot-success-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4 leading-tight">
            Success Stories
          </h2>
          <p className="headshot-success-description text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            See how businesses of all sizes have transformed their professional image with our AI headshot technology.
          </p>
        </div>
        
        <div className="headshot-success-stories mt-12 md:mt-16 space-y-16">
          {successStories.map((story, index) => (
            <div key={index} className="headshot-success-story grid md:grid-cols-2 gap-8 items-center">
              <div className={`headshot-success-content ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="mb-4 flex justify-start">
                  {story.logo && (
                    <div className="h-8 w-auto">
                      <Image src={story.logo} alt="Company logo" width={120} height={32} className="headshot-success-logo" />
                    </div>
                  )}
                </div>
                <h3 className="headshot-success-story-title text-2xl md:text-3xl font-semibold mb-4">
                  {story.title}
                </h3>
                <p className="headshot-success-challenge text-muted-foreground mb-4">
                  <span className="font-semibold text-foreground">Challenge: </span> 
                  {story.description}
                </p>
                <p className="headshot-success-results text-muted-foreground mb-6">
                  <span className="font-semibold text-foreground">Results: </span> 
                  {story.results}
                </p>
              </div>
              
              <div className={`headshot-success-image ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="rounded-xl overflow-hidden shadow-lg border">
                  <Image 
                    src={story.image} 
                    alt="Success story" 
                    width={600} 
                    height={400} 
                    className="w-full h-auto object-cover" 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="headshot-success-cta mt-16 text-center">
          <Link href="/login">
            <Button className="headshot-success-button">
              Get started with your headshots
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
} 