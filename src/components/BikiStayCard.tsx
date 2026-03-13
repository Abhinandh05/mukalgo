import Image from "next/image";

export default function BikiStayCard() {
  return (
    <section className="py-24 px-6 md:py-32" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="mx-auto max-w-7xl">
        {/* Section label */}
        <div className="text-center mb-16">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 rounded-full"
            style={{ color: "var(--color-primary)", backgroundColor: "rgba(7,94,84,0.05)" }}
          >
            Signature Stay
          </span>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl font-medium leading-tight text-slate-900">
            Where You Will Stay
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-ochre" style={{ backgroundColor: "var(--color-accent)" }} />
        </div>

        {/* Overlapping Card Layout */}
        <div className="relative mt-8">
          {/* Main Image backdrop */}
          <div className="md:w-3/4 aspect-[16/9] relative overflow-hidden rounded-[2.5rem] shadow-2xl">
            <Image
              src="/images/bikis.jpg"
              alt="Biki's Palm Villa - A serene heritage stay"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" />
          </div>

          {/* Overlapping float card */}
          <div 
            className="relative mt-[-80px] mx-4 md:mt-0 md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 md:w-5/12 p-10 md:p-14 bg-white rounded-[2.5rem]"
            style={{ 
              boxShadow: "0 30px 60px -12px rgba(0,0,0,0.15)",
              border: "1px solid rgba(7,94,84,0.05)" 
            }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal/60 mb-4 block" style={{ color: "var(--color-muted)" }}>
              Boutique Heritage Residency
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-medium mb-6" style={{ color: "var(--color-primary)" }}>
              Biki&apos;s Palm Villa
            </h3>
            <p className="text-sm leading-loose mb-10 italic" style={{ color: "var(--color-muted)" }}>
              &ldquo;An exclusive, intimate heritage property nestled on the edge of the backwaters. Offering personalised hosting, traditional Kerala architecture, and an unparalleled calm that mass resorts simply cannot replicate.&rdquo;
            </p>
            <ul className="space-y-4 mb-12">
              {[
                "Kottayam Backwater views", 
                "Authentic Kerala cuisine", 
                "Private & peaceful setting"
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" style={{ backgroundColor: "var(--color-primary)" }} />
                  {feat}
                </li>
              ))}
            </ul>
            <a
              href="https://www.bikispalmvilla.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between w-full px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--color-primary)",
                borderRadius: "var(--radius-btn)",
                color: "#ffffff"
              }}
            >
              Book Your Stay
              <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
