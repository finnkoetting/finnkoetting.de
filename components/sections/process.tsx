import { Calendar, FileText, Code2, Shield } from "lucide-react";

export default function Process() {
    return (
        <section id="process" className="relative">
            <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-10 py-11 sm:py-10 mt-10">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-semibold">So läuft die Zusammenarbeit ab</h2>
                    <p className="mt-2 text-muted-foreground">Ein klarer Ablauf: transparent, planbar und zuverlässig — so führe ich Projekte von der Idee zum Livegang.</p>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-10xl mx-auto">
                    <div className="flex flex-col items-start gap-4 rounded-2xl card bg-card p-6">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Calendar className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Unverbindliches Erstgespräch</h3>
                        <p className="text-sm text-muted-foreground">wir klären Anforderungen und Ziele</p>
                    </div>

                    <div className="flex flex-col items-start gap-4 rounded-2xl card bg-card p-6">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <FileText className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Konzeption & Planung</h3>
                        <p className="text-sm text-muted-foreground">transparente Einschätzung von Aufwand und Umsetzung</p>
                    </div>

                    <div className="flex flex-col items-start gap-4 rounded-2xl card bg-card p-6">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Code2 className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Entwicklung & Umsetzung</h3>
                        <p className="text-sm text-muted-foreground">sauber, strukturiert und nachvollziehbar</p>
                    </div>

                    <div className="flex flex-col items-start gap-4 rounded-2xl card bg-card p-6">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Shield className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Übergabe & Support</h3>
                        <p className="text-sm text-muted-foreground">auch nach dem Projekt erreichbar</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
