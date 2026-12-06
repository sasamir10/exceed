import CompetitionCard from "@/components/common/CompetitionCard";
import { competitions } from "@/data/competitions";

export default function Home() {
    return (
        <section className="blueprint pb-24 pt-32">
            <div className="shell grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {competitions.slice(0, 3).map((c) => (
                    <CompetitionCard key={c.slug} competition={c} />
                ))}
            </div>
        </section>
    );
}
