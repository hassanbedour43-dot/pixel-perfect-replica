import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { Arrow } from "@/components/site/Arrow";
import { ContactSection } from "@/components/site/ContactLinks";
import { Gallery } from "@/components/site/Gallery";
import { pageMeta } from "@/content/meta";
import { UI, getProject, isLang, nextProject, type Lang } from "@/content/site";

export const Route = createFileRoute("/$lang/$project")({
  beforeLoad: ({ params }) => {
    if (!getProject(params.project)) throw notFound();
  },
  head: ({ params }) => {
    const lang: Lang = isLang(params.lang) ? params.lang : "ar";
    const p = getProject(params.project);
    if (!p) {
      return { meta: [{ title: UI[lang].notFound }, { name: "robots", content: "noindex" }] };
    }
    const title = `${p.title[lang]} | ${UI[lang].name}`;
    return { meta: pageMeta(lang, title, p.question[lang]) };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const params = Route.useParams();
  const lang: Lang = isLang(params.lang) ? params.lang : "ar";
  const p = getProject(params.project);
  if (!p) return null;
  const t = UI[lang];
  const next = nextProject(p.slug);

  return (
    <>
      <section className="site-container pb-14 pt-16 md:pb-20 md:pt-28">
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{p.type[lang]}</p>
        <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.2] text-balance break-words sm:text-5xl md:text-7xl md:leading-[1.15] lg:text-8xl">
          <bdi>{p.title[lang]}</bdi>
        </h1>
        <div className="mt-12 grid gap-8 md:grid-cols-12 md:gap-12">
          <p className="text-xl leading-relaxed md:col-span-7 md:text-2xl">{p.question[lang]}</p>
          <div className="flex flex-col gap-5 text-sm leading-relaxed text-muted-foreground md:col-span-5 md:text-base">
            <p className="border-s-2 border-primary ps-4">{t.execution}</p>
            {p.disclaimer && <p className="border-s-2 border-border ps-4">{t.disclaimer}</p>}
          </div>
        </div>
      </section>

      <section className="site-container pb-24 md:pb-36">
        <Gallery project={p} lang={lang} />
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
