import Link from "next/link";

interface SignatureSectionProps {
    heading?: string;
    subtext?: string;
    ctaLabel?: string;
    ctaHref?: string;
}

export default function SignatureSection({
    heading = "Start Planning Your Kerala Journey",
    subtext = "Speak directly to our Kerala specialists. We craft itineraries based solely on your preferences and dates.",
    ctaLabel = "Send an Inquiry",
    ctaHref = "/contact",
}: SignatureSectionProps) {
    return (
        <section className="py-24 px-6 text-center" style={{ backgroundColor: "var(--color-primary)" }}>
            <div className="mx-auto max-w-3xl">
                <h2
                    className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl md:text-5xl
            font-bold text-white leading-tight"
                >
                    {heading}
                </h2>

                <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto leading-relaxed font-light">
                    {subtext}
                </p>

                <Link
                    href={ctaHref}
                    className="mt-10 inline-block px-10 py-4 text-sm uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-lg hover:scale-105"
                    style={{
                        backgroundColor: "#ffffff",
                        color: "var(--color-primary)",
                        borderRadius: "var(--radius-btn)",
                    }}
                >
                    {ctaLabel}
                </Link>
            </div>
        </section>
    );
}
