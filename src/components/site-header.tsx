
"use client";

import { Leaf, Menu, User, Target, ShoppingCart, MessageSquare, LayoutGrid } from "lucide-react";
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


export default function SiteHeader() {
  const { t } = useLanguage();
  const tags = useHeaderTags();
  const { user } = useAuth();

  const navItems = [
    { href: "/dashboard", label: t("nav.dashboard") },
    { href: "/challenges", label: t("nav.challenges") },
    { href: "/marketplace", label: t("nav.marketplace") },
    { href: "/forums", label: t("nav.forum") },
    { href: "/#learning", label: t("nav.learning") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container flex h-16 items-center px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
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
