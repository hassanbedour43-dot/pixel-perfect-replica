import { LINKS, UI, type Lang } from "@/content/site";
import { cn } from "@/lib/utils";

export function ContactLinks({ lang, className }: { lang: Lang; className?: string }) {
  const t = UI[lang];
  const items = [
    { href: LINKS.whatsapp, label: t.whatsapp, primary: true },
    { href: LINKS.email, label: t.email, primary: true, self: true },
    { href: LINKS.cv, label: t.downloadCv, download: true },
    { href: LINKS.behance, label: t.behance, primary: true },
    { href: LINKS.instagram, label: t.instagram },
    { href: LINKS.linkedin, label: t.linkedin },
  ];
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {items.map((it) => (
        <li key={it.href}>
          <a
            href={it.href}
            {...("self" in it || "download" in it
              ? "download" in it
                ? { download: "Hassan-Bdour-CV.pdf" }
                : {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className={cn(
              "inline-flex min-h-12 items-center rounded-full border px-6 text-base font-medium transition-colors",
              it.primary
                ? "border-primary bg-primary text-primary-foreground hover:bg-primary/85"
                : "border-border text-foreground hover:border-primary hover:text-primary",
            )}
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ContactSection({ lang }: { lang: Lang }) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="site-container">
        <h2 className="font-display text-3xl font-semibold md:text-5xl">{UI[lang].contactHeading}</h2>
        <ContactLinks lang={lang} className="mt-10" />
      </div>
    </section>
  );
}
