import type { Metadata } from "next";
import SignatureSection from "@/components/SignatureSection";
import { destinations } from "@/constants/destinations";
import { destinationImages } from "@/constants/destinationImages";

export const metadata: Metadata = {
    title: "Destinations",
    description: "Discover the beautiful regions of Kerala we cover in our journeys.",
};

export default function DestinationsPage() {
    return (
        <>
            <section className="py-24 px-6 relative overflow-hidden min-h-screen" style={{ backgroundColor: "var(--color-bg)" }}>
                {/* Immersive Background Effects */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                     style={{ backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl border-x border-black/5 dark:border-white/5 pointer-events-none"></div>

                <div className="mx-auto max-w-7xl relative z-10">
                    {/* Centered Cinematic Header */}
                    <div className="text-center mb-24 relative">
                        <div className="inline-block px-4 py-1 rounded-full border border-[#0EA5A4]/30 bg-[#0EA5A4]/5 text-[10px] font-black uppercase tracking-[0.4em] mb-6 text-[#0EA5A4]">
                            The Map
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter font-(family-name:--font-poppins) leading-tight">
                            <span className="block" style={{ color: "var(--color-fg)" }}>Destinations</span>
                            <span className="bg-linear-to-r from-[#0EA5A4] via-[#22D3EE] to-[#0EA5A4] bg-clip-text text-transparent">We Love</span>
                        </h1>
                        <p className="max-w-xl mx-auto text-base md:text-lg leading-relaxed opacity-60" style={{ color: "var(--color-fg)" }}>
                            From mist-covered tea hills down to serene backwaters and coastal cliffs, 
                            explore the diverse landscapes of our home.
                        </p>
                        
                        {/* Decorative Scanning line */}
                        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-1 bg-linear-to-r from-transparent via-[#0EA5A4] to-transparent"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {destinations.map((dest) => {
                            const imgKey = dest.name.split(' (')[0];
                            const images = destinationImages[imgKey] || [{ src: "/images/Cochin (Kochi).jpg", alt: dest.name }];
                            const displayImage = images[0];

                            return (
                                <div
                                    key={dest.id}
                                    className="group relative h-[600px] overflow-hidden rounded-[2.5rem] border border-black/10 dark:border-white/10 transition-all duration-700 hover:border-[#0EA5A4]/50"
                                >
                                    {/* Immersive Background Image */}
                                    <img 
                                        src={displayImage.src} 
                                        alt={displayImage.alt}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    
                                    {/* Dynamic Overlays */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-[#0EA5A4]/30 transition-all duration-500 rounded-[2.5rem]"></div>

                                    {/* Floating Content Panel */}
                                    <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end min-h-[50%] transition-transform duration-500 translate-y-24 group-hover:translate-y-0">
                                        <div className="backdrop-blur-2xl bg-black/40 border border-white/10 rounded-3xl p-6 transform transition-all duration-500 translate-y-12 group-hover:translate-y-0 shadow-2xl">
                                            
                                            {/* Meta Info */}
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-[#22D3EE] drop-shadow-md">
                                                    {dest.bestTime}
                                                </span>
                                                <div className="w-8 h-px bg-white/20"></div>
                                            </div>

                                            <h3 className="text-3xl font-black text-white mb-4 font-(family-name:--font-poppins) leading-tight">
                                                {dest.name}
                                            </h3>

                                            {/* Expandable Content */}
                                            <div className="overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-96 opacity-0 group-hover:opacity-100">
                                                <p className="text-sm text-white/70 leading-relaxed mb-6">
                                                    {dest.overview}
                                                </p>

                                                <div className="pt-4 border-t border-white/10">
                                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0EA5A4] mb-4">Core Highlights</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {dest.highlights.map((h) => (
                                                            <span key={h} className="text-[10px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 whitespace-nowrap">
                                                                {h}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Hover indicator for user */}
                                            <div className="mt-4 flex justify-center group-hover:hidden transition-opacity duration-300">
                                                <div className="w-1 h-1 rounded-full bg-[#0EA5A4] animate-pulse shadow-[0_0_8px_#0EA5A4]"></div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Glow effect */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#0EA5A4]/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <SignatureSection
                heading="Which Destination Calls You?"
                subtext="Share your preferences, and we will weave them into a seamless journey across Kerala."
            />
        </>
    );
}
