import { Mail, MapPin, Share2 } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#080c10] pt-16">
            <div className="shell grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
                <div className="lg:col-span-2">
                    <p className="eyebrow">Civil Engineering Fest 2026</p>
                    <h2 className="mt-3 font-display text-5xl font-bold uppercase">
                        Design. Build.
                        <br />
                        <span className="text-safety">Conquer.</span>
                    </h2>
                </div>

                <div>
                    <h3 className="mb-4 font-display text-lg font-bold uppercase">
                        Navigate
                    </h3>
                    <div className="grid gap-2 text-sm text-slate-400">
                        <Link href="/competitions">Competitions</Link>
                        <Link href="/schedule">Schedule</Link>
                        <Link href="/sponsors">Partners</Link>
                        <Link href="/faqs">FAQs</Link>
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 font-display text-lg font-bold uppercase">
                        Site Office
                    </h3>
                    <p className="mb-3 flex gap-2 text-sm text-slate-400">
                        <MapPin size={18} className="text-safety" />
                        Academic Building C
                        <br />
                        SUST, Sylhet
                    </p>
                    <a
                        className="flex gap-2 text-sm text-slate-400"
                        href="mailto:hello@civilfest26.com"
                    >
                        <Mail size={18} className="text-safety" />
                        cee@exceed26.com
                    </a>
                    <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
                        <Share2 size={18} />
                        Follow fest updates
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="shell flex flex-col justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
                    <p>© 2026 Department of CEE. All rights reserved.</p>
                    <p>Built for those who build the world.</p>
                </div>
            </div>
        </footer>
    );
}
