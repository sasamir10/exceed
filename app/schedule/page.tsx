import PageHero from "@/components/common/PageHero";
import { schedule } from "@/data/schedule";
import { MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Schedule",
    description:
        "The working schedule for every competition, ceremony, and gathering.",
};

export default function SchedulePage() {
    return (
        <>
            <PageHero
                index="03"
                kicker="Master programme"
                title="Three days on site"
                copy="The working schedule for every competition, ceremony, and gathering."
            />
            <section className="py-20">
                <div className="shell space-y-12">
                    {schedule.map((day) => (
                        <div
                            key={day.day}
                            className="grid gap-6 lg:grid-cols-[200px_1fr]"
                        >
                            <div>
                                <p className="eyebrow">{day.day}</p>
                                <p className="mt-2 font-display text-5xl font-bold">
                                    {day.date}
                                </p>
                            </div>
                            <div className="border-t border-white/15">
                                {day.items.map(([time, title, venue]) => (
                                    <div
                                        key={`${time}-${title}`}
                                        className="grid gap-3 border-b border-white/15 py-5 sm:grid-cols-[100px_1fr_220px] sm:items-center"
                                    >
                                        <span className="font-mono text-sm text-safety">
                                            {time}
                                        </span>
                                        <h3 className="font-display text-xl font-semibold uppercase">
                                            {title}
                                        </h3>
                                        <span className="flex items-center gap-2 text-xs text-slate-500">
                                            <MapPin size={14} />
                                            {venue}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
