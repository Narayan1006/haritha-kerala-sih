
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
import { FarmingInsights } from "@/components/farming-insights";
import SiteHeader from "@/components/site-header";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";

const HarithaKeralaLogo = () => (
    <svg width="120" height="40" viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M52.8,42.5c-2.3-0.9-4.3-2.4-5.9-4.5c-1.6-2-2.4-4.5-2.4-7.4c0-3.8,1-6.9,3-9.1c2-2.3,4.8-3.4,8.2-3.4 c2.3,0,4.4,0.5,6.3,1.4l-1.3,4.9c-1.6-0.6-3.2-0.9-4.9-0.9c-2.3,0-4,0.9-5.1,2.6c-1.1,1.7-1.7,3.9-1.7,6.4c0,2.6,0.5,4.7,1.6,6.1 c1.1,1.5,2.7,2.2,4.8,2.2c1.7,0,3.3-0.4,4.7-1.1l1.3,4.9C60.1,42.1,56.5,43.5,52.8,42.5z" fill="#006838"/>
        <path d="M67.3,18.8h6.4v5.2h0.1c1-1.9,2.5-3.4,4.5-4.4c2-1,4.1-1.5,6.3-1.5c1.9,0,3.6,0.3,5.1,0.8l-1.4,6 c-1.2-0.4-2.5-0.6-3.8-0.6c-2.5,0-4.6,1-6.2,2.9c-1.6,2-2.5,4.6-2.5,7.9v14.6h-7.1V18.8z" fill="#006838"/>
        <path d="M96.7,18.8h7.1v24h-7.1V18.8z M100.2,8.4c-1.5,0-2.8,0.5-3.8,1.5c-1,1-1.5,2.3-1.5,3.8c0,1.5,0.5,2.8,1.5,3.8 c1,1,2.3,1.5,3.8,1.5s2.8-0.5,3.8-1.5c1-1,1.5-2.3,1.5-3.8c0-1.5-0.5-2.8-1.5-3.8C103,8.9,101.7,8.4,100.2,8.4z" fill="#006838"/>
        <path d="M107.5,18.8h7.1v24h-7.1V18.8z" fill="#006838"/>
        <path d="M116.7,27.1c0-3.4,0.9-6.2,2.8-8.1c1.9-2,4.4-2.9,7.5-2.9c3.1,0,5.6,1,7.5,2.9c1.9,1.9,2.8,4.6,2.8,8.1 c0,3.4-0.9,6.1-2.8,8.1c-1.9,1.9-4.4,2.9-7.5,2.9c-3.1,0-5.6-1-7.5-2.9C117.6,33.2,116.7,30.5,116.7,27.1z M123.3,27.1 c0,2.1,0.6,3.8,1.7,5c1.1,1.2,2.6,1.8,4.4,1.8c1.8,0,3.3-0.6,4.4-1.8c1.1-1.2,1.7-2.9,1.7-5c0-2.1-0.6-3.8-1.7-5 c-1.1-1.2-2.6-1.8-4.4-1.8c-1.8,0-3.3,0.6-4.4,1.8C123.9,23.3,123.3,25,123.3,27.1z" fill="#006838"/>
        <path d="M140.2,18.8h6.4v5.2h0.1c1-1.9,2.5-3.4,4.5-4.4c2-1,4.1-1.5,6.3-1.5c1.9,0,3.6,0.3,5.1,0.8l-1.4,6 c-1.2-0.4-2.5-0.6-3.8-0.6c-2.5,0-4.6,1-6.2,2.9c-1.6,2-2.5,4.6-2.5,7.9v14.6h-7.1V18.8z" fill="#006838"/>
        <path d="M29.8,2.2C23.6,5.3,17,8.8,13.4,15.7c-3.5,6.9-5,14.6-2.5,22.2c2.5,7.6,8.6,13,16.4,14.8 c-4-5.3-5.2-11.9-3.3-18.4C26,27.7,32.3,22.5,39,19c-3-4.3-6.1-8.3-9.2-12.2V2.2z" fill="#8BC53F"/>
        <path d="M39.1,19c-1,3.4-1.4,6.9-1,10.4c0.4,3.5,1.5,6.8,3.4,9.9c2.3,3.8,5.7,6.8,9.8,8.5c-1.8-1.9-3.2-4-4.2-6.4 c-2-4.6-2-9.6,0.1-14.3c2.1-4.7,6.1-8.5,11.1-10.9c-6.8-1-13.2,1.2-18.1,5.3C40,13.2,39.5,16,39.1,19z" fill="#39B54A"/>
    </svg>
);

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
             <FarmingInsights />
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
            <HarithaKeralaLogo />
            <span className="font-headline text-lg font-bold">
              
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
