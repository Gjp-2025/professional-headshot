"use client";

import Link from "next/link";
import { Camera } from "lucide-react";
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="border-t py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="flex items-center">
                <Camera className="h-6 w-6 text-primary" />
                <span className="text-primary font-bold ml-1">PHAI</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              {t('description')}
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-medium">{t('product')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#examples" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Examples
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-medium">{t('support')}</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="https://github.com/astriaai/headshots-starter" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link 
                  href="https://docs.astria.ai/docs/api/pack/pack/" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link 
                  href="https://twitter.com/Astria_AI" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                >
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-medium">{t('legal')}</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/feedback" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Feedback
                </Link>
              </li>
              <li>
                <Link 
                  href="mailto:gejinpeng2023@Gmail.com" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t('contact')}
                </Link>
              </li>
              <li>
                <Link 
                  href="https://choosealicense.com/licenses/mit/" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                >
                  License
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PHAI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Open-source powered by{" "}
              <Link
                href="https://www.astria.ai/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Astria
              </Link>
              ,{" "}
              <Link
                href="https://supabase.com/"
                className="text-primary hover:underline"
                target="_blank"
              >
                Supabase
              </Link>
              , and{" "}
              {process.env.DEPLOYMENT_PROVIDER === "replit" ? (
                <Link
                  href="https://replit.com/@leap-ai/Headshot-AI-Professional-Headshots-with-Leap-AI"
                  className="text-primary hover:underline"
                  target="_blank"
                >
                  Replit
                </Link>
              ) : (
                <Link
                  href="https://vercel.com/"
                  className="text-primary hover:underline"
                  target="_blank"
                >
                  Vercel
                </Link>
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
