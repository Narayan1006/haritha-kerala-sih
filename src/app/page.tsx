"use client";

import Image from "next/image";
import Link from "next/link";
import {
  UserCircle,
  ShieldAlert,
  BookText,
  Store,
  Leaf,
  Phone,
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

        <section id="navigation" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:gap-8">
              {[
                {
                  href: "#profile",
                  label: t("nav.profile"),
                  icon: UserCircle,
                },
                {
                  href: "#challenges",
                  label: t("nav.challenges"),
                  icon: ShieldAlert,
                },
                {
                  href: "#learning",
                  label: t("nav.learning"),
                  icon: BookText,
                },
                {
                  href: "#marketplace",
                  label: t("nav.marketplace"),
                  icon: Store,
                },
              ].map((item) => (
                <Link href={item.href} key={item.href} legacyBehavior>
                  <a className="group flex flex-col items-center justify-center gap-4 rounded-lg border bg-card p-6 text-center shadow-sm transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <item.icon className="h-12 w-12 text-primary transition-colors group-hover:text-accent-foreground" />
                    <span className="font-headline text-lg font-semibold">
                      {item.label}
                    </span>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        <section id="learning" className="bg-background/80 py-12 md:py-16">
          <div className="container px-4 md:px-6">
             <FarmingTipsGenerator />
          </div>
        </section>

        <section id="challenges" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="mb-8 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                {t("sections.challenges")}
              </h2>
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
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("nav.profile")}
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("nav.challenges")}
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t("footer.quickLinks")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
