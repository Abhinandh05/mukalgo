import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import TestimonialCard from "@/components/TestimonialCard";
import ExperienceKerala from "@/components/ExperienceKerala";
import FeatureIconCard from "@/components/FeatureIconCard";
import { testimonials } from "@/constants/testimonials";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* 1. Immersive Hero */}
      <Hero
        headline="Beyond Travel. Into Kerala."
        subheadline="Boutique Kerala specialist offering slow, curated journeys for the soulful traveler."
      />

      {/* 2. Authentic Story Introduction */}
      <section className="py-24 px-6 md:py-32" style={{ backgroundColor: "var(--color-bg)" }}>
        <div className="mx-auto max-w-4xl text-center">
          <SectionTitle
            tag="Our Philosophy"
            title="A Soulful Return to Slow Travel"
            align="center"
          />
          <p className="mt-8 text-xl md:text-2xl leading-relaxed font-light italic"
            style={{ color: "var(--color-muted)" }}>
            &ldquo;We believe in the beauty of the pause—showing you the soul of God&apos;s Own Country, far removed from the crowded tourist trails. Every journey is a deliberate, deeply authentic experience curated for those who seek more than just a destination.&rdquo;
          </p>
          <div className="mt-12">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b-2 border-primary pb-1 transition-all hover:opacity-70"
              style={{ color: "var(--color-primary)" }}
            >
              Discover Our Story &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 3. The MukalGo Difference (Structured) */}
      <section className="py-24 px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            tag="Why Us"
            title="The Art of Curation"
            align="left"
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureIconCard
              title="The Soul"
              description="Deeply rooted connections with local communities and hidden sanctuaries."
              icon="Peace"
            />
            <FeatureIconCard
              title="The Slow"
              description="Unrushed itineraries that allow you to truly breathe and belong to the land."
              icon="Clock"
            />
            <FeatureIconCard
              title="The Seen"
              description="Perspectives and pathways that remain invisible to the mass tourism eye."
              icon="Eye"
            />
          </div>
        </div>
      </section>

      {/* 4. Experience Kerala (Full Width Redesign) */}
      <ExperienceKerala />

      {/* 5. Curated Journeys Preview */}
      <section className="py-24 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <SectionTitle
                tag="Curated Journeys"
                title="Signature Immersions"
                align="left"
              />
            </div>
            <Link
              href="/experiences"
              className="px-8 py-3 bg-primary text-white text-sm font-bold uppercase tracking-widest rounded-full transition-all hover:shadow-xl hover:-translate-y-1"
              style={{ color: "white" }}
            >
              View All Journeys
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-soft transition-all hover:shadow-hover">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <Image 
                    src="/images/Comprehensive hill station tour.jpg" 
                    alt="The Mist & The Monsoon" 
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                </div>
                <div className="p-8">
                   <h3 className="text-2xl font-serif mb-4">The Mist & The Monsoon</h3>
                   <p className="text-muted-foreground mb-6">A sensory journey through the rain-kissed highlands of Munnar and the tea-drapery of the Western Ghats.</p>
                   <span className="text-primary font-bold tracking-widest text-xs uppercase">8 Days / 7 Nights</span>
                </div>
             </div>
             <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-soft transition-all hover:shadow-hover">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <Image 
                    src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop" 
                    alt="Houseboat" 
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                </div>
                <div className="p-8">
                   <h3 className="text-2xl font-serif mb-4">Slow Waters of Alleppey</h3>
                   <p className="text-muted-foreground mb-6">Experience the rhythm of life on the backwaters from a boutique, hand-crafted wooden houseboat.</p>
                   <span className="text-primary font-bold tracking-widest text-xs uppercase">5 Days / 4 Nights</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials (Soulful Focus) */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl relative">
          <div className="absolute top-0 right-0 opacity-5 -translate-y-1/2 translate-x-1/4 select-none">
             <span className="text-[20rem] font-serif leading-none">&ldquo;</span>
          </div>
          <SectionTitle
            tag="Traveler Whispers"
            title="Stories Shared"
            align="center"
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final Invitation */}
      <section className="py-32 px-6 text-center relative overflow-hidden" style={{ backgroundColor: "var(--color-primary)" }}>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
        <div className="mx-auto max-w-3xl relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl font-medium text-white leading-tight">
            Begin Your Soulful Story
          </h2>
          <p className="mt-8 text-xl font-light text-white/80 max-w-xl mx-auto leading-relaxed">
            Speak to a curator. Let us craft an itinerary that breathes at your pace.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/contact"
              className="px-12 py-5 bg-white text-primary text-sm uppercase tracking-widest font-bold rounded-full transition-all hover:shadow-2xl hover:scale-105"
            >
              Send an Inquiry
            </Link>
            <Link
              href="/destinations"
              className="px-12 py-5 border border-white/30 text-white text-sm uppercase tracking-widest font-bold rounded-full transition-all hover:bg-white/10"
              style={{ color: "white" }}
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
