import { Badge } from "@/components/ui/badge"
import FAQAccordion from "@/components/homepage/faq-section"

export default function FAQSection() {
  return (
    <section id="faq" className="headshot-faq py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="headshot-faq-container container px-4 md:px-6">
        <div className="headshot-faq-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-faq-badge mb-2">
            Professional Support
          </Badge>
          <h2 className="headshot-faq-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="headshot-faq-description max-w-[700px] text-muted-foreground text-lg">
            Find answers to common questions about our professional headshot service and AI technology.
          </p>
        </div>
        <div className="headshot-faq-content mt-16">
          <FAQAccordion className="headshot-faq-accordion" />
        </div>
      </div>
    </section>
  )
}