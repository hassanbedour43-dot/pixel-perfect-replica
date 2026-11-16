import { Outlet, createFileRoute, notFound } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { isLang } from "@/content/site";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  component: LangLayout,
});

function LangLayout() {
  const { lang } = Route.useParams();
  if (!isLang(lang)) return null;
  return (
    <div>
      <Header lang={lang} />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
