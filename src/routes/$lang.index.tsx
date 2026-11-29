import { Link, createFileRoute } from "@tanstack/react-router";

import { Arrow } from "@/components/site/Arrow";
import { ContactSection } from "@/components/site/ContactLinks";
import { Picture, ratioOf } from "@/components/site/Picture";
import { pageMeta } from "@/content/meta";
import { PROJECTS, REEL, UI, altFor, isLang, type Lang } from "@/content/site";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const lang: Lang = isLang(params.lang) ? params.lang : "ar";
    return { meta: pageMeta(lang, UI[lang].homeTitle, UI[lang].homeDescription) };
  },
  component: Home,
});

function Home() {
  const { lang: raw } = Route.useParams();
  const lang: Lang = isLang(raw) ? raw : "ar";
  const t = UI[lang];

  return (
    <>
      <section className="site-container pb-20 pt-20 md:pb-32 md:pt-32">
        <h1 className="font-display max-w-5xl text-4xl font-semibold leading-[1.2] text-balance md:text-6xl lg:text-7xl">
          {t.introLead}
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-[1.7] text-foreground/85 md:text-2xl md:leading-[1.7]">
          {t.introSub}
        </p>
        <p className="mt-6 text-lg text-primary md:text-xl">{t.introAvailability}</p>
      </section>

      <section className="border-t border-border py-12 md:py-16">
        <div className="site-container">
          <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {t.reelHeading}
          </h2>
          <Link
            to="/$lang/stops-the-scroll"
            params={{ lang }}
            className="group mt-12 grid items-end gap-8 md:mt-16 md:grid-cols-12 md:gap-12"
          >
            <div className="md:col-span-8">
              <div className="aspect-video overflow-hidden bg-card">
                <img
                  src={REEL.poster}
                  alt=""
                  width={1920}
                  height={1080}
                  loading="lazy"
                  className="block size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </div>
            <div className="md:col-span-4">
              <h3 className="font-display text-3xl font-semibold leading-[1.2] text-balance break-words md:text-4xl lg:text-5xl">
                <bdi>{REEL.title[lang]}</bdi>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                <bdi>{REEL.meta.join(" · ")}</bdi>
              </p>
              <span className="mt-8 inline-flex size-12 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <Arrow />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-t border-border pt-12 md:pt-16">
        <div className="site-container">
          <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {t.workHeading}
          </h2>
          <ol className="mt-12 flex flex-col gap-24 md:mt-16 md:gap-40">
            {PROJECTS.map((p, i) => {
              const portrait = ratioOf(p.cover) < 1;
              return (
                <li key={p.slug}>
                  <Link
                    to="/$lang/$project"
                    params={{ lang, project: p.slug }}
                    className="group grid items-end gap-8 md:grid-cols-12 md:gap-12"
                  >
                    <div
                      className={
                        portrait ? "md:col-span-6 lg:col-span-5" : "md:col-span-8"
                      }
                    >
                      <div className="overflow-hidden bg-card">
                        <Picture
                          name={p.cover}
                          alt={altFor(p.cover, lang)}
                          priority={i === 0}
                          sizes={
                            portrait
                              ? "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                              : "(min-width: 768px) 66vw, 100vw"
                          }
                          className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    </div>
                    <div
                      className={
                        portrait ? "md:col-span-6 lg:col-span-7" : "md:col-span-4"
                      }
                    >
                      <h3 className="font-display text-3xl font-semibold leading-[1.2] text-balance break-words md:text-4xl lg:text-5xl">
                        <bdi>{p.title[lang]}</bdi>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {p.type[lang]}
                      </p>
                      <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
                        {p.question[lang]}
                      </p>
                      <span className="mt-8 inline-flex size-12 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <Arrow />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="about" className="mt-24 scroll-mt-24 border-t border-border pt-12 md:mt-40 md:pt-16">
        <div className="site-container grid gap-6 md:grid-cols-12 md:gap-12">
          <h2 className="font-display text-3xl font-semibold md:col-span-4 md:text-5xl">{t.navAbout}</h2>
          <p className="max-w-3xl text-lg leading-[1.8] md:col-span-8 md:text-xl">{t.aboutShort}</p>
        </div>
      </section>

      <div className="mt-24 md:mt-32">
        <ContactSection lang={lang} />
      </div>
    </>
  );
}
