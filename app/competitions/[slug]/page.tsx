import { competitions } from "@/data/competitions";
import type { LucideIcon } from "lucide-react";
import {
    Banknote,
    CalendarDays,
    CheckCircle2,
    Clock,
    Download,
    MapPin,
    Phone,
    Users,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
    params: Promise<{ slug: string }>;
};

const getCompetition = (slug: string) =>
    competitions.find((competition) => competition.slug === slug);

export function generateStaticParams() {
    return competitions.map((competition) => ({ slug: competition.slug }));
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const competition = getCompetition(slug);

    if (!competition) return {};

    return {
        title: competition.title,
        description: competition.description,
    };
}

export default async function CompetitionDetailsPage({ params }: PageProps) {
    const { slug } = await params;
    const competition = getCompetition(slug);

    if (!competition) notFound();

    const facts: { icon: LucideIcon; label: string; value: string }[] = [
        { icon: CalendarDays, label: "Date", value: competition.date },
        { icon: MapPin, label: "Venue", value: competition.venue },
        { icon: Users, label: "Team size", value: competition.teamSize },
        { icon: Banknote, label: "Entry fee", value: competition.fee },
        { icon: Banknote, label: "Prize money", value: competition.prize },
        { icon: Clock, label: "Deadline", value: competition.deadline },
    ];

    return (
        <>
            <section className="blueprint pb-14 pt-32">
                <div className="shell">
                    <p className="eyebrow mb-4">
                        {competition.code} / {competition.category}
                    </p>
                    <h1 className="font-display text-6xl font-bold uppercase leading-none sm:text-8xl">
                        {competition.title}
                    </h1>
                    <p className="mt-5 text-xl text-slate-300">
                        {competition.tagline}
                    </p>
                </div>
            </section>

            <section className="pb-24">
                <div className="shell grid gap-10 lg:grid-cols-[1fr_360px]">
                    <div>
                        <div
                            style={
                                competition.posterImage
                                    ? {
                                          backgroundImage: `url(${competition.posterImage})`,
                                      }
                                    : undefined
                            }
                            className={`relative mb-10 h-72 overflow-hidden bg-cover bg-center bg-linear-to-br ${competition.accent} sm:h-107.5`}
                        >
                            <div className="fine-grid absolute inset-0" />
                            {!competition.posterImage && (
                                <div className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[.3em]">
                                    Poster placeholder / replace in
                                    competitions.ts
                                </div>
                            )}
                        </div>

                        <div className="space-y-12">
                            <div>
                                <h2 className="mb-4 font-display text-3xl font-bold uppercase">
                                    The challenge
                                </h2>
                                <p className="max-w-3xl leading-8 text-slate-400">
                                    {competition.description}
                                </p>
                            </div>
                            <Detail
                                title="Rounds / timeline"
                                items={competition.rounds}
                                numbered
                            />
                            <Detail
                                title="Competition rules"
                                items={competition.rules}
                            />
                            <Detail
                                title="Judging criteria"
                                items={competition.criteria}
                            />
                        </div>
                    </div>

                    <aside className="lg:-mt-16">
                        <div className="panel sticky top-24 p-6">
                            <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase text-emerald-400">
                                <i className="h-2 w-2 rounded-full bg-emerald-400" />
                                {competition.status}
                            </p>
                            <div className="divide-y divide-white/10">
                                {facts.map(({ icon: Icon, label, value }) => (
                                    <div
                                        className="flex gap-3 py-4"
                                        key={label}
                                    >
                                        <Icon
                                            size={18}
                                            className="shrink-0 text-safety"
                                        />
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                                {label}
                                            </p>
                                            <p className="mt-1 text-sm font-semibold">
                                                {value}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <a
                                href={competition.registrationLink}
                                target="_blank"
                                rel="noreferrer"
                                className="button-primary mt-6 w-full"
                            >
                                Register now
                            </a>
                            <a
                                href={competition.rulebook}
                                className="button-secondary mt-3 w-full"
                            >
                                <Download size={17} />
                                Download rulebook
                            </a>
                            <div className="mt-6 border-t border-white/10 pt-5">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                    Competition contact
                                </p>
                                <p className="mt-2 font-semibold">
                                    {competition.contact.name}
                                </p>
                                <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                                    <Phone size={14} />
                                    {competition.contact.phone}
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}

type DetailProps = {
    title: string;
    items: string[];
    numbered?: boolean;
};

function Detail({ title, items, numbered = false }: DetailProps) {
    return (
        <div>
            <h2 className="mb-5 font-display text-3xl font-bold uppercase">
                {title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
                {items.map((item, i) => (
                    <div key={item} className="panel flex gap-4 p-4">
                        <span className="grid h-7 w-7 shrink-0 place-items-center bg-safety font-mono text-xs font-bold text-ink">
                            {numbered ? (
                                String(i + 1).padStart(2, "0")
                            ) : (
                                <CheckCircle2 size={16} />
                            )}
                        </span>
                        <p className="text-sm leading-6 text-slate-300">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
