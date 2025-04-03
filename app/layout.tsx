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
  alternates: {
    canonical: 'https://www.professionalheadshot.online'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.professionalheadshot.online',
    siteName: 'Professional Headshot AI',
    title: 'Professional Headshot AI | Business & Corporate Portrait Generator',
    description: 'Create professional AI headshots for business, LinkedIn, and corporate profiles. Transform your professional image with realistic business portraits in minutes.',
    images: [
      {
        url: 'https://www.professionalheadshot.online/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Professional Headshot AI - Business Portraits',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Headshot AI | Business & Corporate Portrait Generator',
    description: 'Create professional AI headshots for business, LinkedIn, and corporate profiles. Transform your professional image with realistic business portraits in minutes.',
    images: ['https://www.professionalheadshot.online/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.professionalheadshot.online/#website',
        'url': 'https://www.professionalheadshot.online',
        'name': 'Professional Headshot AI',
        'description': 'AI-powered professional headshot generator for business and corporate portraits',
        'publisher': {
          '@id': 'https://www.professionalheadshot.online/#organization'
        },
        'inLanguage': 'en-US'
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.professionalheadshot.online/#organization',
        'name': 'Professional Headshot AI',
        'url': 'https://www.professionalheadshot.online',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.professionalheadshot.online/logo.svg',
          'width': 200,
          'height': 60
        },
        'sameAs': []
      },
      {
        '@type': 'SoftwareApplication',
        'name': 'Professional Headshot AI',
        'applicationCategory': 'BusinessApplication',
        'operatingSystem': 'Web',
        'offers': {
          '@type': 'Offer',
          'price': '9.99',
          'priceCurrency': 'USD'
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.8',
          'ratingCount': '1250'
        }
      },
      {
        '@type': 'Service',
        'name': 'Professional AI Headshot Generation',
        'serviceType': 'Professional Photography',
        'provider': {
          '@id': 'https://www.professionalheadshot.online/#organization'
        },
        'description': 'AI-powered generation of professional headshots for business and corporate use',
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'USD',
          'lowPrice': '9.99',
          'highPrice': '49.99'
        }
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background">
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-YE4EWG8EVV" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YE4EWG8EVV');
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
