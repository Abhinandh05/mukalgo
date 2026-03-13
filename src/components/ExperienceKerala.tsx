import React from 'react';
import { Home, Flower2, Map, Key } from 'lucide-react';
import Image from 'next/image';

const highlights = [
  {
    icon: <Home className="w-8 h-8 text-white" />,
    title: "Village Life Immersion",
    bgImage: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=800",
    description: "Connect with the authentic rhythms of rural Kerala."
  },
  {
    icon: <Flower2 className="w-8 h-8 text-white" />,
    title: "Ayurveda Retreats",
    bgImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    description: "Ancient healing traditions for modern rejuvenation."
  },
  {
    icon: <Map className="w-8 h-8 text-white" />,
    title: "Heritage Walks",
    bgImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800",
    description: "Walk through history in the narrow lanes of Fort Kochi."
  },
  {
    icon: <Key className="w-8 h-8 text-white" />,
    title: "Signature Curated Stays",
    bgImage: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&q=80&w=800",
    description: "Boutique villas and heritage homes picked by experts."
  }
];

const ExperienceKerala = () => {
  return (
    <section className="py-24 px-6 bg-[#0ea5a4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white uppercase">
              CURATED MOMENTS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-(family-name:--font-poppins)">
            Experience Kerala Differently
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg font-light leading-relaxed">
            We prioritize human connection and natural immersion over checklist sightseeing.
          </p>
          <div className="w-20 h-1 bg-white mx-auto rounded-full opacity-30" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative h-[400px] rounded-[24px] overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <Image 
                  src={item.bgImage} 
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-end">
                <div className="mb-4 transform transition-all duration-500 group-hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-(family-name:--font-poppins)">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {item.description}
                  </p>
                </div>
                
                {/* Visual Accent */}
                <div className="w-0 h-0.5 bg-white transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceKerala;
