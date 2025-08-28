import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import type { User } from "@supabase/auth-helpers-nextjs";
import React from "react";
import { Database } from "@/types/supabase";
import ClientSideCredits from "./realtime/ClientSideCredits";
import ClientNavbar from "./ClientNavbar";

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
    <ClientNavbar 
      user={user}
      credits={credits}
      stripeIsConfigured={stripeIsConfigured}
      packsIsEnabled={packsIsEnabled}
    />
  );
}
