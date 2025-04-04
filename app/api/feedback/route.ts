import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { z } from "zod"

// Validation schema for feedback data
const feedbackSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  message: z.string().min(1, "Message cannot be empty"),
})

export async function POST(req: Request) {
  try {
    const supabase = createRouteHandlerClient({ cookies })
    const body = await req.json()

    // Validate input data
    const result = feedbackSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.format() },
        { status: 400 }
      )
    }

    const { name, email, message } = result.data

    // Check current user (if logged in)
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // Insert feedback
    const { data, error } = await supabase.from("feedback").insert({
      name,
      email,
      message,
      user_id: user?.id || null,
    })

    if (error) {
      console.error("Error submitting feedback:", error)
      return NextResponse.json(
        { error: "Error submitting feedback" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error processing feedback:", error)
    return NextResponse.json(
      { error: "Error processing feedback" },
      { status: 500 }
    )
  }
} 