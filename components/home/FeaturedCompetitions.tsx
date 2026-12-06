import Button from "@/components/common/Button";
import CompetitionCard from "@/components/common/CompetitionCard";
import SectionTitle from "@/components/common/SectionTitle";
import { competitions } from "@/data/competitions";

export default function FeaturedCompetitions() {
    return (
        <section className="blueprint py-24">
            <div className="shell">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <SectionTitle
                        eyebrow="Competition directory"
                        title="Choose your trial"
                        copy="Seven disciplines. Seven ways to prove your engineering instinct."
                    />
                    <Button
                        href="/competitions"
                        variant="secondary"
                        className="mb-10"
                    >
                        View all
                    </Button>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {competitions.slice(0, 6).map((competition) => (
                        <CompetitionCard
                            competition={competition}
                            key={competition.slug}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
