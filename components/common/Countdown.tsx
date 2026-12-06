"use client";

import { useEffect, useState } from "react";

const target = new Date("2026-12-12T09:00:00+06:00").getTime();

const getTimeLeft = () => Math.max(0, target - Date.now());

export default function Countdown() {
    const [left, setLeft] = useState<number | null>(null);

    useEffect(() => {
        const tick = () => setLeft(getTimeLeft());
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const vals: [label: string, value: number | null][] = [
        ["DAYS", left === null ? null : Math.floor(left / 86400000)],
        ["HOURS", left === null ? null : Math.floor(left / 3600000) % 24],
        ["MIN", left === null ? null : Math.floor(left / 60000) % 60],
        ["SEC", left === null ? null : Math.floor(left / 1000) % 60],
    ];

    return (
        <div className="grid grid-cols-4 divide-x divide-white/10 border-y border-white/10 bg-panel/70">
            {vals.map(([label, value]) => (
                <div key={label} className="px-2 py-5 text-center sm:py-7">
                    <b className="block font-display text-3xl text-safety sm:text-5xl">
                        {value === null ? "--" : String(value).padStart(2, "0")}
                    </b>
                    <span className="text-[10px] font-bold tracking-[.2em] text-slate-500 sm:text-xs">
                        {label}
                    </span>
                </div>
            ))}
        </div>
    );
}
