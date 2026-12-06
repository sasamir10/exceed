type PageHeroProps = {
    index?: string;
    kicker: string;
    title: string;
    copy?: string;
};

export default function PageHero({
    index = "CE/26",
    kicker,
    title,
    copy,
}: PageHeroProps) {
    return (
        <section className="blueprint relative overflow-hidden border-b border-white/10 pb-16 pt-32 sm:pb-20 sm:pt-40">
            <div className="absolute -right-16 top-20 font-display text-[12rem] font-bold leading-none text-white/2.5 sm:text-[18rem]">
                {index}
            </div>
            <div className="shell relative">
                <div className="mb-6 flex items-center gap-3">
                    <span className="h-px w-10 bg-safety" />
                    <span className="eyebrow">{kicker}</span>
                </div>
                <h1 className="max-w-4xl font-display text-6xl font-bold uppercase leading-[.85] sm:text-7xl lg:text-8xl">
                    {title}
                </h1>
                {copy && (
                    <p className="mt-6 max-w-2xl leading-7 text-slate-400">
                        {copy}
                    </p>
                )}
            </div>
        </section>
    );
}
