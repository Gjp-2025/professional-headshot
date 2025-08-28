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
import { useTranslations } from 'next-intl'

export default function FeedbackForm() {
  const t = useTranslations('feedback');
  const te = useTranslations('errors');
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Validation schema using translations
  const feedbackSchema = z.object({
    name: z.string().optional(),
    email: z.string().email(te('pleaseEnterValidEmail')).optional().or(z.literal("")),
    message: z.string().min(1, te('messageCannotBeEmpty')),
  })

  type FeedbackFormValues = z.infer<typeof feedbackSchema>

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
        title: t('successTitle'),
        description: t('successDescription'),
      })
      form.reset()
    } catch (error) {
      console.error("Error submitting feedback:", error)
      toast({
        title: t('errorTitle'),
        description: t('errorDescription'),
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 p-6 rounded-lg border bg-background shadow-sm">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold">{t('title')}</h2>
        <p className="text-muted-foreground">
          {t('formDescription')}
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('nameLabel')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('namePlaceholder')} {...field} />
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
                <FormLabel>{t('emailFormLabel')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('emailPlaceholder')} {...field} />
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
                <FormLabel>{t('message')}</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={t('messagePlaceholder')}
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? t('submitting') : t('send')}
          </Button>
        </form>
      </Form>
    </div>
  )
} 