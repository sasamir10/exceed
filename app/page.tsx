import SectionTitle from "@/components/common/SectionTitle";

export default function Home() {
    return (
        <section className="blueprint pb-24 pt-32">
            <div className="shell">
                <SectionTitle
                    eyebrow="The brief"
                    title="Built for people who build the world"
                    copy="Civil Engineering Fest 2026 brings future engineers out of the classroom."
                />
                <SectionTitle eyebrow="Field notes" title="Without copy" />
                <SectionTitle
                    eyebrow="Centered"
                    title="Center aligned"
                    copy="This one is centered."
                    align="center"
                />
            </div>
        </section>
    );
}
