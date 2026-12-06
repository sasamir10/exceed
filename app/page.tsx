import Countdown from "@/components/common/Countdown";
import SectionTitle from "@/components/common/SectionTitle";
import AboutFest from "@/components/home/AboutFest";
import FAQPreview from "@/components/home/FAQPreview";
import FeaturedCompetitions from "@/components/home/FeaturedCompetitions";
import Hero from "@/components/home/Hero";
import SponsorStrip from "@/components/home/SponsorStrip";
import TimelinePreview from "@/components/home/TimelinePreview";
import { gallery } from "@/data/gallery";
import Link from "next/link";

const stats: [value: string, label: string][] = [
    ["07", "COMPETITIONS"],
    ["800+", "PARTICIPANTS"],
    ["৳2.45L", "PRIZE POOL"],
    ["03", "DAYS"],
];

export default function Home() {
    return (
        <>
            <Hero />

            <section className="bg-ink py-10">
                <div className="shell">
                    <p className="eyebrow mb-4 text-center">
                        Load-in begins in
                    </p>
                    <Countdown />
                </div>
            </section>

            <AboutFest />
            <FeaturedCompetitions />

            <section className="border-y border-white/10 bg-safety text-ink">
                <div className="shell grid grid-cols-2 lg:grid-cols-4">
                    {stats.map(([value, label]) => (
                        <div
                            className="border-ink/20 px-4 py-9 text-center lg:border-r"
                            key={label}
                        >
                            <b className="block font-display text-5xl font-extrabold sm:text-6xl">
                                {value}
                            </b>
                            <span className="text-xs font-bold tracking-[.2em]">
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <TimelinePreview />
            <SponsorStrip />

            <section className="blueprint py-24">
                <div className="shell">
                    <div className="flex items-end justify-between">
                        <SectionTitle
                            eyebrow="Site records"
                            title="In the field"
                        />
                        <Link
                            className="mb-10 text-sm font-bold uppercase text-safety"
                            href="/gallery"
                        >
                            Open gallery →
                        </Link>
                    </div>
                    <div className="grid auto-rows-45 gap-3 md:grid-cols-3">
                        {gallery.slice(0, 5).map((item, i) => (
                            <div
                                key={item.title}
                                className={`relative overflow-hidden bg-linear-to-br ${item.gradient} ${
                                    i === 0 ? "md:col-span-2 md:row-span-2" : ""
                                }`}
                            >
                                <div className="fine-grid absolute inset-0" />
                                <span className="absolute bottom-4 left-4 font-display text-xl font-bold uppercase">
                                    {item.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FAQPreview />
        </>
    );
}
