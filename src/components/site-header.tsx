"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { DATA } from "@/data/resume";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/portfolio";
  // Native anchors scroll again even when the URL already has the target hash.
  const SectionLink = isHome ? "a" : Link;
  const home = isHome ? "" : "/";

  return (
    <header className="site-header">
      <Link
        href="/"
        onNavigate={(event) => {
          if (!isHome) return;
          event.preventDefault();
          if (window.location.hash) {
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
          }
          window.scrollTo({ top: 0 });
        }}
        aria-current={isHome ? "page" : undefined}
        aria-label={`${DATA.initials}. ${DATA.name} home`}
        className="site-wordmark"
      >
        {DATA.initials}<span>.</span>
      </Link>
      <nav aria-label="Main">
        <SectionLink href={`${home}#featured`}>Case studies</SectionLink>
        <SectionLink href={`${home}#experience`}>Experience</SectionLink>
        <SectionLink href={`${home}#work`}>Projects</SectionLink>
        <Link href="/blog" aria-current={pathname === "/blog" ? "page" : undefined}>Writing</Link>
      </nav>
      <div className="header-actions">
        <SectionLink href={`${home}#contact`}>
          Get in touch <ArrowDown size={16} aria-hidden />
        </SectionLink>
        <ThemeToggle />
      </div>
    </header>
  );
}
