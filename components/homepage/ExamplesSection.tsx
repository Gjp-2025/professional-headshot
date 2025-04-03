import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function ExamplesSection() {
  return (
    <section id="examples" className="headshot-examples border-t py-20 md:py-32 bg-muted/30">
      <div className="headshot-examples-container container px-4 md:px-6">
        <div className="headshot-examples-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-examples-badge mb-2">
            See the Results
          </Badge>
          <h2 className="headshot-examples-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Stunning Transformations</h2>
          <p className="headshot-examples-description max-w-[700px] text-muted-foreground text-lg">
            See how our AI transforms regular selfies into professional headshots that make you stand out.
          </p>
        </div>
        <div className="headshot-examples-grid mt-16 grid gap-4 sm:gap-6 md:gap-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => `/homepage/example000${i + 1}.png`).map((src, i) => (
            <div
              key={i}
              className="headshot-example-card group relative overflow-hidden rounded-lg border bg-background transition-all hover:shadow-lg"
            >
              <div className="headshot-example-image-wrapper h-96 overflow-hidden">
                <div className="headshot-example-image relative h-full w-full transition-all group-hover:scale-105">
                  <Image
                    src={src || "/placeholder.svg"}
                    alt="AI Generated Headshot"
                    fill
                    className="headshot-example-image object-cover"
                  />
                  <div className="headshot-example-badge absolute bottom-2 right-2 rounded-full bg-primary/80 px-2 py-1 text-xs text-white">
                    <span className="headshot-example-badge-content flex items-center gap-1">
                      <span className="headshot-example-badge-dot h-1.5 w-1.5 rounded-full bg-white"></span>
                      AI Generated
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="headshot-examples-cta mt-12 flex justify-center">
          <Link href="/login">
            <Button variant="outline" size="lg" className="headshot-examples-button">
              View More Examples
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}