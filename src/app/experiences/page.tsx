import type { Metadata } from "next";
import ItinerarySection from "@/components/ItinerarySection";

export const metadata: Metadata = {
    title: "Experiences & Tour Packages",
    description: "Explore all 9 MukalGo Kerala tour packages — from romantic 4-day escapes to epic 17-day grand tours.",
};

export default function ExperiencesPage() {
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
                        Kerala Journeys
                    </span>
                    <h1
                        className="mt-4 font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl font-bold text-white leading-tight"
                    >
                        Experiences &amp; Tour Packages
                    </h1>
                    <p
                        className="mt-6 text-lg leading-relaxed font-light max-w-2xl mx-auto"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                        Nine thoughtfully crafted itineraries — from intimate 4-day escapes
                        to grand 17-day explorations. Every package is fully customisable.
                    </p>
                </div>
            </section>

            {/* ── All 9 Tour Packages ── */}
            <ItinerarySection />

            {/* ── CTA ── */}
            <section
                className="py-20 px-6 text-center"
                style={{ backgroundColor: "var(--color-primary)" }}
            >
                <div className="mx-auto max-w-3xl">
                    <h2
                        className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-white leading-tight"
                    >
                        Ready to Customize Your Journey?
                    </h2>
                    <p
                        className="mt-6 text-lg leading-relaxed font-light max-w-xl mx-auto"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                        Tell us which package caught your eye and our specialists will begin crafting your personal itinerary.
                    </p>
                    <a
                        href="/contact"
                        className="mt-10 inline-block px-10 py-4 text-sm uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-lg hover:scale-105"
                        style={{
                            backgroundColor: "#ffffff",
                            color: "var(--color-primary)",
                            borderRadius: "var(--radius-btn)",
                        }}
                    >
                        Send an Inquiry
                    </a>
                </div>
            </section>
        </>
    );
}
