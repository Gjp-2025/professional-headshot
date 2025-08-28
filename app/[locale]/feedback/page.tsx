import { Metadata } from "next"
import FeedbackForm from "@/components/feedback/FeedbackForm"
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('feedback');
  
  return {
    title: `${t('title')} | Headshots AI`,
    description: t('metaDescription'),
  }
}

export default async function FeedbackPage() {
  const t = await getTranslations('feedback');
  
  return (
    <div className="container max-w-6xl py-10">
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-xl text-muted-foreground">
            {t('description')}
          </p>
        </div>
        <FeedbackForm />
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold">{t('otherMethods')}</h2>
          <p className="text-muted-foreground">
            {t('urgentContact')}
          </p>
          <div className="flex justify-center gap-6">
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-full bg-primary/10 p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-primary"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <p className="font-medium">{t('emailLabel')}</p>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:gejinpeng2023@Gmail.com" className="hover:underline">
                  gejinpeng2023@Gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 