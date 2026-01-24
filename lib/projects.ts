export type Project = {
    slug: string;
    title: string;
    desc: string;
    tags: string[];
    year?: string;
    stack?: string[];
    highlights?: string[];
    link?: string;
};

const thisYear = new Date().getFullYear();

export const PROJECTS: Project[] = [
    {
        slug: "ticketer",
        title: "Ticketer",
        desc: "Entwicklung eines Discord-Ticket-Systems mit klarer, benutzerfreundlicher Oberfläche und effizienten Verwaltungsfunktionen. Der Fokus lag auf schnellen Abläufen für Support-Teams und einer stabilen, wartbaren technischen Basis.",
        tags: ["Discord Bot", "Support", "TypeScript"],
        year: `2023–${thisYear}`,
        stack: ["Next.js", "Tailwind", "Figma", "Node.js", "TypeScript", "MongoDB"],
        highlights: [
            "Intuitive Oberfläche für Nutzer & Team",
            "Stabiler Betrieb auch bei hoher Last",
            "Übersichtliche Verwaltung und Workflows"
        ],
        link: "https://ticketer.bot/",
    },
    {
        slug: "wouldyou",
        title: "Would You – Interaktives Spiel",
        desc: "Umsetzung eines „Higher-Lower“-Spiels für den Discord-Bot „WouldYouBot“ – mit besonderem Fokus auf Performance, saubere Spiel-Logik und ein flüssiges Nutzererlebnis im laufenden Betrieb.",
        tags: ["Discord Bot", "Gaming", "TypeScript"],
        year: `2022–${thisYear}`,
        stack: ["Next.js", "Tailwind", "Figma", "Node.js", "TypeScript", "MongoDB"],
        highlights: [
            "Interaktiver Spielmodus mit guter Nutzerführung",
            "Performance-optimiert für schnelle Reaktionen",
            "Bewährt bei hoher Nutzung im Live-Betrieb"
        ],
        link: "https://wouldyoubot.gg/",
    },
    {
        slug: "tribe-island",
        title: "Tribe Island",
        desc: "Gestaltung und technische Umsetzung einer Website für das Indie-Spiel „Tribe Island“. Ziel war eine überzeugende Präsentation des Spiels – mit modernem Design, klarer Struktur und schnellen Ladezeiten.",
        tags: ["Webentwicklung", "Landingpage", "Performance"],
        year: `2026`,
        stack: ["Next.js"],
        highlights: [
            "Modernes Design mit klarem Aufbau",
            "Sehr schnelle Ladezeiten und saubere Umsetzung",
            "Optimiert für Spielpräsentation & Conversion"
        ],
        link: "",
    },
    {
        slug: "casa-raschke",
        title: "Casa Raschke – Vereinshomepage",
        desc: "Konzeption und Design einer modernen Vereinswebsite mit klarer Informationsstruktur. Zusätzlich wurde ein Forum als Erweiterung konzeptionell vorbereitet, um Community-Interaktion zu ermöglichen.",
        tags: ["Webdesign", "Verein", "Konzept"],
        year: `2025`,
        stack: ["Figma"],
        highlights: [
            "Modernes, nutzerfreundliches Design",
            "Forum-Konzept als Erweiterung vorbereitet",
            "Community-Fokus mit klarer Struktur"
        ],
        link: "",
    }
];


export const getProject = (slug: string) => {
    const s = decodeURIComponent(slug).trim().toLowerCase();
    return PROJECTS.find((p) => p.slug.trim().toLowerCase() === s);
};
