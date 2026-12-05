"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links: [label: string, href: string][] = [
    ["Home", "/"],
    ["Competitions", "/competitions"],
    ["Events", "/events"],
    ["Schedule", "/schedule"],
    ["About", "/about"],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
            <div className="hazard hazard-move h-1" />
            <div className="shell flex h-18 items-center justify-between">
                <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3"
                >
                    <span className="relative grid h-9 w-9 place-items-center border-2 border-safety font-display text-lg font-bold text-safety">
                        CEE
                        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-safety" />
                    </span>
                    <span className="font-display text-lg font-bold leading-4 tracking-wide">
                        exCEEd
                        <br />
                        <b className="text-safety">2026</b>
                    </span>
                </Link>

                <nav className="hidden items-center gap-4 lg:flex">
                    {links.map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            className={`rounded-full px-4 py-2 font-display text-sm font-semibold uppercase tracking-wider transition ${
                                isActive(href)
                                    ? "bg-safety/15 text-safety"
                                    : "text-slate-300 hover:bg-white/5 hover:text-safety"
                            }`}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                <button
                    aria-label="Toggle navigation"
                    onClick={() => setOpen(!open)}
                    className="p-2 lg:hidden"
                >
                    {open ? <X /> : <Menu />}
                </button>
            </div>

            {open && (
                <nav className="border-t border-white/10 bg-panel px-5 py-5 lg:hidden">
                    {links.map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-white/10 py-3 font-display text-xl font-bold uppercase"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
}
