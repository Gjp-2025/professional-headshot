"use client";

import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe, Check } from 'lucide-react';
import { useTransition } from 'react';
import { useTranslations } from 'next-intl';

const languages = {
  en: { name: 'English', flag: '🇺🇸' },
  'zh-cn': { name: '简体中文', flag: '🇨🇳' },
  ja: { name: '日本語', flag: '🇯🇵' },
  ko: { name: '한국어', flag: '🇰🇷' },
};

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('common');

  // 直接从路径中获取当前语言，这样最准确
  const getCurrentLocale = () => {
    // 匹配路径开头的语言代码，如 /ko, /zh-cn, /ja, /en
    const match = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(?:\/|$)/);
    return match ? match[1] : 'en';
  };

  const currentLocale = getCurrentLocale();
  const currentLanguage = languages[currentLocale as keyof typeof languages];

  const switchLanguage = (newLocale: string) => {
    if (newLocale === currentLocale || isPending) {
      return;
    }

    startTransition(() => {
      // 移除当前路径中的语言前缀
      const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}(?:-[a-z]{2})?/, '') || '/';
      
      // 构造新的路径
      const newPath = `/${newLocale}${pathWithoutLocale}`;
      
      console.log(`Language switch: ${currentLocale} → ${newLocale} | ${pathname} → ${newPath}`);
      
      // 导航到新路径
      router.push(newPath);
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="default" 
          className="h-10 gap-2 px-3 min-w-[64px] border border-border/50 hover:border-border hover:bg-accent/50" 
          disabled={isPending}
        >
          {currentLanguage ? (
            <>
              <span className="text-lg">{currentLanguage.flag}</span>
              <Globe className="h-4 w-4 opacity-70" />
            </>
          ) : (
            <Globe className="h-5 w-5" />
          )}
          <span className="sr-only">{t('switchLanguage')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        side="bottom"
        sideOffset={8}
        className="min-w-[180px] p-2 mt-1 shadow-lg border-2"
      >
        {Object.entries(languages).map(([lang, { name, flag }]) => {
          const isSelected = currentLocale === lang;
          return (
            <DropdownMenuItem
              key={lang}
              onClick={() => switchLanguage(lang)}
              disabled={isPending}
              className={`
                flex items-center justify-between gap-3 px-3 py-2.5 cursor-pointer rounded-md
                transition-colors duration-150 ease-in-out mb-1 last:mb-0
                ${isSelected 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'hover:bg-accent hover:text-accent-foreground'
                }
              `}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base leading-none">{flag}</span>
                <span className="text-sm font-medium leading-none">{name}</span>
              </div>
              {isSelected && (
                <Check className="h-3.5 w-3.5 font-bold" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}