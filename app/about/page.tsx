import Button from "@/components/common/Button";
import PageHero from "@/components/common/PageHero";
import SectionTitle from "@/components/common/SectionTitle";
import { about } from "@/data/about";
import { competitions } from "@/data/competitions";
import { schedule } from "@/data/schedule";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "About the Department of Civil and Environmental Engineering at SUST and the ExCEEd 2026 inter-university fest.",
};

const facts: [label: string, value: string][] = [
    ["University", "Shahjalal University of Science and Technology"],
    ["Department", "Civil and Environmental Engineering"],
    ["Location", "Sylhet, Bangladesh"],
    ["Competitions", String(competitions.length).padStart(2, "0")],
    ["Days on site", String(schedule.length).padStart(2, "0")],
];

export default function AboutPage() {
    return (
        <>
            <PageHero
                index="01"
                kicker="About the fest"
                title="Built by the department"
                copy="A fest run by students and faculty of Civil and Environmental Engineering at SUST, open to teams from universities across the country."
            />

            <section className="py-20">
                <div className="shell grid gap-14 lg:grid-cols-[1.1fr_.9fr]">
                    <div>
                        <SectionTitle
                            eyebrow="The department"
                            title="Civil and Environmental Engineering at SUST"
                        />
                        <div className="space-y-5 leading-8 text-slate-400">
                            {about.intro.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    <aside className="panel clip-corner h-fit p-6">
                        <p className="eyebrow mb-4">At a glance</p>
                        <dl className="divide-y divide-white/10">
                            {facts.map(([label, value]) => (
                                <div key={label} className="py-4">
                                    <dt className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                        {label}
                                    </dt>
                                    <dd className="mt-1 font-display text-2xl font-semibold uppercase">
                                        {value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </div>
            </section>

            <section className="bg-[#0e151c] py-24">
                <div className="shell">
                    <SectionTitle
                        eyebrow="Why we host it"
                        title="Three reasons to build"
                    />
                    <div className="divide-y divide-white/10 border-y border-white/10">
                        {about.pillars.map((pillar, i) => (
                            <div
                                key={pillar.title}
                                className="grid gap-4 py-8 sm:grid-cols-[80px_1fr_1.4fr] sm:items-center"
                            >
                                <span className="font-mono text-sm text-safety">
                                    0{i + 1}
                                </span>
                                <h3 className="font-display text-3xl font-bold uppercase">
                                    {pillar.title}
                                </h3>
                                <p className="leading-7 text-slate-400">
                                    {pillar.copy}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="blueprint py-20">
                <div className="shell text-center">
                    <p className="eyebrow mb-3">Ready to compete?</p>
                    <h2 className="section-title">Pick your trial</h2>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button href="/competitions">
                            Explore competitions
                        </Button>
                        <Button href="/schedule" variant="secondary">
                            View schedule
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
