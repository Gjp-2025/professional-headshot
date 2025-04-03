import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="headshot-error-page flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-4 py-24 text-center">
      <div className="headshot-error-container max-w-md mx-auto">
        <div className="headshot-error-code rounded-full bg-primary/10 w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold text-primary">404</span>
        </div>
        
        <h1 className="headshot-error-title text-4xl font-bold tracking-tight mb-4">
          Page Not Found
        </h1>
        
        <p className="headshot-error-description text-lg text-muted-foreground mb-8">
          We couldn't find the page you're looking for. The link might be incorrect, or the page may have been moved or deleted.
        </p>
        
        <div className="headshot-error-actions flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="default" 
            className="headshot-error-home-button"
            asChild
          >
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Link>
          </Button>
          
          <Button 
            variant="outline" 
            className="headshot-error-back-button"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
} 