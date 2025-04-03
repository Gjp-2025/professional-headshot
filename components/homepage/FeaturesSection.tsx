import { Camera, Clock, Shield, Star, Users, Image } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Professional Business Style",
    description: "Tailored for corporate environments and LinkedIn profiles",
    icon: <Users className="headshot-feature-icon h-6 w-6" />
  },
  {
    title: "Studio Quality Output",
    description: "Professional-grade photos perfect for executive profiles",
    icon: <Camera className="headshot-feature-icon h-6 w-6" />
  },
  {
    title: "Rapid Turnaround",
    description: "Get your professional headshots within 20 minutes",
    icon: <Clock className="headshot-feature-icon h-6 w-6" />
  },
  {
    title: "Full Commercial Rights",
    description: "Use your headshots for all business and marketing needs",
    icon: <Shield className="headshot-feature-icon h-6 w-6" />
  },
  {
    title: "Multiple Variations",
    description: "Generate different poses and backgrounds for versatility",
    icon: <Image className="headshot-feature-icon h-6 w-6" />
  },
  {
    title: "AI-Powered Excellence",
    description: "Cutting-edge AI ensures consistent professional quality",
    icon: <Star className="headshot-feature-icon h-6 w-6" />
  }
]

export default function FeaturesSection() {
  return (
    <section className="headshot-features py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="headshot-features-container container px-4 md:px-6">
        <div className="headshot-features-header text-center mb-16">
          <Badge variant="outline" className="headshot-features-badge mb-4">Professional Features</Badge>
          <h2 className="headshot-features-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
            Enterprise-Grade Professional Headshots
          </h2>
          <p className="headshot-features-description text-xl text-muted-foreground max-w-[800px] mx-auto">
            Everything you need to elevate your professional image with studio-quality business portraits
          </p>
        </div>
        <div className="headshot-features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="headshot-feature-card p-8 rounded-xl bg-background/80 backdrop-blur-sm border border-muted-foreground/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg"
            >
              <div className="headshot-feature-icon-wrapper h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 transform transition-transform group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="headshot-feature-title text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="headshot-feature-description text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}