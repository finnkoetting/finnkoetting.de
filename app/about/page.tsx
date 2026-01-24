import Image from "next/image";

const SKILLS: string[] = [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "HTML & CSS",
    "Git",
    "MySQL",
    "MongoDB",
    "Linux",
    "REST APIs",
];

export default function AboutPage() {
    return (
        <main className="relative w-full overflow-hidden">
            {/* Background shapes */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -right-1/4 -top-1/4 h-150 w-150 rounded-full bg-primary/3 blur-3xl" />
                <div className="absolute -left-1/4 bottom-0 h-125 w-125 rounded-full bg-accent/3 blur-3xl" />
            </div>

            {/* Header */}
            <section className="mx-auto w-full max-w-screen-6xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        Über mich
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                        <span className="font-semibold">Technik mit Struktur und Verantwortung</span>
                        <br />
                        <br />
                        Ich bin Finn Kötting, angehender Fachinformatiker mit Schwerpunkt Web- und
                        Softwareentwicklung. Ich unterstütze Unternehmen, Selbstständige und Teams dabei,
                        digitale Lösungen <span className="font-medium">sauber, zuverlässig und langfristig nutzbar</span>{" "}
                        umzusetzen.
                        <br />
                        <br />
                        Mein Anspruch ist es, nicht einfach „irgendetwas zu bauen“, sondern Systeme zu entwickeln,
                        die technisch überzeugen, verständlich bleiben und im Alltag funktionieren.
                    </p>
                </div>
            </section>

            {/* Profile Section */}
            <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pb-16">
                <div className="mx-auto w-full max-w-screen-2xl">
                    <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-10 items-start">
                        {/* Avatar */}
                        <div className="relative mx-auto sm:mx-0">
                            <div className="relative h-48 w-48 overflow-hidden rounded-full ring-1 ring-border">
                                <Image
                                    src="/portrait.jpeg"
                                    alt="Finn Kötting"
                                    fill
                                    sizes="192px"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Bio */}
                        <div>
                            <h2 className="text-2xl font-semibold">Meine Arbeitsweise</h2>
                            <p className="mt-2 text-muted-foreground">Pragmatisch, transparent und lösungsorientiert</p>

                            <p className="mt-4 text-muted-foreground leading-relaxed">
                                In meinen Projekten lege ich großen Wert auf klare Kommunikation und eine strukturierte
                                Umsetzung. Technische Entscheidungen werden nachvollziehbar getroffen – immer mit Blick
                                auf Wartbarkeit, Performance und Zukunftssicherheit.
                            </p>

                            <div className="mt-4">
                                <p className="text-muted-foreground leading-relaxed">Das können Sie erwarten:</p>
                                <ul className="mt-3 list-disc pl-8 text-muted-foreground leading-relaxed space-y-2">
                                    <li>Klare Einschätzung von Aufwand, Prioritäten und Möglichkeiten</li>
                                    <li>Sauberer, gut strukturierter und wartbarer Code</li>
                                    <li>Fokus auf Performance, Sicherheit und Skalierbarkeit</li>
                                    <li>Zuverlässige Zusammenarbeit – auch nach Projektabschluss</li>
                                </ul>
                            </div>

                            <p className="mt-4 text-muted-foreground leading-relaxed">
                                Zusätzlich lege ich Wert auf eine saubere Nutzerführung und gute UX – denn erst wenn ein
                                Produkt verständlich und angenehm nutzbar ist, entfaltet die Technik ihren echten Wert.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="mx-auto max-w-6xl px-4 sm:px-8 h-px bg-linear-to-r from-transparent via-border to-transparent" />

            {/* Approach Section */}
            <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
                <div className="mx-auto w-full max-w-screen-2xl">
                    <h2 className="text-xl font-semibold mb-8">Mein Ansatz</h2>

                    <div className="grid gap-6 sm:grid-cols-3">
                        <div className="rounded-3xl card bg-card p-6">
                            <h3 className="font-medium">Fokus</h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                Klare Ziele, klare Umsetzung: lieber eine solide Lösung, die wirkt, statt unnötiger Feature-Komplexität.
                            </p>
                        </div>

                        <div className="rounded-3xl card bg-card p-6">
                            <h3 className="font-medium">Performance</h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                Schnelle Ladezeiten und saubere Optimierung – für ein Nutzererlebnis, das überzeugt.
                            </p>
                        </div>

                        <div className="rounded-3xl card bg-card p-6">
                            <h3 className="font-medium">Wartbarkeit</h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                Code, der auch morgen noch verständlich ist – und sich sauber erweitern lässt.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
                <div className="mx-auto w-full max-w-screen-2xl">
                    <h2 className="text-xl font-semibold mb-6">Skills</h2>

                    <div className="flex flex-wrap gap-3">
                        {SKILLS.map((s) => (
                            <span
                                key={s}
                                className="inline-block rounded-full bg-muted px-4 py-2 text-sm text-foreground/90"
                            >
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
