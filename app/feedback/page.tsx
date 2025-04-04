import { Metadata } from "next"
import FeedbackForm from "@/components/feedback/FeedbackForm"

export const metadata: Metadata = {
  title: "Feedback | Headshots AI",
  description: "We value your opinion. Share your feedback, suggestions, or questions with us.",
}

export default function FeedbackPage() {
  return (
    <div className="container max-w-6xl py-10">
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Feedback</h1>
          <p className="text-xl text-muted-foreground">
            We greatly value your feedback as it helps us to continuously improve and enhance our services.
          </p>
        </div>
        <FeedbackForm />
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold">Other Contact Methods</h2>
          <p className="text-muted-foreground">
            If you have an urgent issue or need direct contact, you can reach us through:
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
              <p className="font-medium">Email</p>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:gejinpeng2023@Gmail.com" className="hover:underline">
                  gejinpeng2023@Gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 