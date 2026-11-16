import { createFileRoute, redirect } from "@tanstack/react-router";

import { UI } from "@/content/site";

// "/" has no content of its own: Arabic is the primary language.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$lang", params: { lang: "ar" } });
  },
  head: () => ({
    meta: [
      { title: UI.ar.homeTitle },
      { name: "description", content: UI.ar.homeDescription },
      { property: "og:title", content: UI.ar.homeTitle },
      { property: "og:description", content: UI.ar.homeDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
