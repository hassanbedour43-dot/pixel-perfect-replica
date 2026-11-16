import { describe, expect, it } from "vitest";

import { LINKS, PROJECTS, UI, nextProject } from "@/content/site";

describe("Hassan's content rules", () => {
  it("lists projects in the agreed order", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      "cairo-urban-attack",
      "roots-of-egypt",
      "some-absence",
    ]);
  });

  it("links only to his four real accounts", () => {
    expect(LINKS).toEqual({
      whatsapp: "https://wa.me/201097443634",
      behance: "https://www.behance.net/Hassanbdour",
      instagram: "https://www.instagram.com/byhassan.__/",
      linkedin: "https://www.linkedin.com/in/hassan-bdour-9097a2344/",
    });
  });

  it("shows the Under Armour disclaimer on Cairo Urban Attack only", () => {
    expect(PROJECTS.filter((p) => p.disclaimer).map((p) => p.slug)).toEqual(["cairo-urban-attack"]);
  });

  it("puts the motion video right after the two key visuals", () => {
    const ua = PROJECTS[0]!;
    expect(ua.gallery[0]).toEqual({ images: ["ua-asphalt-key-visual", "ua-rhythm-key-visual"] });
    expect(ua.gallery[1]).toEqual({ video: true });
  });

  it("language button reads English on Arabic pages and عربي on English pages", () => {
    expect(UI.ar.langSwitch).toBe("English");
    expect(UI.en.langSwitch).toBe("عربي");
  });

  it("next project after the last one goes back to the first", () => {
    expect(nextProject("some-absence").slug).toBe("cairo-urban-attack");
  });
});
