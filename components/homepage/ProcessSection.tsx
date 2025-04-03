"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { Camera, Sparkles, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const processSteps = [
  {
    number: 1,
    title: "Upload Professional Photos",
    description: "Submit 4-10 high-quality photos: front-facing, side profiles, and various expressions. Ensure good lighting and clear facial visibility.",
    icon: <Camera className="headshot-process-icon h-5 w-5" />,
    images: ["/example1.png", "/example2.png", "/example3.png"]
  },
  {
    number: 2,
    title: "AI Processing",
    description: "Our advanced AI analyzes facial features and creates a professional model. Processing typically takes 20 minutes.",
    icon: <Sparkles className="headshot-process-icon h-5 w-5" />,
    processingImage: "/blur.png"
  },
  {
    number: 3,
    title: "Receive Professional Headshots",
    description: "Get multiple sets of professional headshots with different styles, backgrounds, and poses, perfect for various business scenarios.",
    icon: <CheckCircle2 className="headshot-process-icon h-5 w-5" />,
    resultImages: ["/result1.png", "/result2.png", "/result3.png"]
  }
]

function ProcessStep({ step, isActive, index }: { step: typeof processSteps[0], isActive: boolean, index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const renderVisual = () => {
    if (index === 0) {
      return (
        <div className="headshot-process-upload-grid grid grid-cols-3 gap-2 p-4">
          {step.images?.map((img, i) => (
            <motion.div
              key={`upload-${i}`}
              className="headshot-process-upload-item aspect-square rounded-lg overflow-hidden bg-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 10 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <img src={img} alt="Upload example" className="headshot-process-image w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      )
    }

    if (index === 1) {
      return (
        <motion.div
          className="headshot-process-ai relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0.5 }}
        >
          <img src={step.processingImage} alt="AI processing" className="headshot-process-ai-image rounded-lg w-full" />
          {isInView && (
            <motion.div 
              className="headshot-process-animation absolute inset-0 bg-primary/20 flex items-center justify-center rounded-lg"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="headshot-process-spinner w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}
        </motion.div>
      )
    }

    return (
      <div className="headshot-process-results grid grid-cols-3 gap-2 p-4">
        {step.resultImages?.map((img, i) => (
          <motion.div
            key={`result-${i}`}
            className="headshot-process-result aspect-square rounded-lg overflow-hidden bg-muted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0.5, scale: 0.95 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <img src={img} alt="Result example" className="headshot-process-result-image w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={cn(
        "headshot-process-step group flex flex-col items-center text-center",
        "rounded-2xl border bg-card p-6 shadow-sm transition-all duration-200 hover:shadow-md",
        isActive && "border-primary"
      )}
    >
      <div className="headshot-process-header mb-6 flex items-center gap-4">
        <div className="headshot-process-number-wrapper flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary ring-2 ring-primary/20">
          <div className="headshot-process-number flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {step.number}
          </div>
        </div>
        <div className="headshot-process-icon-wrapper flex h-12 w-12 items-center justify-center rounded-full bg-muted transition-transform duration-200 group-hover:scale-110">
          {step.icon}
        </div>
      </div>

      {renderVisual()}

      <div className="headshot-process-content mt-6 space-y-2">
        <h3 className="headshot-process-title text-xl font-semibold tracking-tight">{step.title}</h3>
        <p className="headshot-process-description text-sm text-muted-foreground">{step.description}</p>
      </div>
    </motion.div>
  )
}

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="how-it-works" className="headshot-process py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="headshot-process-container container px-4 md:px-6">
        <div className="headshot-process-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-process-badge mb-2">
            Simple Process
          </Badge>
          <h2 className="headshot-process-heading text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Professional Headshot Creation Process</h2>
          <p className="headshot-process-subheading max-w-[700px] text-muted-foreground text-lg">
            Our AI technology transforms your photos into professional headshots in three simple steps, delivering multiple styles perfect for your business needs.
          </p>
        </div>
        <div className="headshot-process-steps mt-16 grid gap-8 md:grid-cols-3 md:gap-12">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              isActive={activeStep === index}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
