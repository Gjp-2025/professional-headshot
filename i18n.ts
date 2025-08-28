import {getRequestConfig} from 'next-intl/server';

export const locales = ['en', 'zh-cn', 'ja', 'ko'] as const;
export const defaultLocale = 'en' as const;

export default getRequestConfig(async ({locale}) => {
  // Validate locale exists or fallback to default
  const validLocale = (locale && locales.includes(locale as any)) ? locale : defaultLocale;
  
  return {
    locale: validLocale,
    messages: (await import(`./messages/${validLocale}.json`)).default
  };
});