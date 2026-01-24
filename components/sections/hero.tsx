"use client";

import React, { useRef, useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero({ imageLight, imageDark }: { imageLight?: string | StaticImageData; imageDark?: string | StaticImageData }) {
    const lightSrc = imageLight ?? "/hero-image.svg";
    const darkSrc = imageDark ?? lightSrc;

    const [colorTheme, setColorTheme] = useState<"light" | "dark">("light");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        const el = typeof document !== "undefined" ? document.documentElement : null;
        if (!el) return;

        const resolveTheme = () => {
            try {
                const stored = localStorage.getItem("theme");
                if (stored === "dark" || stored === "light") return stored as "dark" | "light";
            } catch {}
            return el.classList.contains("dark") ? "dark" : "light";
        };

        setColorTheme(resolveTheme());

        const obs = new MutationObserver(() => {
            setColorTheme(el.classList.contains("dark") ? "dark" : "light");
        });
        obs.observe(el, { attributes: true, attributeFilter: ["class"] });
        return () => obs.disconnect();
    }, []);

    const src = colorTheme === "dark" ? darkSrc : lightSrc;
    const isStatic = typeof src === "object" && src !== null && "width" in src && "height" in src;
    const intrinsicWidth = isStatic ? (src as StaticImageData).width : 420;
    const intrinsicHeight = isStatic ? (src as StaticImageData).height : 420;
    const ref = useRef<HTMLDivElement | null>(null);
    const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)");

    function handleMove(e: React.MouseEvent<HTMLDivElement>) {
        const el = ref.current ?? e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const halfW = rect.width / 2;
        const halfH = rect.height / 2;
        const rotY = ((x - halfW) / halfW) * 1;
        const rotX = -((y - halfH) / halfH) * 1;
        setTransform(`perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.01)`);
    }

    function handleLeave() {
        setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)");
    }

    return (
        <section className="relative min-h-screen flex items-start pt-12 sm:pt-16 lg:pt-30">
            {/* Subtle background gradient */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -right-1/4 -top-1/4 h-40 w-40 sm:h-80 sm:w-80 lg:h-96 lg:w-96 rounded-full bg-primary/3 blur-3xl" />
                <div className="absolute -left-1/4 bottom-0 h-32 w-32 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full bg-accent/3 blur-3xl" />
            </div>

            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 mb-20">
                <div className="grid gap-10 lg:gap-20 lg:grid-cols-2 lg:items-center">
                    {/* Text Column */}
                    <div className="space-y-5">
                        {/*<div className="inline-flex items-center gap-2 rounded-full border border-green-400/10 bg-green-400/5 px-4 py-2 text-sm font-medium text-green-400">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                            Verfügbar für neue Projekte
                        </div>*/}
                        <div className="inline-flex items-center gap-2 rounded-full border border-red-400/10 bg-red-400/5 px-4 py-2 text-sm font-medium text-red-400">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
                            Aktuell keine Kapazitäten
                        </div>

                        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Web- & Softwarelösungen
                            <span className="mt-1 block text-primary">für Ihr Unternehmen</span>
                        </h1>

                        <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
                            Sie suchen eine zuverlässige digitale Lösung für Ihr Unternehmen, Startup oder Projekt?
                            Ich realisiere professionelle Websites, Web-Apps und individuelle Software – schnell, sicher und skalierbar.
                            <br /><br />
                            Digitale Projekte strukturiert umgesetzt – von der Idee bis zur fertigen Anwendung.
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center mt-1">
                            <Button asChild size="lg" className="rounded-xl text-base">
                                <Link href="/contact">
                                    Jetzt Kontaktieren
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Image Column with 3D effect */}
                    <div className="lg:order-last hidden lg:block">
                        <div
                            ref={ref}
                            onMouseMove={handleMove}
                            onMouseLeave={handleLeave}
                            className="mx-auto overflow-visible border-0"
                            style={{ perspective: 1000, width: "100%", maxWidth: intrinsicWidth }}
                        >
                            <div
                                className="relative w-full rounded-3xl card bg-card p-4 border border-transparent transition-transform will-change-transform"
                                style={{ transform, transition: "transform 250ms ease-out", transformStyle: "preserve-3d" }}
                            >
                                <div className="relative w-full rounded-2xl overflow-hidden bg-background flex items-center justify-center" style={{ aspectRatio: `${intrinsicWidth} / ${intrinsicHeight}` }}>
                                    <Image
                                        src={src}
                                        alt="Web- und Softwarelösungen von Finn Kötting"
                                        width={intrinsicWidth}
                                        height={intrinsicHeight}
                                        priority
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-22 left-1/2 -translate-x-1/2 hidden lg:block">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <ChevronDown className="h-5 w-5 animate-bounce" />
                </div>
            </div>
        </section>
    );
}
