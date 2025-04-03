"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown } from "lucide-react"

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
  index: number
}

function FAQItem({ question, answer, isOpen, onClick, index }: FAQItemProps) {
  return (
    <motion.div
      className="border-b last:border-b-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-4 text-left font-medium transition-all hover:text-primary"
      >
        <span>{question}</span>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-muted-foreground">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface FAQSectionProps {
  className?: string;
}

export default function FAQSection({ className = "" }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "How does your AI technology ensure professional-grade headshots?",
      answer:
        "Our advanced AI system combines multiple neural networks to analyze facial features, expressions, and lighting conditions. It then applies professional photography principles, including optimal lighting, background enhancement, and facial feature refinement, to create headshots that meet corporate standards. The technology has been trained on thousands of professional business portraits to ensure consistent, high-quality results.",
    },
    {
      question: "What makes your service different from traditional photography studios?",
      answer:
        "Unlike traditional studios, our AI-powered service offers instant scalability, consistent quality, and significant cost savings. You can update your entire team's professional images in minutes rather than days, with guaranteed consistency across all headshots. Our technology also eliminates the need for scheduling, travel, and studio setup, making it ideal for remote teams and fast-growing companies.",
    },
    {
      question: "How do you ensure privacy and data security for corporate clients?",
      answer:
        "We implement enterprise-grade security measures, including end-to-end encryption, secure data storage, and strict access controls. All uploaded images are processed in secure environments and automatically deleted after generation. We are GDPR and CCPA compliant, and offer additional security features for enterprise clients, including custom data retention policies and dedicated security teams.",
    },
    {
      question: "Can you accommodate specific corporate branding requirements?",
      answer:
        "Yes, we offer custom styling options to match your company's brand guidelines. This includes specific background colors, lighting preferences, and even custom filters to maintain brand consistency across all team headshots. Enterprise clients can work with our design team to create custom presets that align with their corporate identity.",
    },
    {
      question: "What support do you provide for large-scale team implementations?",
      answer:
        "For enterprise clients, we provide dedicated account managers, bulk upload capabilities, and custom integration options. Our team can assist with onboarding, provide training materials, and help implement the service across your organization. We also offer API access for seamless integration with your existing HR and corporate systems.",
    },
    {
      question: "How do you handle international teams with diverse representation?",
      answer:
        "Our AI technology has been trained on a diverse dataset to ensure accurate representation across different ethnicities, skin tones, and cultural contexts. We continuously update our models to maintain inclusivity and provide region-specific styling options to respect cultural preferences in professional imagery.",
    },
  ]

  return (
    <div className={`w-full max-w-3xl mx-auto ${className}`}>
      {faqs.map((faq, index) => (
        <FAQItem
          key={index}
          question={faq.question}
          answer={faq.answer}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
          index={index}
        />
      ))}
    </div>
  )
}

