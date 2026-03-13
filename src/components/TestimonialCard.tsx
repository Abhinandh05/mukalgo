import type { Testimonial } from "@/constants/testimonials";

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <div
            className="flex flex-col justify-between p-10 h-full card-hover bg-white"
            style={{
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid var(--color-border)",
            }}
        >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sm text-[#FBBF24]">★</span>
                ))}
            </div>

            <div className="mb-8 flex-grow relative">
                <span
                    className="absolute -top-6 -left-3 text-7xl font-serif font-bold opacity-[0.05]"
                    style={{ color: "var(--color-primary)" }}
                >&ldquo;</span>
                <p
                    className="text-[15px] leading-relaxed relative z-10"
                    style={{ color: "var(--color-fg)" }}
                >
                    {testimonial.quote}
                </p>
            </div>
            <div className="pt-5" style={{ borderTop: "1px solid var(--color-border)" }}>
                <p
                    className="text-[15px] font-bold font-[family-name:var(--font-poppins)]"
                    style={{ color: "var(--color-fg)" }}
                >
                    {testimonial.name}
                </p>
                <p
                    className="text-xs font-medium mt-1"
                    style={{ color: "var(--color-muted)" }}
                >
                    {testimonial.country}
                </p>
            </div>
        </div>
    );
}
