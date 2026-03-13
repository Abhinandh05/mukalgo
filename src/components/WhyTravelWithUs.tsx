import React from 'react';
import { Car, Plane, Heart, Palette, Home, MessageSquare } from 'lucide-react';

const features = [
  {
    icon: <Car className="w-6 h-6" />,
    title: "Chauffeur Support",
    label: "Transportation",
    description: "Premium vehicles with English-speaking local drivers for seamless, comfortable road journeys.",
    color: "#0ea5a4"
  },
  {
    icon: <Plane className="w-6 h-6" />,
    title: "Airport Greetings",
    label: "Concierge",
    description: "Personal representatives at arrival gates to ensure your transition into Kerala is effortless.",
    color: "#0ea5a4"
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Romantic Curation",
    label: "Honeymoon",
    description: "Private dinners, treehouses, and secluded cruises designed for intimate connection.",
    color: "#0ea5a4"
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Cultural Depth",
    label: "Immersion",
    description: "Shared meals and private art performances that reveal the authentic soul of local traditions.",
    color: "#0ea5a4"
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: "Long-Stay Base",
    label: "Digital Nomad",
    description: "Serviced villas with high-speed internet and logistics for extended, productive stays.",
    color: "#0ea5a4"
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "24/7 Assistance",
    label: "Support",
    description: "A heartbeat away via WhatsApp to handle emergencies or tailor your plans in real-time.",
    color: "#0ea5a4"
  }
];

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  label: string;
  description: string;
}

const FeatureCard = ({ icon, title, label, description }: FeatureCardProps) => (
  <div className="group relative flex flex-col h-full p-8 transition-all duration-700 bg-[#0A0A0A] border border-white/5 rounded-[32px] overflow-hidden hover:border-[#0ea5a4]/30 hover:shadow-[0_0_50px_-12px_rgba(14,165,164,0.3)]">
    {/* Dynamic Background Glow */}
    <div className="absolute inset-0 bg-linear-to-br from-[#0ea5a4]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    
    {/* Animated Orbit Glow */}
    <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-[#0ea5a4]/10 rounded-full blur-[80px] group-hover:bg-[#0ea5a4]/20 transition-all duration-700" />

    <div className="relative z-10 flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#0ea5a4] group-hover:bg-[#0ea5a4] group-hover:text-white group-hover:scale-110 transition-all duration-500">
          {icon}
        </div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase group-hover:text-[#0ea5a4]/70 transition-colors">
          {label}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-white mb-4 font-(family-name:--font-poppins) tracking-tight uppercase group-hover:translate-x-1 transition-transform">
        {title}
      </h3>

      <p className="text-gray-400 text-[15px] leading-relaxed font-light group-hover:text-gray-300 transition-colors">
        {description}
      </p>

      <div className="mt-auto pt-8 flex items-center gap-2 text-[#0ea5a4] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
        <span className="text-[11px] font-bold uppercase tracking-widest">Discover</span>
        <div className="h-px w-8 bg-[#0ea5a4]" />
      </div>
    </div>
  </div>
);

const WhyTravelWithUs = () => {
  return (
    <section className="py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Cinematic Background Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#0ea5a4]/5 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#0ea5a4]/5 rounded-full blur-[160px] animate-pulse" style={{ animationDelay: '3s' }} />
        
        {/* Fine Noise Texture */}
        <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#0ea5a4]" />
              <span className="text-[11px] font-black tracking-[0.3em] text-[#0ea5a4] uppercase">
                The MukalGo Difference
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white font-(family-name:--font-poppins) leading-[1.05] tracking-tighter">
              PRECISION <br />
              <span className="text-transparent border-t-0 bg-clip-text bg-linear-to-r from-[#0ea5a4] to-[#0ea5a4]/40">CRAFTED</span> TRAVEL
            </h2>
          </div>
          
          <div className="lg:max-w-md pb-4">
            <p className="text-xl text-gray-400 font-light leading-relaxed">
              We eliminate the friction of travel through meticulous planning and a pervasive obsession with detail.
            </p>
          </div>
        </div>

        {/* Bento-style Grid Arrangement */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className={`${idx === 0 || idx === 5 ? 'lg:col-span-1' : ''} h-full`}>
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyTravelWithUs;


