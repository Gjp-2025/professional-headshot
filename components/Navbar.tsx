import { AvatarIcon } from "@radix-ui/react-icons";
// CURSOR: 改动：移除 Camera 图标并改为使用 next/image；原因：导航栏 logo 需与浏览器标签的 favicon 保持一致
// CURSOR: 改动：移除未使用的 next/image 直接导入；原因：改为使用 BrandLogo 组件
// CURSOR: 改动：引入 BrandLogo 组件以实现本地图像去底；原因：满足“使用 phai-logo.png.png 且无背景色”的需求
import BrandLogo from "./BrandLogo"
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import type { User } from "@supabase/auth-helpers-nextjs";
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
import { Database } from "@/types/supabase";
import ClientSideCredits from "./realtime/ClientSideCredits";
import { ThemeToggle } from "./homepage/theme-toggle";

export const dynamic = "force-dynamic";

const stripeIsConfigured = process.env.NEXT_PUBLIC_STRIPE_IS_ENABLED === "true";
const packsIsEnabled = process.env.NEXT_PUBLIC_TUNE_TYPE === "packs";
export const revalidate = 0;

export default async function Navbar() {
  // CURSOR: 改动：在本地未配置 Supabase 时跳过初始化并视作未登录；原因：保证无环境变量也可渲染页面
  const supabaseUrlIsSet = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseAnonKeyIsSet = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const canUseSupabase = supabaseUrlIsSet && supabaseAnonKeyIsSet;

  let user: User | null;
  let credits: Database["public"]["Tables"]["credits"]["Row"] | null = null;

  if (canUseSupabase) {
    const supabase = createServerComponentClient<Database>({ cookies });

    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser();
    user = supabaseUser;

    const { data: creditsRow } = await supabase
      .from("credits")
      .select("*")
      .eq("user_id", user?.id ?? "")
      .single();
    credits = creditsRow;
  } else {
    user = null;
    credits = null;
  }

  return (
    <header className="sticky top-0 z-[100] w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* CURSOR: 改动：使用更高分辨率的站点图标并放大显示；原因：解决 32px favicon 放大后模糊与过小的问题 */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="flex items-center">
            {/* CURSOR: 改动：使用 BrandLogo 移除近白背景并以 48px 显示；原因：确保无底色且清晰 */}
            <BrandLogo size={48} src="/phai-logo.png.png" alt="PHAI logo" />
          </span>
        </Link>
        
        {user && (
          <nav className="hidden md:flex gap-6">
            <Link href="/overview" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            {packsIsEnabled && (
              <Link href="/overview/packs" className="text-sm font-medium hover:text-primary transition-colors">
                Packs
              </Link>
            )}
            {stripeIsConfigured && (
              <Link href="/get-credits" className="text-sm font-medium hover:text-primary transition-colors">
                Get Credits
              </Link>
            )}
            <Link href="/feedback" className="text-sm font-medium hover:text-primary transition-colors">
              Feedback
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          {!user && (
            <>
              <Link href="/login" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
                Login
              </Link>
              <Link href="/feedback" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
                Feedback
              </Link>
              <Link href="/login">
                <Button>Create headshots</Button>
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-4">
              {stripeIsConfigured && (
                <ClientSideCredits creditsRow={credits} />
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
                      Feedback
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <form action="/auth/sign-out" method="post">
                    <Button
                      type="submit"
                      className="w-full text-left"
                      variant="ghost"
                    >
                      Log out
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
