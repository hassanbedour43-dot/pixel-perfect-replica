import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { LINKS, UI, type Lang } from "@/content/site";

export function Header({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const other: Lang = lang === "ar" ? "en" : "ar";
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="site-container flex h-16 items-center gap-4 md:h-20 md:gap-8">
        <Link
          to="/$lang"
          params={{ lang }}
          className="font-display text-lg font-semibold tracking-tight md:text-xl"
        >
          {t.name}
        </Link>
        <nav className="ms-auto flex items-center gap-4 text-sm md:gap-7 md:text-base">
          <Link
            to="/$lang"
            params={{ lang }}
            hash="work"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.navWork}
          </Link>
          <Link
            to="/$lang/about"
            params={{ lang }}
            className="text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
          >
            {t.navAbout}
          </Link>
          <Link
            to="."
            params={(prev: Record<string, string>) => ({ ...prev, lang: other })}
            hrefLang={other}
            lang={other}
            className="rounded-full border border-border px-3 py-1.5 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {t.langSwitch}
          </Link>
        </nav>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 md:px-5"
        >
          <MessageCircle aria-hidden className="size-4" />
          <span className="hidden lg:inline">{t.whatsapp}</span>
        </a>
      </div>
    </header>
  );
}
