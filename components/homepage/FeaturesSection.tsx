"use client";

import { Camera, Clock, Shield, Star, Users, Image } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useTranslations } from 'next-intl'

const getFeatures = (t: any) => [
  {
    title: t('professional.title'),
    description: t('professional.description'),
    icon: <Users className="h-6 w-6" />
  },
  {
    title: t('fast.title'),
    description: t('fast.description'),
    icon: <Camera className="h-6 w-6" />
  },
  {
    title: t('affordable.title'),
    description: t('affordable.description'),
    icon: <Clock className="h-6 w-6" />
  },
  {
    title: t('variety.title'),
    description: t('variety.description'),
    icon: <Shield className="h-6 w-6" />
  },
  {
    title: t('quality.title'),
    description: t('quality.description'),
    icon: <Image className="h-6 w-6" />
  },
  {
    title: t('aiPowered.title'),
    description: t('aiPowered.description'),
    icon: <Star className="h-6 w-6" />
  }
]

export default function FeaturesSection() {
  const t = useTranslations('features');
  const features = getFeatures(t);
  
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="corp-container px-4 md:px-6">
        <div className="text-center mb-16 feature-heading-block">
          <Badge variant="outline" className="mb-4 feature-badge">{t('badge')}</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4 business-section-title">
            {t('title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-[800px] mx-auto feature-description">
            {t('subtitle')}
          </p>
        </div>
        <div className="business-feature-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="corp-feature-item p-8 rounded-xl bg-background/80 backdrop-blur-sm border border-muted-foreground/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg"
            >
              <div className="feature-icon-wrapper h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 transform transition-transform hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="feature-title text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="feature-text text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}