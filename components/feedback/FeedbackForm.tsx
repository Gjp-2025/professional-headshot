"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import axios from "axios"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"

// 验证反馈数据的模式
const feedbackSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("请输入有效的电子邮件地址").optional().or(z.literal("")),
  message: z.string().min(1, "消息不能为空"),
})

type FeedbackFormValues = z.infer<typeof feedbackSchema>

export default function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  })

  async function onSubmit(data: FeedbackFormValues) {
    setIsSubmitting(true)
    try {
      await axios.post("/api/feedback", data)
      toast({
        title: "提交成功！",
        description: "感谢您的反馈，我们会尽快处理。",
      })
      form.reset()
    } catch (error) {
      console.error("提交反馈时出错:", error)
      toast({
        title: "提交失败",
        description: "提交反馈时出错，请稍后再试。",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 p-6 rounded-lg border bg-background shadow-sm">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold">用户反馈</h2>
        <p className="text-muted-foreground">
          我们非常重视您的意见，请随时向我们提供您的反馈。
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>姓名（可选）</FormLabel>
                <FormControl>
                  <Input placeholder="您的姓名" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>电子邮件（可选）</FormLabel>
                <FormControl>
                  <Input placeholder="您的电子邮件" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>消息</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="请分享您的想法、建议或问题..."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "提交中..." : "提交反馈"}
          </Button>
        </form>
      </Form>
    </div>
  )
} 