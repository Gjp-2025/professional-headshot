import { useEffect, useState } from 'react';
import { ImageInspectionResult, inspectImage } from '@/lib/imageInspection';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export interface ImageInspectorProps {
  file: File;
  type: string;
  onInspectionComplete: (result: ImageInspectionResult) => void;
}

export function ImageInspector({ file, type, onInspectionComplete }: ImageInspectorProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [issues, setIssues] = useState<string[]>([]);
  const tc = useTranslations('common');
  const ti = useTranslations('imageInspection');
  const te = useTranslations('errors');

  useEffect(() => {
    const controller = new AbortController();
    
    const inspect = async () => {
      try {
        setIsLoading(true);
        const result = await inspectImage(file, type);
        if (!controller.signal.aborted) {
          const detectedIssues: string[] = [];

          if (result.selfie) {
            detectedIssues.push(ti('selfie'));
          }
          if (result.blurry) {
            detectedIssues.push(ti('imageIsBlurry'));
          }
          if (result.includes_multiple_people) {
            detectedIssues.push(ti('multiplePeople'));
          }
          if (result.full_body_image_or_longshot) {
            detectedIssues.push(ti('imageNotCloseUp'));
          }
          if (result.wearing_sunglasses) {
            detectedIssues.push(ti('wearingSunglasses'));
          }
          if (result.wearing_hat) {
            detectedIssues.push(ti('wearingHat'));
          }
          if (result.funny_face) {
            detectedIssues.push(ti('funnyFace'));
          }
          if (result.name && result.name !== type) {
            detectedIssues.push(`${ti('detected')} ${result.name}, ${ti('expected')} ${type}`);
          }

          setIssues(detectedIssues);
          onInspectionComplete(result);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setIssues([te('failedToInspectImage')]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    inspect();

    return () => {
      controller.abort();
    };
  }, [file, type]);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted-foreground w-full">
        <Loader2 className="h-3 w-3 animate-spin" />
        {tc('inspectingImage')}
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="text-xs text-green-600">
        {tc('imageLooksGood')}
      </div>
    );
  }

  return (
    <ul className="text-xs w-16 text-wrap pl-2">
      {issues.map((issue, index) => (
        <li key={index} className="text-yellow-500">⚠️{issue}</li>
      ))}
    </ul>
  );
}


