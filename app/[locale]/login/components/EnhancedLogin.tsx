"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Database } from "@/types/supabase";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import disposableDomains from "disposable-email-domains";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { EnhancedWaitingForMagicLink } from "./EnhancedWaitingForMagicLink";
import { Mail, Clock, Info, ArrowRight, Shield, CheckCircle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from 'next-intl';


type Inputs = {
  email: string;
};

export const EnhancedLogin = ({
  host,
  searchParams,
}: {
  host: string | null;
  searchParams?: { [key: string]: string | string[] | undefined };
}) => {
  // CURSOR: 改动：在客户端根据环境变量决定是否初始化 Supabase 客户端；原因：本地无环境变量时保证组件可渲染
  const canUseSupabase = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) && Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const supabase = canUseSupabase ? createClientComponentClient<Database>() : null;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMagicLinkSent, setIsMagicLinkSent] = useState(false);
  const { toast } = useToast();
  const t = useTranslations('login');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsSubmitting(true);
    try {
      await signInWithMagicLink(data.email);
      setTimeout(() => {
        setIsSubmitting(false);
        toast({
          title: t('emailSent'),
          description: t('emailSentDescription'),
          duration: 5000,
        });
        setIsMagicLinkSent(true);
      }, 1000);
    } catch (error) {
      setIsSubmitting(false);
      toast({
        title: t('errorTitle'),
        variant: "destructive",
        description: t('errorDescription'),
        duration: 5000,
      });
    }
  };

  let inviteToken = null;
  if (searchParams && "inviteToken" in searchParams) {
    inviteToken = searchParams["inviteToken"];
  }

  const protocol = host?.includes("localhost") ? "http" : "https";
  const redirectUrl = `${protocol}://${host}/auth/callback`;

  const signInWithMagicLink = async (email: string) => {
    if (!supabase) {
      throw new Error("Supabase is not configured locally");
    }
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });

    if (error) {
      console.log(`Error: ${error.message}`);
    }
  };

  if (isMagicLinkSent) {
    return (
      <EnhancedWaitingForMagicLink toggleState={() => setIsMagicLinkSent(false)} />
    );
  }

  // 动画配置
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* 左侧品牌展示区 */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary to-primary/70 text-white p-8 flex-col justify-center items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/homepage/example0001.png')] bg-cover bg-center opacity-10"></div>
        
        <motion.div 
          className="relative z-10 max-w-md mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <h1 className="text-3xl font-bold mb-6">{t('brandTitle')}</h1>
          <p className="text-lg mb-8 text-white/80">
            {t('brandDescription')}
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>{t('feature1')}</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>{t('feature2')}</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>{t('feature3')}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 右侧登录表单 */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-background">
        <motion.div 
          className="w-full max-w-md"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div className="flex flex-col gap-6 w-full">
            <div className="text-center mb-2">
              <h2 className="text-2xl font-bold text-primary mb-2">{t('title')}</h2>
              <p className="text-sm text-muted-foreground">
                {t('subtitle')}
              </p>
            </div>



            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4 w-full"
            >
              <div className="flex flex-col gap-1.5">
                <Input
                  type="email"
                  placeholder={t('email')}
                  className="py-6 px-4 bg-secondary/10 border-2 border-secondary/20 focus:border-primary focus:ring-primary transition-all duration-300"
                  {...register("email", {
                    required: true,
                    validate: {
                      emailIsValid: (value: string) =>
                        /^[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value) ||
                        t('emailInvalid'),
                      emailDoesntHavePlus: (value: string) =>
                        /^[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value) ||
                        t('emailNoPlus'),
                      emailIsntDisposable: (value: string) =>
                        !disposableDomains.includes(value.split("@")[1]) ||
                        t('emailNotDisposable'),
                    },
                  })}
                />
                {isSubmitted && errors.email && (
                  <span className={"text-xs text-destructive font-medium"}>
                    {errors.email?.message || t('emailRequired')}
                  </span>
                )}
              </div>

              <Button
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white py-6 transition-all duration-300 group"
                type="submit"
              >
                {t('continueWithEmail')}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            {/* 安全信息 */}
            <div className="mt-6 w-full bg-secondary/20 border border-secondary/30 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-medium text-primary">{t('secureLoginTitle')}</h3>
                  <p className="text-xs text-muted-foreground">
                    {t('secureLoginDescription')}
                  </p>
                </div>
              </div>
            </div>

            {/* 邮件提示信息 */}
            <div className="w-full bg-secondary/10 border border-secondary/20 p-4 rounded-xl">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-2">
                  <h3 className="text-sm font-medium text-primary">{t('tips.title')}</h3>
                  <ul className="text-xs text-muted-foreground space-y-1.5">
                    <li className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {t('tips.inbox')}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {t('tips.delay')}
                    </li>
                    <li>
                      {t('tips.spam')}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};