import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { Database } from "@/types/supabase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import ClientSideModelsList from "@/components/realtime/ClientSideModelsList";
import ClientSideCredits from "@/components/realtime/ClientSideCredits";
import { FaChartLine, FaCoins, FaImages } from "react-icons/fa";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const supabase = createServerComponentClient<Database>({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <div>User not found</div>;
  }

  // 获取用户模型数据
  const { data: models } = await supabase
    .from("models")
    .select(
      `*, samples (
      *
    )`
    )
    .eq("user_id", user.id);

  // 获取用户积分数据
  const { data: credits } = await supabase
    .from("credits")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* 顶部欢迎区域 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">欢迎回来</h1>
          <p className="text-muted-foreground">管理您的AI模型和资源</p>
        </div>
        <div className="flex items-center gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="flex items-center gap-3 py-3">
              <FaCoins className="text-primary" />
              <ClientSideCredits creditsRow={credits || null} />
            </CardContent>
          </Card>
          <Link href="/get-credits">
            <Button size="sm">充值积分</Button>
          </Link>
        </div>
      </div>

      {/* 数据统计概览区 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FaImages className="text-primary" />
              <span>模型总数</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{models?.length || 0}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FaChartLine className="text-primary" />
              <span>已完成模型</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {models?.filter(model => model.status === "finished").length || 0}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FaCoins className="text-primary" />
              <span>可用积分</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{credits?.credits || 0}</p>
          </CardContent>
          <CardFooter className="pt-0">
            <Link href="/get-credits" className="text-sm text-primary hover:underline">
              获取更多积分
            </Link>
          </CardFooter>
        </Card>
      </div>

      {/* 模型展示区 */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>您的模型</CardTitle>
          <CardDescription>管理和使用您训练的AI模型</CardDescription>
        </CardHeader>
        <CardContent>
          <ClientSideModelsList serverModels={models ?? []} />
        </CardContent>
      </Card>
    </div>
  );
}
