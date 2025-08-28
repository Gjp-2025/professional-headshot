"use client";

import { AvatarIcon } from "@radix-ui/react-icons";
import BrandLogo from "./BrandLogo"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import Link from "next/link";
import { Button } from "./ui/button";
import React from "react";
import { ThemeToggle } from "./homepage/theme-toggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from 'next-intl';

interface ClientNavbarProps {
  user: any;
  credits: any;
  stripeIsConfigured: boolean;
  packsIsEnabled: boolean;
}

export default function ClientNavbar({ 
  user, 
  credits, 
  stripeIsConfigured, 
  packsIsEnabled 
}: ClientNavbarProps) {
  const t = useTranslations('nav');
  const tc = useTranslations('common');

  return (
    <header className="sticky top-0 z-[100] w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="flex items-center">
            <BrandLogo size={48} src="/phai-logo.png.png" alt="PHAI logo" />
          </span>
        </Link>
        
        {user && (
          <nav className="hidden md:flex gap-6">
            <Link href="/overview" className="text-sm font-medium hover:text-primary transition-colors">
              {t('home')}
            </Link>
            {packsIsEnabled && (
              <Link href="/overview/packs" className="text-sm font-medium hover:text-primary transition-colors">
                {t('packs')}
              </Link>
            )}
            {stripeIsConfigured && (
              <Link href="/get-credits" className="text-sm font-medium hover:text-primary transition-colors">
                {t('getCredits')}
              </Link>
            )}
            <Link href="/feedback" className="text-sm font-medium hover:text-primary transition-colors">
              {t('feedback')}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeToggle />
          
          {!user && (
            <>
              <Link href="/login" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
                {t('login')}
              </Link>
              <Link href="/feedback" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
                {t('feedback')}
              </Link>
              <Link href="/login">
                <Button>{t('createHeadshots')}</Button>
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-4">
              {stripeIsConfigured && credits && (
                <div className="text-sm text-muted-foreground">
                  {tc('credits')}: {credits.credits || 0}
                </div>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                    <AvatarIcon className="h-6 w-6 text-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 z-[101]">
                  <DropdownMenuLabel className="text-primary text-center overflow-hidden text-ellipsis">
                    {user.email}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/feedback">
                    <DropdownMenuItem>
                      {t('feedback')}
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <form action="/auth/sign-out" method="post">
                    <Button
                      type="submit"
                      className="w-full text-left"
                      variant="ghost"
                    >
                      {t('logout')}
                    </Button>
                  </form>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}