// All visible copy is Hassan's, verbatim. Do not edit, translate or add text here.
export type Lang = "ar" | "en";
export const LANGS: Lang[] = ["ar", "en"];
export const isLang = (v: string): v is Lang => v === "ar" || v === "en";

export const LINKS = {
  whatsapp: "https://wa.me/201097443634",
  behance: "https://www.behance.net/Hassanbdour",
  instagram: "https://www.instagram.com/byhassan.__/",
  linkedin: "https://www.linkedin.com/in/hassan-bdour-9097a2344/",
} as const;

export const UI = {
  ar: {
    name: "حسن بدور",
    navWork: "الأعمال",
    navAbout: "عني",
    langSwitch: "English",
    whatsapp: "كلمني على واتساب",
    behance: "شوف شغلي على Behance",
    instagram: "انستجرام",
    linkedin: "LinkedIn",
    introLead: "حسن بدور — مصمم جرافيك",
    introSub:
      "أصمّم حملات بصرية، تصاميم إعلانية، وفيديوهات مدعومة بالـ AI تروي قصة كل علامة تجارية.",
    introAvailability: "متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
    workHeading: "المشاريع",
    contactHeading: "تواصل معايا",
    execution:
      "التنفيذ: صور مولّدة بالذكاء الاصطناعي تحت توجيهي الفني (Art Direction)، ومعالجة وتجميع في برامج Adobe.",
    disclaimer:
      "مشروع افتراضي لأغراض البورتفوليو فقط. غير تابع لشركة Under Armour ولا مكلّف منها ولا معتمد منها. اسم Under Armour وشعارها علامات تجارية لأصحابها.",
    nextProject: "المشروع التالي",
    about:
      "أنا حسن بدور، مصمم جرافيك وطالب في كلية الفنون التطبيقية (قسم الميديا آرتس والإعلان)، هتخرج آخر 2027. درست أساسيات التصميم: نظرية الألوان، التايبوجرافي، التكوين، وأسس التصميم، وبوجّه بيها قراراتي البصرية. بتعلم من 2019 وبشتغل بجدية من 2024. بعمل حملات بصرية، تصاميم إعلانية، وفيديوهات باستخدام أدوات الـAI، وبوجّه الأدوات دي بأسس التصميم وأعالج نتيجتها في Adobe. متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
    notFound: "الصفحة مش موجودة",
    backHome: "رجوع للرئيسية",
    homeTitle: "حسن بدور | بورتفوليو جرافيك ديزاين",
    homeDescription:
      "حملات بصرية بتحوّل الثقافة المصرية للغة بصرية معاصرة. 3 مشاريع: Cairo Urban Attack وRoots of Egypt وبعض الغياب له شكل.",
    aboutTitle: "عني | حسن بدور",
    aboutDescription:
      "طالب جرافيك في كلية الفنون التطبيقية، تخرج 2027. متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
  },
  en: {
    name: "Hassan Bdour",
    navWork: "Work",
    navAbout: "About",
    langSwitch: "عربي",
    whatsapp: "Chat on WhatsApp",
    behance: "View my work on Behance",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    introLead: "Hassan Bdour — Graphic Designer",
    introSub:
      "Crafting visual campaigns, advertising designs, and AI-powered videos that bring brand stories to life.",
    introAvailability: "Available for full-time roles & freelance projects.",
    workHeading: "Selected work",
    contactHeading: "Get in touch",
    execution:
      "Made with AI-assisted image generation under my art direction, then processed and finished in Adobe software.",
    disclaimer:
      "A speculative concept created for portfolio purposes only. Not affiliated with, commissioned by, or endorsed by Under Armour. Under Armour and its logo are trademarks of their respective owners.",
    nextProject: "Next project",
    about:
      "I’m Hassan Bdour, a Graphic Designer and senior student at the Faculty of Applied Arts (Media Arts & Advertising Department), graduating in late 2027. Grounded in design fundamentals—color theory, typography, composition, and visual hierarchy—I’ve been learning since 2019 and working professionally since 2024. I create visual campaigns, advertising designs, and AI-generated videos, directing AI tools with core design principles and refining the final output in Adobe Creative Suite. Available for full-time roles or freelance projects.",
    notFound: "Page not found",
    backHome: "Back to home",
    homeTitle: "Hassan Bdour | Graphic Design Portfolio",
    homeDescription:
      "Visual campaigns translating Egyptian culture into a contemporary visual language. Three projects: Cairo Urban Attack, Roots of Egypt and Some Absence Has a Shape.",
    aboutTitle: "About | Hassan Bdour",
    aboutDescription:
      "Graphic design student at the Faculty of Applied Arts, graduating 2027. Open to full-time roles and freelance projects.",
  },
} satisfies Record<Lang, Record<string, string>>;

