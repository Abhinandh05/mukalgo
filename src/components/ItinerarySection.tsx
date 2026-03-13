"use client";

import { useState } from "react";
import { itineraries } from "@/constants/itineraries";
import { experiences } from "@/constants/experiences";
import PackageCard, { PackageCardSkeleton } from "@/components/PackageCard";
import SectionTitle from "@/components/SectionTitle";

type Filter = "all" | "short" | "mid" | "long";

const filters: { label: string; value: Filter }[] = [
  { label: "All Packages", value: "all" },
  { label: "Short (≤6 Days)", value: "short" },
  { label: "Mid (7–12 Days)", value: "mid" },
  { label: "Long (13+ Days)", value: "long" },
];

export default function ItinerarySection() {
  const [active, setActive] = useState<Filter>("all");
  const [isLoading, setIsLoading] = useState(false);

  const handleFilterChange = (value: Filter) => {
    if (value === active) return;
    setIsLoading(true);
    setActive(value);
    
    // Simulate a brief loading period to show skeletons and handle image downloads
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const visibleItineraries =
    active === "all"
      ? itineraries
      : itineraries.filter((it) => it.category === active);

  return (
    <section
      id="itineraries"
      className="py-24 px-6"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          tag="9 Curated Plans"
          title="Our Tour Packages"
          subtitle="From intimate 4-day escapes to epic 17-day grand tours — every itinerary is fully customisable to match your pace and interests."
          align="center"
        />

        {/* Filter Tabs — pill style */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => handleFilterChange(f.value)}
              className="px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-300"
              style={{
                backgroundColor: active === f.value ? "var(--color-primary)" : "transparent",
                color: active === f.value ? "#ffffff" : "var(--color-muted)",
                border: `1px solid ${active === f.value ? "var(--color-primary)" : "var(--color-border)"}`,
                borderRadius: "999px",
                transform: active === f.value ? "scale(1.05)" : "scale(1)",
                boxShadow: active === f.value ? "0 4px 15px rgba(14,165,164,0.2)" : "none",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Package Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Show skeletons while loading
            Array.from({ length: 3 }).map((_, idx) => (
              <PackageCardSkeleton key={idx} />
            ))
          ) : (
            visibleItineraries.map((itinerary) => {
              const experience = experiences.find((ex) => ex.id === itinerary.id);
              if (!experience) return null;
              return (
                <div key={itinerary.id} className="animate-fade-in h-full">
                  <PackageCard experience={experience} />
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

