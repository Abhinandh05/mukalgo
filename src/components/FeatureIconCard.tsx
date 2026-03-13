interface FeatureIconCardProps {
    title: string;
    icon?: string;
    description?: string;
}

export default function FeatureIconCard({ title, icon = "✦", description }: FeatureIconCardProps) {
    return (
        <div
            className="group flex flex-col p-8 card-hover bg-white relative overflow-hidden h-full"
            style={{
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid var(--color-border)",
            }}
        >
            <div
                className="w-14 h-14 flex items-center justify-center text-2xl mb-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 shrink-0"
                style={{
                    backgroundColor: "rgba(7,94,84,0.05)",
                    color: "var(--color-primary)",
                    borderRadius: "1rem",
                }}
            >
                {icon}
            </div>
            
            <div className="flex flex-col grow">
                <h3
                    className="text-xl font-serif mb-4 leading-tight"
                    style={{ color: "var(--color-fg)" }}
                >
                    {title}
                </h3>
                {description && (
                    <p className="text-[15px] leading-relaxed font-light" style={{ color: "var(--color-muted)" }}>
                        {description}
                    </p>
                )}
            </div>

            {/* Subtle bottom accent line that expands on hover */}
            <div 
                className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out"
                style={{ backgroundColor: "var(--color-primary)" }}
            />
        </div>
    );
}
