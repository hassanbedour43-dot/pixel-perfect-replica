// All visible copy is Hassan's, verbatim. Do not edit, translate or add text here.
export type Lang = "ar" | "en";
export const LANGS: Lang[] = ["ar", "en"];
export const isLang = (v: string): v is Lang => v === "ar" || v === "en";

export const LINKS = {
  whatsapp: "https://wa.me/201097443634",
  behance: "https://www.behance.net/Hassanbdour",
  instagram: "https://www.instagram.com/byhassan.__/",
  linkedin: "https://www.linkedin.com/in/hassan-bdour-9097a2344/",
  email: "mailto:hassanbedour43@gmail.com",
  cv: "/media/Hassan-Bdour-CV.pdf",
  reel: "https://drive.google.com/file/d/14yd4MwkLEisn8D-eb267ssp7sFEDPlCi/preview",
} as const;

export const UI = {
  ar: {
    email: "hassanbedour43@gmail.com",
    downloadCv: "تحميل السيرة الذاتية",
    reelHeading: "ريل الموشن جرافيك",
    reelCaption: "مختارات من شغل الموشن جرافيك.",
    aboutShort:
      "مصمم بصري بخلّص بكالوريوس الفنون التطبيقية في جامعة بنها سنة 2027. بصمّم أفكار حملات وبوسترات، وبعمل موشن جرافيك، وبنتج فيديوهات بأدوات الـ AI.",
    name: "حسن بدور",
    navWork: "الأعمال",
    navAbout: "عني",
    langSwitch: "English",
    whatsapp: "كلمني على واتساب",
    behance: "شوف شغلي على Behance",
    instagram: "انستجرام",
    linkedin: "LinkedIn",
    introLead: "حسن بدور، مصمم بصري.",
    introSub:
      "بصمّم حملات وبوسترات وموشن جرافيك، وبعمل فيديوهات بالـ AI.",
    introAvailability: "متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
    workHeading: "المشاريع",
    contactHeading: "تواصل معايا",
    execution:
      "التنفيذ: صور مولّدة بالذكاء الاصطناعي تحت توجيهي الفني (Art Direction)، ومعالجة وتجميع في برامج Adobe.",
    disclaimer:
      "مشروع افتراضي لأغراض البورتفوليو فقط. غير تابع لشركة Under Armour ولا مكلّف منها ولا معتمد منها. اسم Under Armour وشعارها علامات تجارية لأصحابها.",
    nextProject: "المشروع التالي",
    about:
      "أنا حسن بدور، مصمم بصري وطالب في كلية الفنون التطبيقية (قسم الميديا آرتس والإعلان)، هتخرج آخر 2027. درست أساسيات التصميم: نظرية الألوان، التايبوجرافي، التكوين، وأسس التصميم، وبوجّه بيها قراراتي البصرية. بتعلم من 2019 وبشتغل بجدية من 2024. بعمل حملات بصرية، تصاميم إعلانية، وفيديوهات باستخدام أدوات الـAI، وبوجّه الأدوات دي بأسس التصميم وأعالج نتيجتها في Adobe. متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
    soundOn: "تشغيل الصوت",
    soundOff: "كتم الصوت",
    notFound: "الصفحة مش موجودة",
    backHome: "رجوع للرئيسية",
    homeTitle: "حسن بدور | بورتفوليو مصمم بصري",
    homeDescription:
      "حسن بدور، مصمم بصري. حملات وبوسترات وموشن جرافيك وفيديوهات بالـ AI. متاح لوظيفة بدوام كامل أو لمشاريع فريلانس.",
    aboutTitle: "عني | حسن بدور",
    aboutDescription:
      "حسن بدور — مصمم بصري متخصّص في الحملات البصرية، التصاميم الإعلانية، وإنتاج الفيديوهات المدعومة بالـ AI. متاح للعمل بدوام كامل أو فريلانس.",
  },
  en: {
    email: "hassanbedour43@gmail.com",
    downloadCv: "Download CV",
    reelHeading: "Motion Reel",
    reelCaption: "Motion graphics selection.",
    aboutShort:
      "Visual designer finishing a Bachelor of Applied Arts at Benha University in 2027. I design campaign concepts and posters, make motion graphics, and produce videos with AI tools.",
    name: "Hassan Bdour",
    navWork: "Work",
    navAbout: "About",
    langSwitch: "عربي",
    whatsapp: "Chat on WhatsApp",
    behance: "View my work on Behance",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    introLead: "Hassan Bdour, Visual Designer.",
    introSub:
      "I design campaigns and posters, motion graphics, and AI-produced videos.",
    introAvailability: "Available for full-time roles and freelance projects.",
    workHeading: "Selected work",
    contactHeading: "Get in touch",
    execution:
      "Made with AI-assisted image generation under my art direction, then processed and finished in Adobe software.",
    disclaimer:
      "A speculative concept created for portfolio purposes only. Not affiliated with, commissioned by, or endorsed by Under Armour. Under Armour and its logo are trademarks of their respective owners.",
    nextProject: "Next project",
    about:
      "I’m Hassan Bdour, a Visual Designer and senior student at the Faculty of Applied Arts (Media Arts & Advertising Department), graduating in late 2027. Grounded in design fundamentals—color theory, typography, composition, and visual hierarchy—I’ve been learning since 2019 and working professionally since 2024. I create visual campaigns, advertising designs, and AI-generated videos, directing AI tools with core design principles and refining the final output in Adobe Creative Suite. Available for full-time roles or freelance projects.",
    soundOn: "Unmute",
    soundOff: "Mute",
    notFound: "Page not found",
    backHome: "Back to home",
    homeTitle: "Hassan Bdour | Visual Designer Portfolio",
    homeDescription:
      "Hassan Bdour, Visual Designer. Campaign concepts, posters, motion graphics and AI-produced videos. Available for full-time roles and freelance projects.",
    aboutTitle: "About | Hassan Bdour",
    aboutDescription:
      "Hassan Bdour — Visual Designer creating visual campaigns, advertising designs, and AI-powered videos refined in Adobe. Available for full-time & freelance roles.",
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
    gallery: [
      { images: ["absence-chair-poster", "absence-door-poster", "absence-tea-poster"] },
      { images: ["absence-threshold-detail", "absence-tea-detail"] },
      { images: ["absence-title-detail"] },
    ],
  },
];

