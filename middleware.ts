import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

import type { NextRequest } from 'next/server'
import { Database } from './types/supabase'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  try {
    const supabase = createMiddlewareClient<Database>({ req, res })
    await supabase.auth.getSession()
  } catch (error) {
    console.error('Middleware error:', error)
    // 继续处理请求，即使Supabase客户端创建失败
  }
  return res
}