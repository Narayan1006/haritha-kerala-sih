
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


const KeralaGovIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-8 w-8 text-primary">
      <path
        fill="currentColor"
        d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zm158.6 356.6l-26.2-26.2c0 0-25.5 22.5-49.8 22.5s-46.7-22.5-46.7-48.3 22.4-48.3 46.7-48.3c24.3 0 49.8 22.5 49.8 22.5l26.2-26.2c0 0-32.8-31.5-76-31.5-43.2 0-78.2 35.8-78.2 79.8s35 79.8 78.2 79.8c43.2 0 76-31.4 76-31.4zm-153.8-217.2c2.6-39.7-26.2-73.4-64.2-73.4-38 0-66.8 33.7-64.2 73.4L98.6 304c-2.6 39.7 26.2 73.4 64.2 73.4 38 0 66.8-33.7 64.2-73.4l-26.2-164.6z"
      />
      <path
        fill="currentColor"
        d="M162.8 174.9c-1.3 19.8 13.1 36.7 32.1 36.7 19 0 33.4-16.9 32.1-36.7l13.1-82.3c-13.9-8.4-30.3-13.4-48-13.4s-34.1 5-48 13.4l18.7 82.3z"
      />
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
          <KeralaGovIcon />
          <span className="hidden font-bold sm:inline-block font-headline">
            {t("appName")}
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