/** Motion reel project (own page at /{lang}/stops-the-scroll). */
export const REEL = {
  slug: "stops-the-scroll",
  title: { ar: "يوقف التمرير", en: "Stops the Scroll" },
  meta: ["Motion Graphics", "Concept, Design & Animation", "After Effects"],
  description: {
    ar: "ريل موشن جرافيك بيقدّم شغلي كمصمم بصري. بيبدأ بفكرة بسيطة: التصميم الجيد بيلفت العين، والتصميم العظيم بيوقّف التمرير. وبيدعمها بحركة تايبوجرافي سريعة وكروت بيانات متحركة وشعاري. اتعمل على خلفية داكنة بشبكة نقطية ولون أخضر ليموني حاد، وبيمشي من الفكرة الافتتاحية للهوية والموشن وبينتهي بدعوة واضحة للتواصل.",
    en: "A motion graphics reel that introduces my work as a visual designer. It opens with a simple idea: good design catches the eye, great design stops the scroll. It backs that up with fast kinetic typography, animated data cards and my logo. Built on a dark grid with a sharp lime accent, it moves from the hook to identity and motion, and ends on a clear call to action.",
  },
  video: "/media/stops-the-scroll.mp4",
  poster: "/media/stops-the-scroll-poster.webp",
} as const;

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug: string): Project => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length] ?? PROJECTS[0]!;
};

