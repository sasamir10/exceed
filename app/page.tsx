import FeaturedCompetitions from "@/components/home/FeaturedCompetitions";
import TimelinePreview from "@/components/home/TimelinePreview";

export default function Home() {
    return (
        <div className="pt-16">
            <FeaturedCompetitions />
            <TimelinePreview />
        </div>
    );
}
