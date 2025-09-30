
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  BookText,
  Store,
  Leaf,
  Phone,
  ShoppingCart,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { challenges, events } from "@/lib/data";
import { FarmingTipsGenerator } from "@/components/farming-tips-generator";
import SiteHeader from "@/components/site-header";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const { language, t } = useLanguage();

  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-background");

  return (
    <div className="flex min-h-screen w-full flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
           {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent" />
          <div className="container relative z-10 px-4 text-center md:px-6">
            <div className="mx-auto max-w-3xl space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
                {t("appName")}
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                {t("tagline")}
              </p>
            </div>
          </div>
        </section>

        <section id="learning" className="bg-background/80 py-12 md:py-16">
          <div className="container px-4 md:px-6">
             <FarmingTipsGenerator />
          </div>
        </section>

        <section id="challenges-preview" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="mb-8 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                {t("sections.challenges")}
              </h2>
              <p className="text-muted-foreground mt-2">A preview of our current farming challenges. Join to earn rewards!</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {challenges.map((challenge) => {
                const image = PlaceHolderImages.find(img => img.id === challenge.image);
                return (
                  <Card key={challenge.id} className="overflow-hidden">
                    {image && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{challenge.title[language]}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        {challenge.description[language]}
                      </p>
                       <Link href="/challenges" passHref>
                          <Button className="mt-4">View All Challenges</Button>
                        </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="events" className="bg-background/80 py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="mb-8 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                {t("sections.events")}
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {events.map((event) => {
                 const image = PlaceHolderImages.find(img => img.id === event.image);
                 return (
                  <Card key={event.id} className="flex flex-col overflow-hidden">
                     {image && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{event.title[language]}</CardTitle>
                       <CardDescription className="flex items-center gap-4 pt-2">
                          <span>{event.date[language]}</span>
                          <Separator orientation="vertical" className="h-4"/>
                          <span>{event.location[language]}</span>
                       </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <Button>{t('footer.quickLinks')}</Button>
                    </CardContent>
                  </Card>
                 )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card text-card-foreground">
        <div className="container flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-bold">
              {t("appName")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-5 w-5" />
            <p className="text-sm text-muted-foreground">
              {t("footer.contact")}: +91 123 456 7890
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/profile"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("nav.profile")}
            </Link>
            <Link
              href="/challenges"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("nav.challenges")}
            </Link>
             <Link
              href="/marketplace"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("nav.marketplace")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
