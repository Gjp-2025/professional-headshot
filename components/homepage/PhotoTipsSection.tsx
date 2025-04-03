import { Badge } from "@/components/ui/badge"
import { 
  Camera, 
  Sun, 
  Shirt, 
  Smile, 
  Image, 
  Lightbulb 
} from "lucide-react"

const photoTips = [
  {
    title: "Lighting Matters",
    description: "Use natural light when possible. Position yourself facing a window for even, flattering illumination. Avoid harsh overhead lighting that creates shadows.",
    icon: <Sun className="headshot-tip-icon h-6 w-6" />
  },
  {
    title: "Professional Attire",
    description: "Wear professional clothing appropriate for your industry. Solid colors work best, especially in neutral tones. Avoid busy patterns or bright colors that distract.",
    icon: <Shirt className="headshot-tip-icon h-6 w-6" />
  },
  {
    title: "Camera Position",
    description: "Position your camera at eye level or slightly above. This creates the most flattering angle for professional headshots. Use a tripod if available.",
    icon: <Camera className="headshot-tip-icon h-6 w-6" />
  },
  {
    title: "Expression & Posture",
    description: "Maintain good posture with shoulders back and head straight. Aim for a natural, approachable expression with a slight smile that conveys confidence.",
    icon: <Smile className="headshot-tip-icon h-6 w-6" />
  },
  {
    title: "Background Selection",
    description: "Choose a clean, simple background without distractions. A neutral wall, office setting, or subtly blurred background works well for professional contexts.",
    icon: <Image className="headshot-tip-icon h-6 w-6" />
  },
  {
    title: "Pre-AI Preparation",
    description: "Take multiple photos with slight variations in pose and expression. This provides our AI with more options to create the perfect professional headshot.",
    icon: <Lightbulb className="headshot-tip-icon h-6 w-6" />
  }
]

export default function PhotoTipsSection() {
  return (
    <section className="headshot-tips py-20 md:py-28 bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      <div className="headshot-tips-container container px-4 md:px-8 mx-auto">
        <div className="headshot-tips-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-tips-badge mb-2">
            Expert Guidance
          </Badge>
          <h2 className="headshot-tips-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4 leading-tight">
            Professional Photo Tips
          </h2>
          <p className="headshot-tips-description text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Follow these expert tips to capture the best possible photos for AI processing, ensuring optimal results for your professional headshots.
          </p>
        </div>
        <div className="headshot-tips-grid mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {photoTips.map((tip, index) => (
            <div 
              key={index} 
              className="headshot-tip-card rounded-xl border bg-background p-6 shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <div className="headshot-tip-icon-wrapper h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                {tip.icon}
              </div>
              <h3 className="headshot-tip-title text-xl font-semibold mb-3">{tip.title}</h3>
              <p className="headshot-tip-description text-muted-foreground">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
} 