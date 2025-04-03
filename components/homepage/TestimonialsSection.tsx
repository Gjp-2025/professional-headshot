import { Badge } from "@/components/ui/badge"
import TestimonialCard from "@/components/homepage/testimonial-card"

const testimonials = [
  {
    quote: "The AI headshots have significantly enhanced our company's professional image. Our executive team's LinkedIn profiles now project a consistent, high-quality brand presence that aligns with our corporate identity.",
    author: "Emily Thompson",
    role: "Head of Corporate Communications, Fortune 500 Company",
    avatarUrl: "/testimonials/executive-woman-1.jpg"
  },
  {
    quote: "As a startup founder, having professional headshots for our team was crucial but expensive. This AI solution delivered studio-quality results at a fraction of the cost, helping us maintain a professional image while managing our budget effectively.",
    author: "David Rodriguez",
    role: "CEO & Founder, Tech Startup",
    avatarUrl: "/testimonials/startup-ceo-1.jpg"
  },
  {
    quote: "The turnaround time and quality of these AI-generated headshots exceeded our expectations. We were able to update our entire sales team's professional profiles within hours, maintaining consistency across all our digital platforms.",
    author: "Sarah Chen",
    role: "VP of Sales, Global Enterprise",
    avatarUrl: "/testimonials/sales-director-1.jpg"
  },
  {
    quote: "The consistent quality across all our team's AI headshots has greatly improved our marketing materials. Our clients have noticed the professional upgrade, commenting on how polished our team page looks now.",
    author: "Michael Jenkins",
    role: "Marketing Director, Mid-size Agency",
    avatarUrl: "/testimonials/marketing-director-1.jpg"
  }
]

export default function TestimonialsSection() {
  return (
    <section className="headshot-testimonials py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="headshot-testimonials-container container px-4 md:px-6">
        <div className="headshot-testimonials-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-testimonials-badge mb-2">
            Enterprise Success Stories
          </Badge>
          <h2 className="headshot-testimonials-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Trusted by Business Leaders</h2>
          <p className="headshot-testimonials-description max-w-[700px] text-muted-foreground text-lg">
            Discover how leading companies and professionals are transforming their digital presence with our AI headshot technology.
          </p>
        </div>
        <div className="headshot-testimonials-grid mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              {...testimonial}
              className="headshot-testimonial-card"
            />
          ))}
        </div>
      </div>
    </section>
  )
}