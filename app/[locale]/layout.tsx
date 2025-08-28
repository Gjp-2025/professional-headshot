import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/homepage/theme-provider";

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Props) {
  // Validate locale before proceeding
  if (!locales.includes(locale as any)) {
    return {
      title: 'Professional AI Headshots | Business & LinkedIn Photos',
      description: 'Create stunning professional headshots with AI. Perfect for LinkedIn profiles, business cards, and corporate websites. Studio-quality results in minutes.'
    };
  }

  try {
    const t = await getTranslations({ locale, namespace: 'metadata' });

    return {
      title: t('title'),
      description: t('description'),
      alternates: {
        languages: {
          en: '/en',
          'zh-cn': '/zh-cn',
          ja: '/ja',
          ko: '/ko'
        }
      }
    };
  } catch (error) {
    // Fallback metadata if translation fails
    return {
      title: 'Professional AI Headshots | Business & LinkedIn Photos',
      description: 'Create stunning professional headshots with AI. Perfect for LinkedIn profiles, business cards, and corporate websites. Studio-quality results in minutes.'
    };
  }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: Props) {
  if (!locales.includes(locale as any)) notFound();

  // ULTRAFIX: Directly load messages bypassing next-intl config
  const messages = await import(`../../messages/${locale}.json`).then(module => module.default);

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster />
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}