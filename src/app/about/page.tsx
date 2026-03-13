import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import SignatureSection from "@/components/SignatureSection";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about MukalGo — our boutique Kerala experience curations.",
};

export default function AboutPage() {
    return (
        <>
            <section className="py-24 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
                <div className="mx-auto max-w-4xl">
                    <SectionTitle
                        tag="About Us"
                        title="Who We Are"
                        align="center"
                    />

                    {/* Who We Are */}
                    <div className="text-center leading-relaxed mb-20 mx-auto max-w-3xl">
                        <p className="text-lg" style={{ color: "var(--color-muted)" }}>
                            MukalGo is born out of a deep reverence for the land we call home. We are a specialized team of travel curators, born and raised in Kerala. Our objective is simple: to share the authentic, unhurried, and culturally rich side of God's Own Country with the world. We are not a mass-tour operator; we are your personal hosts to a beautiful, complex state.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Vision */}
                        <div
                            className="p-10 card-hover"
                            style={{
                                backgroundColor: "var(--color-bg)",
                                borderRadius: "var(--radius-card)",
                                boxShadow: "var(--shadow-card)",
                                border: "1px solid var(--color-border)",
                            }}
                        >
                            <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)] mb-4"
                                style={{ color: "var(--color-fg)" }}>
                                Our Vision
                            </h3>
                            <p style={{ color: "var(--color-muted)" }} className="leading-relaxed">
                                To be the foremost boutique curator of Kerala experiences globally, recognized for preserving local culture, promoting responsible tourism, and delivering uncompromising luxury through authenticity.
                            </p>
                        </div>

                        {/* Mission */}
                        <div
                            className="p-10 card-hover"
                            style={{
                                backgroundColor: "var(--color-bg)",
                                borderRadius: "var(--radius-card)",
                                boxShadow: "var(--shadow-card)",
                                border: "1px solid var(--color-border)",
                            }}
                        >
                            <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)] mb-4"
                                style={{ color: "var(--color-fg)" }}>
                                Our Mission
                            </h3>
                            <ul className="space-y-3" style={{ color: "var(--color-muted)" }}>
                                <li className="flex gap-3"><span style={{ color: "var(--color-primary)" }}>✦</span> Prioritize curated boutique stays over corporate chains.</li>
                                <li className="flex gap-3"><span style={{ color: "var(--color-primary)" }}>✦</span> Empower local communities through immersive culture tours.</li>
                                <li className="flex gap-3"><span style={{ color: "var(--color-primary)" }}>✦</span> Deliver flawless concierges and chauffeurs.</li>
                                <li className="flex gap-3"><span style={{ color: "var(--color-primary)" }}>✦</span> Design every itinerary from a blank canvas.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Our Promise */}
                    <div className="mt-24 text-center">
                        <h2 className="text-3xl md:text-5xl font-serif italic"
                            style={{ color: "var(--color-primary)" }}>
                            "You don't just visit Kerala — you connect with it."
                        </h2>
                        <p className="mt-6 text-sm uppercase tracking-widest font-bold"
                            style={{ color: "var(--color-fg)" }}>
                            — The MukalGo Promise
                        </p>
                    </div>
                </div>
            </section>

            <SignatureSection
                heading="Let's Chart Your Journey"
                subtext="Tell us what draws you to Kerala, and we will craft the perfect route."
            />
        </>
    );
}
