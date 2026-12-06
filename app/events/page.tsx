import PageHero from "@/components/common/PageHero";
import { events } from "@/data/events";
import { schedule } from "@/data/schedule";
import { Clock, MapPin, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Events",
    description:
        "Talks, panels, workshops and ceremonies running alongside the competitions.",
};

// Group events under the days (and dates) defined in the schedule data.
const days = schedule
    .map((day) => ({
        ...day,
        events: events.filter((event) => event.day === day.day),
    }))
    .filter((day) => day.events.length > 0);

export default function EventsPage() {
    return (
        <>
            <PageHero
                index="06"
                kicker="Programme"
                title="Beyond the competitions"
                copy="Keynotes, panels, workshops and ceremonies that run alongside the trials, from the opening address to the closing remarks."
            />
            <section className="py-20">
                <div className="shell space-y-14">
                    {days.map((day) => (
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
                            <div className="space-y-4">
                                {day.events.map((event) => (
                                    <article
                                        key={event.title}
                                        className="panel grid gap-5 p-6 transition hover:border-safety/50 sm:grid-cols-[110px_1fr]"
                                    >
                                        <div className="flex items-center gap-2 font-mono text-sm text-safety sm:block">
                                            <Clock
                                                size={14}
                                                className="sm:mb-2"
                                            />
                                            {event.time}
                                        </div>
                                        <div>
                                            <span className="inline-block border border-safety/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-safety">
                                                {event.type}
                                            </span>
                                            <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none">
                                                {event.title}
                                            </h3>
                                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                                                {event.description}
                                            </p>
                                            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                                                <span className="flex items-center gap-2">
                                                    <User
                                                        size={14}
                                                        className="text-safety"
                                                    />
                                                    {event.speaker} ·{" "}
                                                    {event.role}
                                                </span>
                                                <span className="flex items-center gap-2">
                                                    <MapPin
                                                        size={14}
                                                        className="text-safety"
                                                    />
                                                    {event.venue}
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
