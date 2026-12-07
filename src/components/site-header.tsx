"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DATA } from "@/data/resume";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isWriting = pathname === "/blog" || pathname.startsWith("/blog/");

  return (
    <header className="site-header flex items-center justify-between gap-4 py-5 sm:py-6">
      <Link
        href="/"
        prefetch={isHome ? false : undefined}
        aria-current={isHome ? "page" : undefined}
        className="site-wordmark font-medium tracking-tight transition-colors hover:text-accent"
      >
        {DATA.name}
      </Link>

      <nav aria-label="Main" className="flex items-center gap-2.5 text-sm sm:gap-6">
        <Link href="/#experience" prefetch={false} className="text-muted-foreground transition-colors hover:text-foreground">
          Experience
        </Link>
        <Link href="/#work" prefetch={false} className="text-muted-foreground transition-colors hover:text-foreground">
          Work
        </Link>
        <Link
          href="/blog"
          aria-current={pathname === "/blog" ? "page" : undefined}
          className={cn(
            "transition-colors hover:text-foreground",
            isWriting ? "text-foreground" : "text-muted-foreground"
          )}
        >
          Writing
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
