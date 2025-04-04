import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { z } from "zod"

// 验证反馈数据的模式
const feedbackSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  message: z.string().min(1, "消息不能为空"),
})

export async function POST(req: Request) {
  try {
    const supabase = createRouteHandlerClient({ cookies })
    const body = await req.json()

    // 验证输入数据
    const result = feedbackSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: "验证失败", details: result.error.format() },
        { status: 400 }
      )
    }

    const { name, email, message } = result.data

    // 检查当前用户（如果已登录）
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // 插入反馈
    const { data, error } = await supabase.from("feedback").insert({
      name,
      email,
      message,
      user_id: user?.id || null,
    })

    if (error) {
      console.error("提交反馈时出错:", error)
      return NextResponse.json(
        { error: "提交反馈时出错" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("处理反馈时出错:", error)
    return NextResponse.json(
      { error: "处理反馈时出错" },
      { status: 500 }
    )
  }
} 