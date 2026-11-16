import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/site/ContactLinks";
import { pageMeta } from "@/content/meta";
import { UI, isLang, type Lang } from "@/content/site";

export const Route = createFileRoute("/$lang/about")({
  head: ({ params }) => {
    const lang: Lang = isLang(params.lang) ? params.lang : "ar";
    return { meta: pageMeta(lang, UI[lang].aboutTitle, UI[lang].aboutDescription) };
  },
  component: About,
});

function About() {
  const { lang: raw } = Route.useParams();
  const lang: Lang = isLang(raw) ? raw : "ar";
  const t = UI[lang];
  return (
    <>
      <section className="site-container grid gap-10 pb-24 pt-20 md:grid-cols-12 md:pb-32 md:pt-32">
        <h1 className="font-display text-5xl font-semibold md:col-span-4 md:text-7xl">
          {t.navAbout}
        </h1>
        <p className="max-w-3xl text-xl leading-[1.9] md:col-span-8 md:text-2xl md:leading-[1.8]">
          {t.about}
        </p>
      </section>
      <ContactSection lang={lang} />
    </>
  );
}
