import CompetitionCard from "@/components/common/CompetitionCard";
import PageHero from "@/components/common/PageHero";
import { competitions } from "@/data/competitions";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Competitions",
    description:
        "Find the challenge that matches your discipline, assemble your team, and step onto the site.",
};

export default function CompetitionsPage() {
    return (
        <>
            <PageHero
                index="07"
                kicker="Competition directory"
                title="Choose your competition"
                copy="Find the challenge that matches your discipline, assemble your team, and step onto the site."
            />
            <section className="blueprint py-20">
                <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {competitions.map((competition) => (
                        <CompetitionCard
                            key={competition.slug}
                            competition={competition}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}
