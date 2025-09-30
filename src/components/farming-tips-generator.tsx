"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lightbulb, Loader2 } from "lucide-react";

import { generateFarmingTips } from "@/ai/flows/generate-farming-tips";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";

export function FarmingTipsGenerator() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [tips, setTips] = useState<string[]>([]);

  const FormSchema = z.object({
    location: z
      .string()
      .min(2, { message: "Location must be at least 2 characters." }),
    season: z
      .string()
      .min(3, { message: "Season must be at least 3 characters." }),
    specificNeeds: z
      .string()
      .min(10, { message: "Please describe your needs in more detail." }),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      location: "",
      season: "",
      specificNeeds: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setTips([]);
    try {
      const result = await generateFarmingTips(data);
      if (result && result.tips) {
        setTips(result.tips);
      } else {
        throw new Error("Failed to get tips from AI.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description:
          "Could not generate farming tips. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          {t("sections.insights")}
        </CardTitle>
        <CardDescription>{t("sections.insightsDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8 md:grid-cols-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.location")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("form.locationPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="season"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.season")}</FormLabel>
                    <FormControl>
                      <Input placeholder={t("form.seasonPlaceholder")} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="specificNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.needs")}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t("form.needsPlaceholder")}
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loading ? t("form.loading") : t("form.button")}
              </Button>
            </form>
          </Form>

          <div className="rounded-lg border bg-background p-6">
            <h3 className="mb-4 text-lg font-semibold">Generated Tips</h3>
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : tips.length > 0 ? (
              <ul className="space-y-3">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <Lightbulb className="h-12 w-12 text-muted" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Your personalized farming tips will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
