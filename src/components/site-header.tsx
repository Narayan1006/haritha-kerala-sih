
"use client";

import { Menu, User, Megaphone } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/use-language";
import { useHeaderTags } from "@/hooks/use-header-tags";
import { LanguageSwitcher } from "./language-switcher";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";


const CrilorLogo = () => (
    <svg width="120" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M43.9573 22.3162C40.7973 22.3162 38.2173 24.8962 38.2173 28.0562C38.2173 31.2162 40.7973 33.7962 43.9573 33.7962C47.1173 33.7962 49.6973 31.2162 49.6973 28.0562C49.6973 24.8962 47.1173 22.3162 43.9573 22.3162ZM43.9573 31.5562C42.0573 31.5562 40.5173 30.0162 40.5173 28.0562C40.5173 26.0962 42.0573 24.5562 43.9573 24.5562C45.8573 24.5562 47.3973 26.0962 47.3973 28.0562C47.3973 30.0162 45.8573 31.5562 43.9573 31.5562Z" fill="#006838"/>
        <path d="M57.6806 13.9999H53.1606V33.7599H57.6806V13.9999Z" fill="#006838"/>
        <path d="M60.2241 18.0163C60.2241 15.8363 61.9841 14.0763 64.1641 14.0763C66.3441 14.0763 68.1041 15.8363 68.1041 18.0163C68.1041 20.1963 66.3441 21.9563 64.1641 21.9563C61.9841 21.9563 60.2241 20.1963 60.2241 18.0163Z" fill="#006838"/>
        <path d="M60.2206 22.3199H68.1006V33.7599H60.2206V22.3199Z" fill="#006838"/>
        <path d="M72.9206 22.3199H75.9206V33.7599H72.9206V22.3199Z" fill="#006838"/>
        <path d="M77.4206 22.3199H80.4206V33.7599H77.4206V22.3199Z" fill="#006838"/>
        <path d="M85.043 28.0362C85.043 24.8762 87.623 22.2962 90.783 22.2962C93.943 22.2962 96.523 24.8762 96.523 28.0362C96.523 31.1962 93.943 33.7762 90.783 33.7762C87.623 33.7762 85.043 31.1962 85.043 28.0362ZM90.783 31.5362C92.713 31.5362 94.253 29.9962 94.253 28.0362C94.253 26.0762 92.713 24.5362 90.783 24.5362C88.853 24.5362 87.313 26.0762 87.313 28.0362C87.313 29.9962 88.853 31.5362 90TRUNCATED
-I am not in Kansas anymore.
-I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-
-I am not in Kansas anymore.
-I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-I am not in Kansas anymore.
-I'm not in Kansas anymore.
-I am not in Kansas anymore.
-I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-
-I am not in Kansas anymore.
-I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I am not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore.
-.I am not in Kansas anymore.
-.I'm not in Kansas anymore._83 31.5362Z" fill="#006838"/>
        <path d="M99.3006 22.3199H107.181V33.7599H99.3006V22.3199Z" fill="#006838"/>
        <path d="M22.1894 12.076C21.7594 12.076 21.3294 12.216 20.9494 12.496C20.3994 12.896 19.9994 13.516 19.8294 14.236C17.9994 15.036 16.3194 16.146 14.8994 17.506C14.0094 18.346 13.2594 19.306 12.6794 20.356C13.0694 22.546 13.9194 24.626 15.1694 26.436C18.2394 30.856 23.3694 33.566 28.9394 33.726C29.0394 32.106 28.8494 30.506 28.3794 28.976C27.9194 27.486 27.2094 26.096 26.2694 24.846C25.7994 24.226 25.2694 23.656 24.6694 23.156C26.1094 21.326 27.9494 19.826 30.0194 18.796C30.7694 18.426 31.5694 18.156 32.3994 18.006C32.0694 16.536 31.3394 15.176 30.2994 14.076C29.2894 12.966 27.9494 12.216 26.4494 12.076C25.0294 12.076 23.6394 12.076 22.1894 12.076Z" fill="#8BC53F"/>
        <path d="M36.223 22.2199C35.923 23.6399 35.793 25.1099 35.833 26.5899C36.033 27.9299 36.433 29.2399 37.003 30.4599C38.603 33.3199 41.203 35.5399 44.383 36.7399C43.513 35.6399 42.873 34.3999 42.503 33.0799C41.873 30.6499 42.123 28.1199 43.253 25.8299C44.373 23.5399 46.303 21.6099 48.743 20.3599C45.203 19.8399 41.903 20.4499 39.113 22.1199C38.113 22.7599 37.153 23.4799 36.223 24.2199L36.223 22.2199Z" fill="#39B54A"/>
    </svg>
);


export default function SiteHeader() {
  const { t } = useLanguage();
  const tags = useHeaderTags();
  const { user } = useAuth();

  const navItems = [
    { href: "/dashboard", label: t("nav.dashboard") },
    { href: "/alerts", label: t("nav.alerts") },
    { href: "/challenges", label: t("nav.challenges") },
    { href: "/marketplace", label: t("nav.marketplace") },
    { href: "/forums", label: t("nav.forum") },
    { href: "/#learning", label: t("nav.learning") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container flex h-16 items-center px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <CrilorLogo />
          <span className="hidden font-bold sm:inline-block font-headline">
            
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag.id}
              className="hidden rounded-full px-2 py-1 text-xs font-semibold md:inline-block"
              style={{
                backgroundColor: tag.color,
                color: "hsl(var(--primary-foreground))",
              }}
            >
              {tag.text}
            </span>
          ))}
        </div>
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <nav className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          <LanguageSwitcher />

          {user ? (
            <Link href="/profile" passHref>
               <Button variant="ghost" size="icon" aria-label="Profile">
                  <User />
               </Button>
            </Link>
          ) : (
             <Link href="/register" passHref>
               <Button>Register</Button>
            </Link>
          )}

          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {navItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
