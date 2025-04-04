import { Metadata } from "next"
import FeedbackForm from "@/components/feedback/FeedbackForm"

export const metadata: Metadata = {
  title: "用户反馈 | Headshots AI",
  description: "我们重视您的意见，请分享您的反馈、建议或问题。",
}

export default function FeedbackPage() {
  return (
    <div className="container max-w-6xl py-10">
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight">用户反馈</h1>
          <p className="text-xl text-muted-foreground">
            我们非常重视您的反馈，它能帮助我们不断改进和提高我们的服务质量。
          </p>
        </div>
        <FeedbackForm />
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold">其他联系方式</h2>
          <p className="text-muted-foreground">
            如果您有紧急问题或需要直接联系，可以通过以下方式与我们沟通：
          </p>
          <div className="flex justify-center gap-6">
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-full bg-primary/10 p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-primary"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <p className="font-medium">电子邮件</p>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:support@astria.ai" className="hover:underline">
                  support@astria.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 