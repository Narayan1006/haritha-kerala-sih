"use client";

import { Leaf } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/use-language";
import { useHeaderTags } from "@/hooks/use-header-tags";
import { LanguageSwitcher } from "./language-switcher";

export default function SiteHeader() {
  const { t } = useLanguage();
  const tags = useHeaderTags();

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
                className="px-2 py-1 text-xs font-semibold rounded-full"
                style={{
                  backgroundColor: tag.color,
                  color: 'hsl(var(--primary-foreground))',
                }}
              >
                {tag.text}
              </span>
            ))}
          </div>
        <div className="flex flex-1 items-center justify-end">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
