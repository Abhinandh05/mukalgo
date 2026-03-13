interface SectionTitleProps {
    tag?: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center";
}

export default function SectionTitle({
    tag,
    title,
    subtitle,
    align = "center",
}: SectionTitleProps) {
    const alignment =
        align === "left" ? "text-left items-start" : "text-center items-center";

    return (
        <div className={`flex flex-col gap-5 ${alignment} mb-16`}>
            {tag && (
                <span
                    className="text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 rounded-full"
                    style={{ color: "var(--color-primary)", backgroundColor: "rgba(7,94,84,0.05)" }}
                >
                    {tag}
                </span>
            )}

            <h2
                className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-tight"
                style={{ color: 'var(--color-fg)' }}
            >
                {title}
            </h2>

            {subtitle && (
                <p className="text-base sm:text-lg max-w-2xl leading-relaxed italic" style={{ color: 'var(--color-muted)' }}>
                    {subtitle}
                </p>
            )}

            {/* Accent line */}
            <div className="mt-2 h-px w-24" style={{ backgroundColor: 'var(--color-accent)' }} />
        </div>
    );
}
