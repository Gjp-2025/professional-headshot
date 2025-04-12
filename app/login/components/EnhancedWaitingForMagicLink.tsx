import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export const EnhancedWaitingForMagicLink = ({
  toggleState,
}: {
  toggleState: () => void;
}) => {
  // 动画配置
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* 左侧品牌展示区 - 保持与登录页一致 */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary to-primary/70 text-white p-8 flex-col justify-center items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/homepage/example0001.png')] bg-cover bg-center opacity-10"></div>
        
        <motion.div 
          className="relative z-10 max-w-md mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <h1 className="text-3xl font-bold mb-6">Professional Headshots for Business & LinkedIn</h1>
          <p className="text-lg mb-8 text-white/80">
            Create stunning corporate headshots and LinkedIn profile pictures with AI. Get professional business portraits in minutes.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>Professional quality in minutes</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>Multiple styles and backgrounds</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-secondary" />
              <span>Perfect for LinkedIn and business profiles</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 右侧等待魔法链接提示 */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-background">
        <motion.div 
          className="w-full max-w-md"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div className="flex flex-col gap-6 w-full text-center">
            <div className="mx-auto bg-secondary/20 rounded-full p-6 mb-2">
              <Mail className="h-12 w-12 text-primary" />
            </div>
            
            <h2 className="text-2xl font-bold text-primary">Check your email</h2>
            
            <div className="space-y-3">
              <p className="text-base text-muted-foreground">
                We've sent you a magic link to access your account.
              </p>
              <p className="text-sm text-muted-foreground/80">
                Click the link in the email to sign in to your account. If you don't see it, check your spam folder.
              </p>
            </div>

            <div className="w-full bg-secondary/10 border border-secondary/20 p-4 rounded-xl mt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>The email was sent to the address you provided</span>
              </div>
            </div>
            
            <div className="mt-6">
              <Button 
                onClick={toggleState} 
                variant="outline" 
                className="font-medium border-2 hover:bg-secondary/10 hover:text-primary transition-all duration-300"
              >
                <ArrowLeft size={16} className="mr-2" />
                Back to login
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};