import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

const images = [
  "/homepage/example0001.png",
  "/homepage/example0002.png",
  "/homepage/example0004.png",
  "/homepage/example0006.png",
]

export default function CTASection() {
  return (
    <section className="headshot-cta py-20 md:py-32 headshot-gradient-primary">
      {/* 装饰性金色元素 */}
      <div className="absolute left-1/4 top-0 w-64 h-64 rounded-full bg-accent/20 blur-3xl opacity-50"></div>
      <div className="absolute right-1/4 bottom-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl opacity-40"></div>
      
      <div className="headshot-cta-container container px-4 md:px-6 relative z-10">
        <div className="headshot-cta-content flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <div className="inline-flex items-center justify-center p-1 px-3 bg-accent/20 rounded-full mb-4">
            <Sparkles className="h-4 w-4 mr-2 text-accent" />
            <span className="text-sm font-medium text-accent-foreground">Premium Service</span>
          </div>
          <h2 className="headshot-cta-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary-foreground">
            Get your AI headshots today
          </h2>
          <p className="headshot-cta-description max-w-[700px] text-primary-foreground/80 text-lg">
            Join thousands of professionals who have elevated their online presence with our AI-generated headshots.
          </p>
          <Link href="/login" className="headshot-cta-link mt-4">
            <Button size="lg" className="headshot-btn-accent headshot-cta-button px-6 py-6 text-lg">
              Create your headshots now
            </Button>
          </Link>
        </div>

        <div className="headshot-cta-gallery mt-16 grid gap-6 grid-cols-2 sm:grid-cols-4">
          {images.map((src, i) => (
            <div key={i} className="headshot-cta-image-wrapper overflow-hidden rounded-lg shadow-lg transform transition-transform hover:scale-105 duration-300 border-2 border-accent/20">
              <Image
                src={src || "/placeholder.svg"}
                alt="AI Generated Headshot"
                width={300}
                height={400}
                className="headshot-cta-image h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}