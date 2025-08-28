"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import { Database } from "@/types/supabase";
import { Icons } from "./icons";
import { useRouter } from "next/navigation";
import { modelRowWithSamples } from "@/types/utils";
import { FaCheck, FaClock } from "react-icons/fa";
import { useTranslations } from 'next-intl';


type ModelsTableProps = {
  models: modelRowWithSamples[];
};

export default function ModelsTable({ models }: ModelsTableProps) {
  const t = useTranslations('overview');
  const router = useRouter();
  const handleRedirect = (id: number) => {
    router.push(`/overview/models/${id}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {models?.map((model) => (
        <Card 
          key={model.modelId}
          onClick={() => handleRedirect(model.id)}
          className="cursor-pointer hover:shadow-md transition-shadow duration-300 overflow-hidden"
        >
          <div className="relative h-40 bg-secondary/30 overflow-hidden">
            <div className="flex gap-1 absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/30 to-transparent">
              <Badge
                className="flex gap-2 items-center"
                variant={
                  model.status === "finished" ? "default" : "secondary"
                }
              >
                {model.status === "processing" ? (
                  <>
                    <FaClock className="h-3 w-3" />
                    {t('training')}
                    <Icons.spinner className="h-3 w-3 animate-spin" />
                  </>
                ) : model.status === "finished" ? (
                  <>
                    <FaCheck className="h-3 w-3" />
                    {t('completed')}
                  </>
                ) : (
                  model.status
                )}
              </Badge>
              <Badge variant="outline" className="bg-white/80">
                {model.type}
              </Badge>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              {model.samples.length > 0 ? (
                <div className="flex -space-x-4 overflow-hidden p-4">
                  {model.samples.slice(0, 3).map((sample) => (
                    <Avatar key={sample.id} className="h-20 w-20 border-2 border-white">
                      <AvatarImage src={sample.uri} className="object-cover" />
                    </Avatar>
                  ))}
                  {model.samples.length > 3 && (
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 border-2 border-white text-primary font-medium">
                      +{model.samples.length - 3}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-muted-foreground">{t('noSampleImages')}</div>
              )}
            </div>
          </div>
          
          <CardContent className="p-4">
            <h3 className="font-medium text-lg truncate">{model.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {model.samples.length} {t('sampleImages')}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
