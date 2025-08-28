import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default function RootPage() {
  // Get the user's preferred language from Accept-Language header
  const headersList = headers();
  const acceptLanguage = headersList.get('accept-language') || '';
  
  // Parse preferred languages (simplified approach)
  let locale = 'en'; // default
  
  if (acceptLanguage.includes('zh')) {
    locale = 'zh-cn';
  } else if (acceptLanguage.includes('ja')) {
    locale = 'ja';
  } else if (acceptLanguage.includes('ko')) {
    locale = 'ko';
  }
  
  // Redirect to the localized page
  redirect(`/${locale}`);
}