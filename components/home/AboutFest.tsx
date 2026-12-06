import SectionTitle from "@/components/common/SectionTitle";
import type { LucideIcon } from "lucide-react";
import { DraftingCompass, HardHat, Ruler } from "lucide-react";

type Point = {
    icon: LucideIcon;
    title: string;
    copy: string;
};

const points: Point[] = [
    {
        icon: DraftingCompass,
        title: "Design",
        copy: "Turn constraints into clear, buildable ideas.",
    },
    {
        icon: HardHat,
        title: "Build",
        copy: "Test theory with material, method, and teamwork.",
    },
    {
        icon: Ruler,
        title: "Conquer",
        copy: "Measure performance against the best.",
    },
];

export default function AboutFest() {
    return (
        <section className="bg-[#0e151c] py-24">
            <div className="shell grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
                <SectionTitle
                    eyebrow="The brief"
                    title="Built for people who build the world"
                    copy="Civil Engineering Fest 2026 brings future engineers out of the classroom and into the pressure, precision, and possibility of real practice."
                />
                <div className="grid gap-px bg-white/10 sm:grid-cols-3">
                    {points.map(({ icon: Icon, title, copy }, i) => (
                        <div key={title} className="bg-panel p-6">
                            <span className="mb-10 block font-mono text-xs text-slate-600">
                                0{i + 1}
                            </span>
                            <Icon className="mb-4 text-safety" size={30} />
                            <h3 className="font-display text-2xl font-bold uppercase">
                                {title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                {copy}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
