import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
    subsets: ["latin"],
    weight: ["500", "600", "700", "800"],
    variable: "--font-barlow",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: {
        default: "ExCEEd 2026",
        template: "%s | ExCEEd 2026",
    },
    description: "Civil Engineering Fest 2026 — Design. Build. Conquer.",
};

export const viewport: Viewport = {
    themeColor: "#0b1117",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${barlow.variable} ${inter.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col font-sans">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
