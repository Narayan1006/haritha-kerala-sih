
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
          <HarithaKeralaLogo />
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
