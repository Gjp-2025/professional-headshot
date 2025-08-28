import "./globals.css";
import { validateConfig } from "@/lib/config";
import { headers } from 'next/headers';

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
  // Extract locale from pathname to set correct lang attribute
  const headersList = headers();
  const pathname = headersList.get('x-pathname') || '';
  
  // Extract locale from pathname (e.g., /zh-cn/page -> zh-cn)
  const localeMatch = pathname.match(/^\/([a-z]{2}-[a-z]{2}|[a-z]{2})(?:\/|$)/);
  const locale = localeMatch ? localeMatch[1] : 'en';

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
