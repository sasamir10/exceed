import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
    href: string;
    children: ReactNode;
    variant?: "primary" | "secondary";
    className?: string;
};

export default function Button({
    href,
    children,
    variant = "primary",
    className = "",
}: ButtonProps) {
    const cls = `${variant === "primary" ? "button-primary" : "button-secondary"} ${className}`;
    const content = (
        <>
            {children}
            <ArrowUpRight size={17} />
        </>
    );

    if (href.startsWith("http")) {
        return (
            <a className={cls} href={href} target="_blank" rel="noreferrer">
                {content}
            </a>
        );
    }

    return (
        <Link className={cls} href={href}>
            {content}
        </Link>
    );
}
