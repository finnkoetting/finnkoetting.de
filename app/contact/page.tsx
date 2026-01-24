"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import Link from "next/link";

const Cal = dynamic(() => import("@calcom/embed-react").then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-2xl bg-muted/40" />,
});

const NS = "contact";
const LINK = "koetting/contact";

// Optional: Passe das an, wenn du willst
const BRAND = "Finn Kötting";
const SITE_URL = "https://finnkoetting.de";
const CONTACT_URL = `${SITE_URL}/contact`;

export default function ContactPage() {
  useEffect(() => {
    (async function () {
      const mod = await import("@calcom/embed-react");
      const cal = await mod.getCalApi({ namespace: NS });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#6081ff" },
          dark: { "cal-brand": "#6081ff" },
        },
        hideEventTypeDetails: true,
        layout: "month_view",
      });
    })();
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${CONTACT_URL}#contactpage`,
        url: CONTACT_URL,
        name: "Termin buchen | Erstgespräch",
        inLanguage: "de-DE",
        about: {
          "@type": "Service",
          name: "Erstgespräch Webentwicklung & Softwareentwicklung",
        },
        isPartOf: {
          "@type": "WebSite",
          name: BRAND,
          url: SITE_URL,
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}#business`,
        name: BRAND,
        url: SITE_URL,
        areaServed: ["DE", "NRW"],
        knowsAbout: ["Webentwicklung", "Softwareentwicklung", "Performance", "SEO", "APIs", "Next.js"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          availableLanguage: ["de"],
          url: CONTACT_URL,
        },
      },
    ],
  };

  return (
    <main className="relative w-full overflow-hidden">
      {/* SEO: JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Background shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-1/4 -top-1/4 h-150 w-150 rounded-full bg-primary/3 blur-3xl" />
        <div className="absolute -left-1/4 bottom-0 h-125 w-125 rounded-full bg-accent/3 blur-3xl" />
      </div>

      {/* Header */}
      <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          {/* SEO: H1 klar & keyword-nah */}
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Erstgespräch buchen – Webentwicklung & Software
          </h1>

          {/* SEO: mehr Kontext + menschlich + Sie-Form */}
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Buchen Sie ein kurzes <span className="font-medium">20-minütiges Erstgespräch</span>. Wir klären Ihre
            Anforderungen, den realistischen Zeitplan und den sinnvollsten nächsten Schritt – ob Website,
            Web-App, Automatisierung oder individuelles Backend.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            Das Gespräch ist <span className="font-medium">unverbindlich und kostenlos</span>. Sie erhalten eine klare
            Einschätzung, welche Lösung zu Ihrem Projekt passt und wie die Umsetzung sinnvoll aufgebaut wird.
          </p>

          {/* SEO/UX: interne Links */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <Link className="rounded-full border bg-background px-4 py-2 hover:bg-muted" href="/services">
              Leistungen ansehen
            </Link>
            <Link className="rounded-full border bg-background px-4 py-2 hover:bg-muted" href="/projects">
              Referenzen ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* Embed */}
      <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="mx-auto w-full max-w-screen-2xl">
          <div className="rounded-3xl border bg-background px-4 py-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:px-8 sm:py-14">
            <div className="w-full h-180 sm:h-150">
              <Cal
                namespace={NS}
                calLink={LINK}
                style={{ width: "100%", height: "100%", overflow: "hidden" }}
                config={{ layout: "month_view", theme: "light" }}
              />
            </div>

            {/* SEO: fallback / Accessibility Hinweis */}
            <p className="mt-4 text-sm text-muted-foreground text-left">
              Falls der Kalender nicht lädt, können Sie mir auch direkt schreiben – ich melde mich zeitnah zurück.
            </p>
          </div>
        </div>
      </section>

      {/* SEO: zusätzlicher Content (indexierbar) */}
      <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-semibold">Was wir im Erstgespräch besprechen</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground leading-relaxed">
            <li>Ziele, Zielgruppe und gewünschte Funktionen</li>
            <li>Technischer Rahmen: Stack, Hosting, Schnittstellen und Daten</li>
            <li>SEO & Performance: Struktur, Core Web Vitals und technische Grundlagen</li>
            <li>Nächste Schritte: grobe Roadmap, Aufwand und Prioritäten</li>
          </ul>

          <h2 className="mt-10 text-xl font-semibold">Für welche Projekte eignet sich ein Termin?</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Ein Termin lohnt sich besonders, wenn Sie eine neue Website planen, eine bestehende Lösung verbessern
            möchten oder Unterstützung bei Web-Apps, APIs, Automatisierungen oder Hosting suchen.
          </p>

          <h2 className="mt-10 text-xl font-semibold">Ablauf nach dem Gespräch</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Nach dem Erstgespräch erhalten Sie eine klare Empfehlung zum Vorgehen. Je nach Projekt kann das eine
            kurze technische Einschätzung, ein Umsetzungsvorschlag oder ein strukturierter Plan für die nächsten
            Schritte sein.
          </p>
        </div>
      </section>
    </main>
  );
}
