import { Link, createFileRoute } from "@tanstack/react-router";

import { Arrow } from "@/components/site/Arrow";
import { ContactSection } from "@/components/site/ContactLinks";
import { pageMeta } from "@/content/meta";
import { PROJECTS, REEL, UI, isLang, type Lang } from "@/content/site";

export const Route = createFileRoute("/$lang/stops-the-scroll")({
  head: ({ params }) => {
    const lang: Lang = isLang(params.lang) ? params.lang : "ar";
    return { meta: pageMeta(lang, `${REEL.title[lang]} | ${UI[lang].name}`, REEL.description[lang]) };
  },
  component: ReelPage,
});

function ReelPage() {
  const params = Route.useParams();
  const lang: Lang = isLang(params.lang) ? params.lang : "ar";
  const t = UI[lang];
  const next = PROJECTS[0]!;

  return (
    <>
      <section className="site-container pb-14 pt-16 md:pb-20 md:pt-28">
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          <bdi>{REEL.meta.join(" · ")}</bdi>
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.2] text-balance break-words sm:text-5xl md:text-7xl md:leading-[1.15] lg:text-8xl">
          <bdi>{REEL.title[lang]}</bdi>
        </h1>
        <div className="mt-12 grid gap-8 md:grid-cols-12 md:gap-12">
          <p className="text-xl leading-relaxed md:col-span-8 md:text-2xl">{REEL.description[lang]}</p>
        </div>
      </section>

      <section className="site-container pb-24 md:pb-36">
        <div className="relative aspect-video w-full overflow-hidden bg-card">
          <video
            src={REEL.video}
            poster={REEL.poster}
            controls
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            className="absolute inset-0 size-full"
          />
        </div>
      </section>

      <section className="border-t border-border">
        <Link
          to="/$lang/$project"
          params={{ lang, project: next.slug }}
          className="site-container group flex items-center justify-between gap-6 py-16 md:py-24"
        >
          <span>
            <span className="block text-sm text-muted-foreground md:text-base">{t.nextProject}</span>
            <span className="font-display mt-3 block text-3xl font-semibold transition-colors group-hover:text-primary md:text-6xl">
              {next.title[lang]}
            </span>
          </span>
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:size-20">
            <Arrow className="md:size-7" />
          </span>
        </Link>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}
