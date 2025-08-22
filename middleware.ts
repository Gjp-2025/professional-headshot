import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

import type { NextRequest } from 'next/server'
import { Database } from './types/supabase'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  // CURSOR: 改动：在本地未配置 Supabase 时跳过中间件初始化；原因：避免启动时报错
  const canUseSupabase = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) && Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  if (!canUseSupabase) {
    return res
  }
  try {
    const supabase = createMiddlewareClient<Database>({ req, res })
    await supabase.auth.getSession()
  } catch (error) {
    console.error('Middleware error:', error)
    // 继续处理请求，即使Supabase客户端创建失败
  }
  return res
}