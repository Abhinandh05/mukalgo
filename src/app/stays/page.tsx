import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Signature Stays",
    description: "Stay at Biki's Palm Villa — a heritage property on the Kottayam backwaters, the anchor of every MukalGo journey.",
};

export default function StaysPage() {
    return (
        <>
            {/* ── Page Hero ── */}
            <section
                className="py-24 px-6 text-center"
                style={{ backgroundColor: "var(--color-primary)" }}
            >
                <div className="mx-auto max-w-3xl">
                    <span
                        className="inline-block text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 mb-4"
                        style={{
                            color: "#ffffff",
                            backgroundColor: "rgba(255,255,255,0.15)",
                            borderRadius: "999px",
                        }}
                    >
                        Curation · Signature Stay
                    </span>
                    <h1
                        className="mt-4 font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl font-bold text-white leading-tight"
                    >
                        The Art of Staying in Kerala
                    </h1>
                    <p
                        className="mt-6 text-lg leading-relaxed font-light max-w-2xl mx-auto"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                        We don&apos;t book hotel rooms; we curate residencies. Our signature property
                        is a family-owned heritage home, the anchor of every MukalGo journey.
                    </p>
                </div>
            </section>

            {/* ── Biki's Palm Villa Redesign ── */}
            <section className="py-24 px-6 md:py-32" style={{ backgroundColor: "var(--color-bg)" }}>
                <div className="mx-auto max-w-7xl">
                    <div className="relative">
                        {/* Background Image Container with offset */}
                        <div className="md:ml-auto md:w-3/4 aspect-[16/9] relative overflow-hidden rounded-[2rem] shadow-2xl">
                            <Image
                                src="/images/bikis.jpg"
                                alt="Biki's Palm Villa - A serene heritage stay"
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-110"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                        </div>

                        {/* Floating Content Card */}
                        <div 
                            className="relative mt-[-100px] mx-6 md:mt-0 md:absolute md:top-1/2 md:left-0 md:-translate-y-1/2 md:w-5/12 p-8 md:p-12 glass-card rounded-[2rem]"
                            style={{ 
                                backgroundColor: "#ffffff",
                                border: "1px solid rgba(7,94,84,0.1)",
                                boxShadow: "var(--shadow-card-hover)"
                            }}
                        >
                            <span
                                className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 mb-6"
                                style={{
                                    backgroundColor: "rgba(7,94,84,0.08)",
                                    color: "var(--color-primary)",
                                    borderRadius: "999px",
                                }}
                            >
                                Signature Collection
                            </span>
                            
                            <h2 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-4" style={{ color: "var(--color-primary)" }}>
                                Biki&apos;s Palm Villa
                            </h2>
                            
                            <p className="text-xs uppercase tracking-[0.25em] font-bold mb-6" style={{ color: "var(--color-accent)" }}>
                                Kottayam Backwaters
                            </p>
                            
                            <p className="text-base leading-relaxed mb-8" style={{ color: "var(--color-muted)" }}>
                                An exclusive, intimate heritage property resting on the edge of the backwaters. 
                                Offering personalized hosting, traditional architecture, and an unparalleled calm that mass resorts cannot replicate.
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                {[
                                    "Backwater views",
                                    "Authentic cuisine",
                                    "Private setting",
                                    "Main Gateway",
                                ].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-sm font-medium" style={{ color: "var(--color-fg)" }}>
                                        <span className="text-xl" style={{ color: "var(--color-primary)" }}>✦</span>
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="https://www.bikispalmvilla.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-3 w-full px-8 py-5 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                style={{
                                    backgroundColor: "var(--color-primary)",
                                    borderRadius: "var(--radius-btn)",
                                    color: "#ffffff"
                                }}
                            >
                                Book Your Stay 
                                <span className="text-lg">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Curation Philosophy ── */}
            <section className="py-16 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
                <div className="mx-auto max-w-3xl text-center">
                    <h3
                        className="font-[family-name:var(--font-poppins)] text-xl font-bold mb-4"
                        style={{ color: "var(--color-fg)" }}
                    >
                        Our Curation Philosophy
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                        Every property we recommend has been personally vetted by our founders. We
                        prioritize properties that practice responsible tourism, employ local staff,
                        and offer architectural significance over generic international resort chains.
                    </p>
                </div>
            </section>
        </>
    );
}
