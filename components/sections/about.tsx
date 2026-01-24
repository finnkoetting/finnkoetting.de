"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <section id="about" className="relative">
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />

            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Section Header */}
                <div className="mx-auto max-w-6xl text-center">
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-3xl lg:text-3xl">
                        Willkommen – Ich bin Finn Kötting
                    </h2>
                    <p className="mt-2 text-lm leading-relaxed text-muted-foreground">
                        Als Fachinformatiker für Anwendungs- und Webentwicklung unterstütze ich Unternehmen und Selbstständige
                        bei der Umsetzung digitaler Projekte. Seit meiner Ausbildung beschäftige ich mich leidenschaftlich mit
                        modernen Webtechnologien, sauberem Code und funktionalen Lösungen.
                    </p>
                </div>

                {/* Rowed layout: profile + job text side-by-side */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-4 gap-6 max-w-screen-2xl mx-auto items-center">
                    {/* Profile (left) */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 text-center sm:text-left sm:col-span-3 min-w-0">
                        <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
                            <Image src="/portrait.jpeg" alt="Finn Kötting" fill sizes="128px" className="object-cover" />
                        </div>
                        <div className="sm:flex-1 min-w-0">
                            <h3 className="text-xl font-semibold">Finn Kötting</h3>
                            <p className="text-lm text-muted-foreground wrap-break-words">
                                Ich kombiniere technisches Wissen mit kreativem Denken, um Lösungen zu schaffen, die nicht nur funktionieren,
                                sondern echten Mehrwert bieten. Mein Anspruch: sichere, performante und zukunftsfähige digitale Anwendungen,
                                perfekt abgestimmt auf Ihre Anforderungen.
                            </p>
                        </div>
                    </div>

                    {/* Job text (right) */}
                    <div className="mt-4 text-center sm:text-right sm:mt-0 sm:col-span-1">
                        <Link href="/about" className="text-lm font-medium text-primary underline">Mehr erfahren</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
