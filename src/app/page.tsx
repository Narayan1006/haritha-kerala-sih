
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

const CrilorLogo = () => (
    <svg width="120" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M43.9573 22.3162C40.7973 22.3162 38.2173 24.8962 38.2173 28.0562C38.2173 31.2162 40.7973 33.7962 43.9573 33.7962C47.1173 33.7962 49.6973 31.2162 49.6973 28.0562C49.6973 24.8962 47.1173 22.3162 43.9573 22.3162ZM43.9573 31.5562C42.0573 31.5562 40.5173 30.0162 40.5173 28.0562C40.5173 26.0962 42.0573 24.5562 43.9573 24.5562C45.8573 24.5562 47.3973 26.0962 47.3973 28.0562C47.3973 30.0162 45.8573 31.5562 43.9573 31.5562Z" fill="#006838"/>
        <path d="M57.6806 13.9999H53.1606V33.7599H57.6806V13.9999Z" fill="#006838"/>
        <path d="M60.2241 18.0163C60.2241 15.8363 61.9841 14.0763 64.1641 14.0763C66.3441 14.0763 68.1041 15.8363 68.1041 18.0163C68.1041 20.1963 66.3441 21.9563 64.1641 21.9563C61.9841 21.9563 60.2241 20.1963 60.2241 18.0163Z" fill="#006838"/>
        <path d="M60.2206 22.3199H68.1006V33.7599H60.2206V22.3199Z" fill="#006838"/>
        <path d="M72.9206 22.3199H75.9206V33.7599H72.9206V22.3199Z" fill="#006838"/>
        <path d="M77.4206 22.3199H80.4206V33.7599H77.4206V22.3199Z" fill="#006838"/>
        <path d="M85.043 28.0362C85.043 24.8762 87.623 22.2962 90.783 22.2962C93.943 22.2962 96.523 24.8762 96.523 28.0362C96.523 31.1962 93.943 33.7762 90.783 33.7762C87.623 33.7762 85.043 31.1962 85.043 28.0362ZM90.783 31.5362C92.713 31.5362 94.253 29.9962 94.253 28.0362C94.253 26.0762 92.713 24.5362 90.783 24.5362C88.853 24.5362 87.313 26.0762 87.313 28.0362C87.313 29.9962 88.853 31.5362 90.783 31.5362Z" fill="#006838"/>
        <path d="M99.3006 22.3199H107.181V33.7599H99.3006V22.3199Z" fill="#006838"/>
        <path d="M22.1894 12.076C21.7594 12.076 21.3294 12.216 20.9494 12.496C20.3994 12.896 19.9994 13.516 19.8294 14.236C17.9994 15.036 16.3194 16.146 14.8994 17.506C14.0094 18.346 13.2594 19.306 12.6794 20.356C13.0694 22.546 13.9194 24.626 15.1694 26.436C18.2394 30.856 23.3694 33.566 28.9394 33.726C29.0394 32.106 28.8494 30.506 28.3794 28.976C27.9194 27.486 27.2094 26.096 26.2694 24.846C25.7994 24.226 25.2694 23.656 24.6694 23.156C26.1094 21.326 27.9494 19.826 30.0194 18.796C30.7694 18.426 31.5694 18.156 32.3994 18.006C32.0694 16.536 31.3394 15.176 30.2994 14.076C29.2894 12.966 27.9494 12.216 26.4494 12.076C25.0294 12.076 23.6394 12.076 22.1894 12.076Z" fill="#8BC53F"/>
        <path d="M36.223 22.2199C35.923 23.6399 35.793 25.1099 35.833 26.5899C36.033 27.9299 36.433 29.2399 37.003 30.4599C38.603 33.3199 41.203 35.5399 44.383 36.7399C43.513 35.6399 42.873 34.3999 42.503 33.0799C41.873 30.6499 42.123 28.1199 43.253 25.8299C44.373 23.5399 46.303 21.6099 48.743 20.3599C45.203 19.8399 41.903 20.4499 39.113 22.1199C38.113 22.7599 37.153 23.4799 36.223 24.2199L36.223 22.2199Z" fill="#39B54A"/>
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
            <CrilorLogo />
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
