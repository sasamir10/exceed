import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Page not found",
};

export default function NotFound() {
    return (
        <section className="blueprint grid min-h-screen place-items-center px-5 text-center">
            <div>
                <p className="font-display text-[10rem] font-extrabold leading-none text-safety sm:text-[14rem]">
                    404
                </p>
                {/* <p className="eyebrow">Drawing not found</p> */}
                <h1 className="mt-3 font-display text-4xl font-bold uppercase">
                    This page is not found.
                </h1>
                <Link className="button-primary mt-8" href="/">
                    Return to site
                </Link>
            </div>
        </section>
    );
}