/** Hassan's image descriptions (alt text), verbatim. */
export const ALTS: Record<string, Record<Lang, string>> = {
  "ua-asphalt-key-visual": { ar: "تصميم إعلاني للاعب كرة سلة في ملعب شعبي بالقاهرة بعنوان ع الأسفلت لحملة Under Armour", en: "Advertising key visual of a street basketball player in Cairo titled \"On the Asphalt\" for Under Armour" },
  "ua-rhythm-key-visual": { ar: "تصميم إعلاني لعدّاء ليلي تحت كباري القاهرة بعنوان إيقاع لحملة Under Armour", en: "Advertising key visual of a night runner beneath Cairo bridges titled \"Rhythm\" for Under Armour" },
  "ua-highway-billboards": { ar: "موك أبس لإعلانات الطرق الليلية (OOH Billboards) لحملة Under Armour في شوارع القاهرة", en: "Nighttime out-of-home (OOH) billboard mockups displaying the Under Armour Cairo Urban Attack campaign" },
  "ua-overpass-billboard": { ar: "موك أبس لإعلانات الطرق الليلية (OOH Billboards) لحملة Under Armour في شوارع القاهرة", en: "Nighttime out-of-home (OOH) billboard mockups displaying the Under Armour Cairo Urban Attack campaign" },
  "ua-street-lightbox": { ar: "موك أبس لإعلانات الطرق الليلية (OOH Billboards) لحملة Under Armour في شوارع القاهرة", en: "Nighttime out-of-home (OOH) billboard mockups displaying the Under Armour Cairo Urban Attack campaign" },
  "roots-wall-mockup": { ar: "عرض بوسترات Roots of Egypt داخل إطارات معرض فني وعلى شاشات الهواتف الذكية", en: "Roots of Egypt poster trilogy displayed in gallery frames and mobile social media mockups" },
  "roots-instagram-mockup": { ar: "عرض بوسترات Roots of Egypt داخل إطارات معرض فني وعلى شاشات الهواتف الذكية", en: "Roots of Egypt poster trilogy displayed in gallery frames and mobile social media mockups" },
  "roots-music-poster": { ar: "بوستر تراثي لآلة الربابة المصرية بعنوان A Heritage That Resonates ضمن سلسلة Roots of Egypt", en: "Editorial poster featuring a traditional Egyptian Rababa titled \"A Heritage That Resonates\" from Roots of Egypt series" },
  "roots-pottery-poster": { ar: "بوستر يعرض الفخار المصري اليدوي بعنوان Shaped By Hands ضمن سلسلة Roots of Egypt", en: "Editorial poster showcasing handcrafted Egyptian pottery titled \"Shaped By Hands\" from Roots of Egypt series" },
  "roots-lantern-poster": { ar: "بوستر يعرض فانوس نحاسي وعمارة القاهرة التاريخية بعنوان Carved In Light ضمن سلسلة Roots of Egypt", en: "Editorial poster featuring an ornate brass lantern and historic Cairo architecture titled \"Carved In Light\"" },
  "roots-identity-palette": { ar: "نظام الهوية البصرية، باليتة الألوان الدافئة، والخطوط المستخدمة في مشروع Roots of Egypt", en: "Brand identity system, earthy color palette, and typography guidelines for Roots of Egypt" },
  "roots-campaign-cover": { ar: "سلايد الغلاف الرئيسي لحملة Roots of Egypt البصرية التي تحتفي بالموسيقى والحرف والعمارة المصرية", en: "Main title cover slide for Roots of Egypt visual heritage campaign celebrating music, craft, and architecture" },
  "roots-concept-mark": { ar: "سلايد يشرح فكرة مشروع Roots of Egypt مع الشعار الهندسي المستوحى من زهرة اللوتس والعمارة المصرية", en: "Concept overview slide for Roots of Egypt showcasing the geometric lotus-inspired brand mark" },
  "absence-chair-poster": { ar: "بوستر مفاهيمي لغرفة مصرية قديمة بها كرسي خالٍ يلقي ظل شخص غائب بعنوان بعض الغياب له شكل", en: "Conceptual poster of a vintage Egyptian room with an empty chair casting a human shadow titled \"Some Absence Has a Shape\"" },
  "absence-door-poster": { ar: "بوستر لباب خشبي مفتوح يتسلل منه الضوء مع ظل شخص يغادر بعنوان بعض الغياب له شكل", en: "Conceptual poster of an open wooden door with golden light and a departing shadow titled \"Some Absence Has a Shape\"" },
  "absence-tea-poster": { ar: "بوستر لطاولة خشبية عليها كوب شاي غير مكتمل وكرسي فارغ في إضاءة دافئة بعنوان بعض الغياب له شكل", en: "Conceptual poster of a rustic table with a half-finished glass of tea and an empty chair titled \"Some Absence Has a Shape\"" },
  "absence-threshold-detail": { ar: "لقطات مقربة لتفاصيل دمج التايبوجرافي مع أشعة الضوء والظلال في سلسلة بعض الغياب له شكل", en: "Close-up detail shots showing light-blended Arabic typography, shadows, and textures from \"Some Absence Has a Shape\"" },
  "absence-tea-detail": { ar: "لقطات مقربة لتفاصيل دمج التايبوجرافي مع أشعة الضوء والظلال في سلسلة بعض الغياب له شكل", en: "Close-up detail shots showing light-blended Arabic typography, shadows, and textures from \"Some Absence Has a Shape\"" },
  "absence-title-detail": { ar: "لقطات مقربة لتفاصيل دمج التايبوجرافي مع أشعة الضوء والظلال في سلسلة بعض الغياب له شكل", en: "Close-up detail shots showing light-blended Arabic typography, shadows, and textures from \"Some Absence Has a Shape\"" },
};

export const altFor = (image: string, lang: Lang) => ALTS[image]?.[lang] ?? "";
