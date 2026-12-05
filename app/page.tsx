export default function Home() {
    return (
        <>
            <div className="hazard h-1" />

            <section className="blueprint py-16">
                <div className="shell">
                    <p className="eyebrow mb-4">Custom classes check</p>
                    <h1 className="section-title">ExCEEd 2026</h1>
                    <p className="text-stroke mt-4 font-display text-6xl font-bold uppercase">
                        Outline text
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="shell grid gap-6 md:grid-cols-2">
                    <div className="panel p-6">
                        <p className="mb-4 text-concrete">
                            Panel with border and translucent background
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <button className="button-primary">Primary</button>
                            <button className="button-secondary">
                                Secondary
                            </button>
                        </div>
                    </div>

                    <div className="fine-grid panel clip-corner flex min-h-40 items-center justify-center p-6">
                        <span className="eyebrow">fine-grid + clip-corner</span>
                    </div>
                </div>
            </section>
        </>
    );
}
