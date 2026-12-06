import { sponsors } from "@/data/sponsors";

// Repeat the list inside each group so one group is always wider than the screen.
const group = [...sponsors, ...sponsors];

export default function SponsorStrip() {
    return (
        <section className="overflow-hidden border-y border-white/10 py-12">
            <div className="shell">
                <p className="eyebrow mb-6">Partners in progress</p>
            </div>

            <div className="marquee-mask">
                <div
                    className="marquee-track flex w-max"
                    style={{ animationDuration: `${sponsors.length * 4}s` }}
                >
                    {[0, 1].map((copy) => (
                        <div
                            key={copy}
                            className="flex shrink-0 items-center py-4"
                            aria-hidden={copy === 1}
                        >
                            {group.map((sponsor, i) => (
                                <span
                                    key={`${sponsor.name}-${i}`}
                                    className="shrink-0 whitespace-nowrap px-8 font-display text-xl font-bold uppercase text-slate-400 md:px-12"
                                >
                                    {sponsor.name}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
