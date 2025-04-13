"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { FaChartLine, FaCoins, FaImages, FaCheck, FaClock, FaArrowUp, FaArrowDown, FaUser, FaBriefcase, FaLinkedin } from "react-icons/fa";
import { Database } from "@/types/supabase";
import { modelRowWithSamples } from "@/types/utils";
import { Icons } from "@/components/icons";

// Professional Headshot AI Dashboard - Client Component

// Professional Headshot AI Dashboard
export default function OptimizedOverview() {
  // Mock data
  const [credits, setCredits] = useState({ credits: 10 });
  const [models, setModels] = useState<modelRowWithSamples[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalModels: 0,
    finishedModels: 0,
    usageThisMonth: 5,
    usageChange: 20, // percentage
  });

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      const mockModels = [
        {
          id: 1,
          modelId: "model1",
          name: "Business Style",
          status: "finished",
          type: "Professional",
          samples: [
            { id: 1, uri: "/placeholder.jpg" },
            { id: 2, uri: "/placeholder.jpg" },
            { id: 3, uri: "/placeholder.jpg" },
            { id: 4, uri: "/placeholder.jpg" },
          ],
        },
        {
          id: 2,
          modelId: "model2",
          name: "Casual Style",
          status: "processing",
          type: "Lifestyle",
          samples: [
            { id: 5, uri: "/placeholder.jpg" },
            { id: 6, uri: "/placeholder.jpg" },
          ],
        },
        {
          id: 3,
          modelId: "model3",
          name: "Creative Style",
          status: "finished",
          type: "Artistic",
          samples: [
            { id: 7, uri: "/placeholder.jpg" },
            { id: 8, uri: "/placeholder.jpg" },
            { id: 9, uri: "/placeholder.jpg" },
          ],
        },
      ] as any;

      setModels(mockModels);
      setStats({
        totalModels: mockModels.length,
        finishedModels: mockModels.filter(m => m.status === "finished").length,
        usageThisMonth: 5,
        usageChange: 20,
      });
      setLoading(false);
    }, 1000);
  }, []);

  const handleRedirect = (id: number) => {
    // Simulate redirect
    console.log(`Redirecting to model ${id}`);
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto px-4" aria-label="Professional Headshot AI Dashboard">
      {/* Top welcome area - using brand deep blue theme */}
      <div className="bg-[hsl(210,100%,25%)] rounded-xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Welcome to Your Professional Headshot Studio</h1>
            <p className="text-blue-200 mt-1">Manage your AI business portraits and corporate headshot resources</p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="flex items-center gap-3 py-3">
                <FaCoins className="text-yellow-400" />
                <div>
                  <p className="text-sm text-blue-200">Headshot Credits</p>
                  <p className="text-xl font-bold">{credits.credits}</p>
                </div>
              </CardContent>
            </Card>
            <Link href="/get-credits">
              <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black font-medium">
                Get Headshot Credits
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Models display area - moved to top */}
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold">Your Professional Headshot Models</h2>
            <p className="text-muted-foreground">Manage and use your trained AI business portrait models</p>
          </div>
          <Link href="/overview/packs" className="mt-2 md:mt-0">
            <Button size={"sm"} className="bg-primary hover:bg-primary/90">
              <FaImages className="mr-2" /> Create New Business Headshot
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="h-64 animate-pulse">
                <div className="h-40 bg-gray-200 dark:bg-gray-700"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : models.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {models.map((model) => (
              <Card 
                key={model.modelId}
                onClick={() => handleRedirect(model.id)}
                className="cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden border-2 hover:border-primary/50"
              >
                <div className="relative h-40 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
                  <div className="flex gap-1 absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/40 to-transparent z-10">
                    <Badge
                      className="flex gap-2 items-center"
                      variant={model.status === "finished" ? "default" : "secondary"}
                    >
                      {model.status === "processing" ? (
                        <>
                          <FaClock className="h-3 w-3" />
                          Creating Headshot
                          <Icons.spinner className="h-3 w-3 animate-spin" />
                        </>
                      ) : model.status === "finished" ? (
                        <>
                          <FaCheck className="h-3 w-3" />
                          Ready for LinkedIn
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
                        {model.samples.slice(0, 3).map((sample, index) => (
                          <Avatar key={sample.id} className="h-20 w-20 border-2 border-white shadow-md transform hover:scale-105 transition-transform duration-200" style={{ zIndex: 3 - index }}>
                            <AvatarImage src={sample.uri} className="object-cover" />
                            <AvatarFallback>AI</AvatarFallback>
                          </Avatar>
                        ))}
                        {model.samples.length > 3 && (
                          <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 border-2 border-white text-primary font-medium shadow-md">
                            +{model.samples.length - 3}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-muted-foreground">No sample images</div>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg truncate">{model.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <FaImages className="h-3 w-3" />
                    {model.samples.length} professional samples
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="w-full border-dashed border-2 p-6">
            <div className="flex flex-col gap-6 items-center py-10">
              <FaImages size={80} className="text-primary/50" />
              <h1 className="text-2xl font-medium text-center">
                Start creating your professional business headshots
              </h1>
              <p className="text-muted-foreground text-center max-w-md">
                Upload your photos, train a personalized AI model, and create professional corporate headshots perfect for LinkedIn and business profiles
              </p>
              <div className="mt-2">
                <Link href="/overview/packs">
                  <Button size={"lg"} className="bg-primary hover:bg-primary/90">
                    <FaImages className="mr-2" /> Create Professional Headshots
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Usage statistics overview - enhanced design */}
      <div className="mt-4">
        <h2 className="text-2xl font-bold mb-4">Your Professional Headshot Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800/50 hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-blue-700 dark:text-blue-400">
                <FaImages className="text-blue-500 dark:text-blue-400" />
                <span>Total Headshot Models</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-800 dark:text-blue-300">{stats.totalModels}</p>
              <p className="text-sm text-blue-600 dark:text-blue-500 mt-1">All your business portrait models</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800/50 hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-green-700 dark:text-green-400">
                <FaCheck className="text-green-500 dark:text-green-400" />
                <span>Completed Headshots</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-800 dark:text-green-300">{stats.finishedModels}</p>
              <p className="text-sm text-green-600 dark:text-green-500 mt-1">Ready-to-use professional portraits</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800/50 hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-purple-700 dark:text-purple-400">
                <FaChartLine className="text-purple-500 dark:text-purple-400" />
                <span>Monthly Headshot Usage</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-purple-800 dark:text-purple-300">{stats.usageThisMonth}</p>
              <div className="flex items-center text-sm text-purple-600 dark:text-purple-500 mt-1">
                <span>Professional Portraits</span>
                <Badge variant="outline" className="ml-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-400">
                  <FaArrowUp className="mr-1 h-3 w-3" />
                  {stats.usageChange}%
                </Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800/50 hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <FaCoins className="text-amber-500 dark:text-amber-400" />
                <span>Available Headshot Credits</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-amber-800 dark:text-amber-300">{credits.credits}</p>
              <div className="flex justify-between items-center mt-1">
                <p className="text-sm text-amber-600 dark:text-amber-500">Remaining portrait credits</p>
                <Link href="/get-credits" className="text-xs text-primary hover:underline">
                  Get more headshot credits
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick actions area */}
      <div className="mt-4">
        <h2 className="text-2xl font-bold mb-4">Professional Headshot Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="hover:shadow-md transition-shadow duration-300 hover:border-primary/50 cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <FaImages className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Browse Professional Styles</h3>
                <p className="text-sm text-muted-foreground">Explore business portrait styles and templates</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow duration-300 hover:border-primary/50 cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <FaUser className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Headshot Profile</h3>
                <p className="text-sm text-muted-foreground">Manage your professional portrait settings</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow duration-300 hover:border-primary/50 cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <FaCoins className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Add Headshot Credits</h3>
                <p className="text-sm text-muted-foreground">Purchase more professional portrait credits</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* SEO Optimized Content Section */}
      <div className="mt-8 mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 p-6 rounded-xl border border-blue-100 dark:border-blue-800/30">
        <h2 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">Professional Headshot AI Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-2">
              <FaLinkedin className="text-blue-600" /> LinkedIn Profile Excellence
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Our AI-powered professional headshot generator creates stunning corporate portraits perfect for your LinkedIn profile. Stand out with high-quality business headshots that make a lasting professional impression.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-2">
              <FaBriefcase className="text-blue-600" /> Corporate Identity Solutions
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Elevate your professional image with our business portrait generator. Create consistent, professional headshots for your entire team, perfect for corporate websites, business cards, and company directories.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}