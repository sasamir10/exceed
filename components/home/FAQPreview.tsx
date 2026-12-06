import SectionTitle from "@/components/common/SectionTitle";
import { faqs } from "@/data/faqs";
import { Plus } from "lucide-react";

export default function FAQPreview() {
    return (
        <section className="bg-[#0e151c] py-24">
            <div className="shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
                <SectionTitle
                    eyebrow="Field notes"
                    title="Questions, answered."
                />
                <div>
                    {faqs.map((faq) => (
                        <details
                            key={faq.q}
                            className="group border-t border-white/15 py-5 last:border-b"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl font-semibold uppercase">
                                <span>{faq.q}</span>
                                <Plus className="text-safety transition group-open:rotate-45" />
                            </summary>
                            <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-400">
                                {faq.a}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
