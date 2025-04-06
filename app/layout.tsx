import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Suspense } from "react";
import AnnouncementBar from "@/components/homepage/announcement-bar"
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/components/homepage/theme-provider"
import { validateConfig } from "@/lib/config";
import Script from "next/script";

// Validate configuration at app initialization
validateConfig();

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: "Professional Headshot AI | Business & Corporate Portrait Generator",
  description: "Create professional headshots with our AI generator. Get high-quality, customized professional headshot photos perfect for LinkedIn, resumes, and corporate profiles. Transform your professional image with realistic business portraits in minutes. Professional headshot solutions for executives and job seekers.",
  keywords: "professional headshot, linkedin headshot, business headshot, corporate headshot, resume photo, executive portrait, professional profile picture, business portrait, career photo, job application headshot",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico'
  },
  alternates: {
    canonical: 'https://www.professionalheadshot.online'
  },
  // Open Graph / Facebook
  openGraph: {
    type: 'website',
    url: 'https://www.professionalheadshot.online',
    title: 'Professional Headshot AI | Business & Corporate Portrait Generator',
    description: 'Create stunning corporate headshots and LinkedIn profile pictures with AI. Get professional business portraits in minutes.',
    siteName: 'Professional Headshot AI',
    images: [
      {
        url: 'https://www.professionalheadshot.online/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Professional Headshot AI - Business & Corporate Portraits'
      }
    ]
  },
  // Twitter
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Headshot AI | Business & Corporate Portrait Generator',
    description: 'Create corporate headshots and LinkedIn profile pictures with AI. Professional business portraits in minutes.',
    images: ['https://www.professionalheadshot.online/twitter-image.jpg'],
    creator: '@professionalheadshot'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <meta httpEquiv="Cache-Control" content="max-age=0, must-revalidate" />
        
        {/* Schema.org JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Professional Headshot AI",
              "description": "AI-powered generator for professional headshots, business portraits, and LinkedIn profile photos",
              "url": "https://www.professionalheadshot.online",
              "applicationCategory": "BusinessApplication",
              "offers": {
                "@type": "AggregateOffer",
                "offers": [
                  {
                    "@type": "Offer",
                    "name": "Business Starter",
                    "description": "Perfect for professionals needing a LinkedIn profile upgrade.",
                    "price": "1",
                    "priceCurrency": "Credit",
                    "availability": "https://schema.org/InStock"
                  },
                  {
                    "@type": "Offer",
                    "name": "Corporate Standard",
                    "description": "Ideal for executives requiring multiple professional headshot options.",
                    "price": "3",
                    "priceCurrency": "Credit",
                    "availability": "https://schema.org/InStock"
                  },
                  {
                    "@type": "Offer",
                    "name": "Executive Premium",
                    "description": "Complete professional image solution for business leaders.",
                    "price": "5",
                    "priceCurrency": "Credit",
                    "availability": "https://schema.org/InStock"
                  }
                ]
              },
              "potentialAction": {
                "@type": "UseAction",
                "result": {
                  "@type": "PhotographAction",
                  "object": "Professional Headshot"
                }
              }
            })
          }}
        />
        
        {/* Business Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Professional Headshot AI",
              "url": "https://www.professionalheadshot.online",
              "logo": "https://www.professionalheadshot.online/logo.png",
              "description": "We provide AI-powered professional headshot generation for LinkedIn, corporate use, and business profiles.",
              "sameAs": [
                "https://www.linkedin.com/company/professionalheadshot",
                "https://twitter.com/professionalheadshot"
              ]
            })
          }}
        />
        
        {/* Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Professional Headshot Generation",
              "provider": {
                "@type": "Organization",
                "name": "Professional Headshot AI"
              },
              "description": "AI-powered generation of professional business headshots and LinkedIn profile photos",
              "offers": {
                "@type": "Offer",
                "price": "1",
                "priceCurrency": "Credit"
              }
            })
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background">
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-N909S1YLR3" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N909S1YLR3');
          `}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AnnouncementBar />
          {/* Remove the section wrapper as it's interfering with sticky positioning */}
          <Suspense
            fallback={
              <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container h-16" />
              </div>
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
