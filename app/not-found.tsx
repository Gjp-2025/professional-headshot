import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="space-y-6 max-w-3xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            404 - 页面未找到
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">
            抱歉，您访问的页面不存在或已被移除。
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              返回首页
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              登录账户
            </Button>
          </Link>
        </div>
        <p className="text-muted-foreground">
          如果您认为这是一个错误，请联系我们的客服团队获取帮助。
        </p>
      </div>
    </section>
  );
} 