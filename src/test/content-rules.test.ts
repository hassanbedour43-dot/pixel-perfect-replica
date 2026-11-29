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

  it("links only to his real accounts", () => {
    expect(LINKS).toMatchObject({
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

  it("shows the Visual Designer hero, email and CV link", () => {
    expect(UI.en.introLead).toBe("Hassan Bdour, Visual Designer.");
    expect(UI.ar.introLead).toBe("حسن بدور، مصمم بصري.");
    expect(UI.en.homeTitle).toBe("Hassan Bdour | Visual Designer Portfolio");
    expect(UI.ar.homeTitle).toBe("حسن بدور | بورتفوليو مصمم بصري");
    expect(LINKS.email).toBe("mailto:hassanbedour43@gmail.com");
    expect(LINKS.cv).toBe("/media/Hassan-Bdour-CV.pdf");
    expect(JSON.stringify(UI)).not.toMatch(/Graphic Designer|مصمم جرافيك/);
  });

  it("next project after the last one goes back to the first", () => {
    expect(nextProject("some-absence").slug).toBe("cairo-urban-attack");
  });
});

import { ALTS } from "@/content/site";
describe("image descriptions", () => {
  it("uses the singular English project name everywhere", () => {
    expect(JSON.stringify(ALTS)).not.toContain("Some Absences");
  });
  it("describes every gallery image in both languages", () => {
    for (const p of PROJECTS)
      for (const row of p.gallery)
        if ("images" in row) for (const n of row.images) expect(ALTS[n]?.ar && ALTS[n]?.en).toBeTruthy();
  });
});
