
import Link from "next/link";
import { Code2, Gauge, Wrench, ArrowRight, CheckCircle2, Server, Bot, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Process from "@/components/sections/process";

const SERVICES = [
    {
        title: "Webdesign & Webentwicklung",
        desc: "Moderne Websites und Web-Anwendungen, die nicht nur optisch überzeugen, sondern auch technisch sauber umgesetzt sind.",
        points: [
            "Responsives Webdesign für alle Endgeräte",
            "Entwicklung moderner Websites & Web-Apps",
            "Sauber strukturierter und wartbarer Code",
            "Performance-Optimierung und schnelle Ladezeiten"
        ],
        Icon: Code2,
    },
    {
        title: "Performance & SEO",
        desc: "Technisch optimierte Umsetzung mit Fokus auf Ladezeiten, Nutzererlebnis und nachhaltige Sichtbarkeit in Suchmaschinen.",
        points: [
            "Optimierung der Core Web Vitals",
            "Technisches SEO & On-Page-Optimierung",
            "Barrierefreiheit (Accessibility / a11y)"
        ],
        Icon: Gauge,
    },
    {
        title: "Automatisierung & APIs",
        desc: "Individuelle Automatisierungen und API-Anbindungen zur Reduktion manueller Arbeit und zur effizienten Prozessoptimierung.",
        points: [
            "API-Integrationen und Schnittstellen",
            "Webhooks und automatisierte Workflows",
            "Individuelle Tools und interne Systeme"
        ],
        Icon: Wrench,
    },
    {
        title: "Backend & SaaS",
        desc: "Skalierbare Backend-Systeme und SaaS-Lösungen mit sauberer Architektur, hoher Sicherheit und langfristiger Wartbarkeit.",
        points: [
            "REST-APIs und Authentifizierungs-Systeme",
            "Datenbank-Design & Datenmodelle",
            "Admin- und Nutzer-Dashboards"
        ],
        Icon: Server,
    },
    {
        title: "Discord & Bots",
        desc: "Maßgeschneiderte Discord-Bots und Community-Systeme für Support, Automatisierung und nachhaltiges Community-Wachstum.",
        points: [
            "Individuelle Bot-Funktionen",
            "Einrichtung, Konfiguration & Deployment",
            "Dashboard- und API-Anbindung"
        ],
        Icon: Bot,
    },
    {
        title: "Hosting & Wartung",
        desc: "Zuverlässiger Betrieb Ihrer Anwendung – sicher, performant und wartungsarm, auch nach dem Projektabschluss.",
        points: [
            "Server-Setup & Deployment",
            "Monitoring, Updates & Wartung",
            "Backups, Sicherheit & Verfügbarkeit"
        ],
        Icon: Shield,
    },
];


export default function ServicesPage() {
    return (
        <main className="relative mx-auto w-full max-w-screen-2xl overflow-hidden">
            {/* Background shapes like Hero */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -right-1/4 -top-1/4 h-150 w-150 rounded-full bg-primary/3 blur-3xl" />
            </div>

            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-20">
                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        Digitale Lösungen, die funktionieren
                    </h1>
                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                        Ich unterstütze Unternehmen, Selbstständige und Startups bei der Umsetzung moderner Web- und Softwareprojekte.
                        Von der ersten Idee bis zum laufenden Betrieb erhalten Sie klare Beratung, saubere Umsetzung und zuverlässigen Support.
                        <br /><br />
                        Mein Fokus liegt auf stabilen, wartbaren und skalierbaren Lösungen, die langfristig Mehrwert schaffen.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="mt-10 sm:mt-16 grid gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {SERVICES.map(({ title, desc, points, Icon }) => (
                        <article
                            key={title}
                            className="group relative flex flex-col rounded-3xl card bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20"
                        >
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <Icon className="h-7 w-7" />
                            </div>

                            <h2 className="text-xl font-semibold">{title}</h2>

                            <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{desc}</p>

                            <ul className="mt-6 space-y-3">
                                {points.map((p) => (
                                    <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-8 h-px bg-linear-to-r from-transparent via-border to-transparent" />

            <Process />

            {/* Divider */}
            <div className="mx-auto max-w-6xl px-4 sm:px-8 h-px bg-linear-to-r from-transparent via-border to-transparent mt-20" />

            {/* CTA */}
            <div className="mt-16 sm:mt-24 lg:mt-30 mb-16 sm:mb-24 lg:mb-30 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 text-center">
                <h2 className="text-2xl font-semibold">Jetzt Projekt anfragen</h2>
                <p className="max-w-lg text-muted-foreground">
                    Sie planen ein digitales Projekt oder möchten bestehende Systeme verbessern?
                    Ich unterstütze Sie gerne – ehrlich, direkt und lösungsorientiert.
                </p>
                <Button asChild size="lg" className="rounded-xl">
                    <Link href="/contact">
                        Kontaktieren Sie mich für ein unverbindliches Erstgespräch.
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>
        </main >
    );
}
