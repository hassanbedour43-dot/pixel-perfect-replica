import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const router = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(router().matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  const pages: Array<[string, string]> = [];
  for (const lang of ["ar", "en"]) {
    pages.push([`/${lang}`, "/$lang/"]);
    pages.push([`/${lang}/about`, "/$lang/about"]);
    pages.push([`/${lang}/stops-the-scroll`, "/$lang/stops-the-scroll"]);
    for (const slug of ["cairo-urban-attack", "roots-of-egypt", "some-absence"]) {
      pages.push([`/${lang}/${slug}`, "/$lang/$project"]);
    }
  }

  it("has exactly the 12 agreed addresses", () => {
    expect(pages).toHaveLength(12);
  });

  it.each(pages)("%s opens its page", (path, routeId) => {
    expect(router().matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});
