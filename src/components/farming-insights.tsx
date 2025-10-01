
"use client";

import { useState } from "react";
import Link from "next/link";
import { Lightbulb, ThumbsUp, ThumbsDown } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/hooks/use-auth";
import { smartTips as allTips } from "@/lib/data";
import * as Icons from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TipIcon = ({ name }: { name: string }) => {
  const LucideIcon = (Icons as any)[name] || Lightbulb;
  return <LucideIcon className="h-8 w-8 text-primary" />;
};


export function FarmingInsights() {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  
  // For prototype, we'll just show the first 3 tips.
  // In a real app, this would be a personalized selection.
  const tips = allTips.slice(0, 3);

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          {t("sections.insights")}
        </CardTitle>
        <CardDescription>{t("sections.insightsDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {tips.map((tip) => (
            <Card key={tip.id} className="flex flex-col sm:flex-row items-start gap-4 p-4">
              <div className="flex-shrink-0">
                <TipIcon name={tip.icon} />
              </div>
              <div className="flex-grow">
                <p className="font-semibold">{tip.title[language]}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {tip.description[language]}
                </p>
                <div className="mt-3 flex items-center gap-4">
                   <Link href={tip.link} passHref>
                        <Button variant="link" className="p-0 h-auto">Learn More</Button>
                   </Link>
                   <div className="flex items-center gap-2">
                       <Button variant="ghost" size="icon" className="h-8 w-8">
                           <ThumbsUp className="h-4 w-4"/>
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8">
                           <ThumbsDown className="h-4 w-4"/>
                       </Button>
                   </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