/** One gallery row: images shown side by side (stacked on phones). "video" = the motion piece. */
export type GalleryRow = { images: string[] } | { video: true };

export type Project = {
  slug: "cairo-urban-attack" | "roots-of-egypt" | "some-absence";
  title: Record<Lang, string>;
  type: Record<Lang, string>;
  question: Record<Lang, string>;
  cover: string;
  coverAlt: Record<Lang, string>;
  disclaimer?: boolean;
  gallery: GalleryRow[];
};

export const PROJECTS: Project[] = [
  {
    slug: "cairo-urban-attack",
    title: { ar: "Cairo Urban Attack", en: "Cairo Urban Attack" },
    type: {
      ar: "مشروع افتراضي: Key visuals وإعلانات طرق وفيديو موشن.",
      en: "Speculative project: key visuals, out-of-home, motion.",
    },
    question: {
      ar: "إزاي براند رياضي عالمي يحس بيه الشارع المصري؟ حوّلت أسفلت القاهرة وكباريها وملاعبها لساحة الحملة.",
      en: "How can a global performance brand feel local? By turning Cairo's courts, overpasses and asphalt into the arena.",
    },
    cover: "ua-asphalt-key-visual",
    coverAlt: {
      ar: "بوستر افتراضي لـUnder Armour: لاعب كرة سلة بيعمل دانك في ملعب شعبي بالليل، وعنوان عربي: ع الأسفلت.",
      en: 'Speculative Under Armour poster: a basketball player mid-dunk on a street court at night, with the Arabic headline "ع الأسفلت".',
    },
    disclaimer: true,
    gallery: [
      { images: ["ua-asphalt-key-visual", "ua-rhythm-key-visual"] },
      { video: true },
      { images: ["ua-highway-billboards"] },
      { images: ["ua-overpass-billboard"] },
      { images: ["ua-street-lightbox"] },
    ],
  },
  {
    slug: "roots-of-egypt",
    title: { ar: "Roots of Egypt", en: "Roots of Egypt" },
    type: {
      ar: "مشروع افتراضي: هوية بصرية وبوسترات.",
      en: "Speculative project: visual identity and posters.",
    },
    question: {
      ar: "إزاي تخلي التراث المصري يبان حي ومعاصر مش متحفي، من خلال الموسيقى والحرف والعمارة؟",
      en: "How do you make Egyptian heritage feel alive and contemporary rather than museum-like, through music, craft and architecture?",
    },
    cover: "roots-wall-mockup",
    coverAlt: {
      ar: "تلات بوسترات لحملة Roots of Egypt عن الموسيقى والحرف والعمارة، بألوان الكريمي والعنابي والنحاسي.",
      en: "Three Roots of Egypt posters on music, craft and architecture, in cream, burgundy and copper tones.",
    },
    gallery: [
      { images: ["roots-wall-mockup"] },
      { images: ["roots-music-poster", "roots-pottery-poster", "roots-lantern-poster"] },
      { images: ["roots-campaign-cover"] },
      { images: ["roots-concept-mark"] },
      { images: ["roots-identity-palette"] },
      { images: ["roots-instagram-mockup"] },
    ],
  },
  {
    slug: "some-absence",
    title: { ar: "بعض الغياب له شكل", en: "Some Absence Has a Shape" },
    type: { ar: "سلسلة بوسترات مفاهيمية.", en: "Conceptual poster series." },
    question: {
      ar: "إزاي تعرض الغياب وهو مش مرئي؟ من الأثر اللي بيسيبه: كرسي فاضي، باب مفتوح، كوباية شاي بردت.",
      en: "How do you show absence, something invisible? Through what it leaves behind: an empty chair, an open door, a glass of tea gone cold.",
    },
    cover: "absence-chair-poster",
    coverAlt: {
      ar: "بوستر من سلسلة بعض الغياب له شكل: كرسي خشب فاضي في غرفة قديمة وشعاع ضوء داخل من شباك مشربية.",
      en: 'A poster from "Some Absence Has a Shape": an empty wooden chair in an old room lit by sunlight through a mashrabiya window.',
    },
    gallery: [
      { images: ["absence-chair-poster", "absence-door-poster", "absence-tea-poster"] },
      { images: ["absence-threshold-detail", "absence-tea-detail"] },
      { images: ["absence-title-detail"] },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug: string): Project => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length] ?? PROJECTS[0]!;
};

/** Alt text exists only for the covers Hassan described; other images stay unlabeled until he sends text. */
export const altFor = (project: Project, image: string, lang: Lang) =>
  image === project.cover ? project.coverAlt[lang] : "";
