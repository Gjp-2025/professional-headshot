import { Badge } from "@/components/ui/badge"
import { 
  Briefcase, 
  Building2, 
  Presentation, 
  Globe2, 
  UserPlus, 
  Award 
} from "lucide-react"

const useCases = [
  {
    title: "LinkedIn & Professional Networking",
    description: "Elevate your LinkedIn profile with a polished, professional headshot. Stand out to recruiters and connections with a consistent, high-quality image.",
    icon: <UserPlus className="headshot-usecase-icon h-6 w-6" />
  },
  {
    title: "Corporate Team Pages",
    description: "Create consistent, branded team photos for your company website, ensuring all team members have professional images that reflect your company's identity.",
    icon: <Building2 className="headshot-usecase-icon h-6 w-6" />
  },
  {
    title: "Executive Branding",
    description: "Support C-level executives with high-quality headshots for press releases, speaking engagements, and industry publications.",
    icon: <Briefcase className="headshot-usecase-icon h-6 w-6" />
  },
  {
    title: "Remote Teams",
    description: "Overcome the challenge of coordinating professional photoshoots across distributed teams with AI-generated headshots that maintain quality and consistency.",
    icon: <Globe2 className="headshot-usecase-icon h-6 w-6" />
  },
  {
    title: "Conference Presentations",
    description: "Enhance your professional presence for conference materials, speaker profiles, and presentation slides with polished headshots.",
    icon: <Presentation className="headshot-usecase-icon h-6 w-6" />
  },
  {
    title: "Industry Awards & Recognition",
    description: "Submit professional portraits for industry awards, certifications, and recognition programs that require high-quality headshots.",
    icon: <Award className="headshot-usecase-icon h-6 w-6" />
  }
]

export default function UseCasesSection() {
  return (
    <section className="headshot-usecases py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background overflow-hidden">
      <div className="headshot-usecases-container container px-4 md:px-8 mx-auto">
        <div className="headshot-usecases-header flex flex-col items-center justify-center gap-4 text-center md:gap-8">
          <Badge variant="outline" className="headshot-usecases-badge mb-2">
            Business Applications
          </Badge>
          <h2 className="headshot-usecases-title text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4 leading-tight">
            Professional Use Cases
          </h2>
          <p className="headshot-usecases-description text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover how AI-generated professional headshots can enhance your business presence across multiple platforms and scenarios.
          </p>
        </div>
        <div className="headshot-usecases-grid mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {useCases.map((useCase, index) => (
            <div 
              key={index} 
              className="headshot-usecase-card rounded-xl border bg-background p-6 shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <div className="headshot-usecase-icon-wrapper h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                {useCase.icon}
              </div>
              <h3 className="headshot-usecase-title text-xl font-semibold mb-3">{useCase.title}</h3>
              <p className="headshot-usecase-description text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
} 