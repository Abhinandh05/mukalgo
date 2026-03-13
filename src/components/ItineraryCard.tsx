"use client";

import { useState } from "react";
import type { Itinerary } from "@/constants/itineraries";

interface ItineraryCardProps {
  itinerary: Itinerary;
}

export default function ItineraryCard({ itinerary }: ItineraryCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="overflow-hidden transition-all duration-300"
      style={{
        borderRadius: "var(--radius-card)",
        border: `1px solid ${open ? "var(--color-primary)" : "var(--color-border)"}`,
        boxShadow: open ? "0 4px 20px rgba(14,165,164,0.12)" : "var(--shadow-card)",
      }}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group transition-colors duration-200"
        style={{
          backgroundColor: open ? "var(--color-primary)" : "var(--color-bg)",
        }}
      >
        <div>
          <span
            className="block text-xs font-bold uppercase tracking-[0.2em] mb-1"
            style={{ color: open ? "rgba(255,255,255,0.8)" : "var(--color-primary)" }}
          >
            {itinerary.duration}
          </span>
          <h3
            className="font-[family-name:var(--font-poppins)] text-lg font-bold"
            style={{ color: open ? "#ffffff" : "var(--color-fg)" }}
          >
            {itinerary.name}
          </h3>
        </div>
        <span
          className="text-2xl font-light shrink-0 ml-4 transition-transform duration-300"
          style={{
            color: open ? "#ffffff" : "var(--color-primary)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>

      {/* Expanded day-by-day plan */}
      {open && (
        <div
          className="px-6 pb-6 pt-4 space-y-4 animate-fade-in"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          {itinerary.itineraryDays.map((day) => (
            <ItineraryDay key={day.day} day={day.day} title={day.title} description={day.description} />
          ))}
        </div>
      )}
    </div>
  );
}

interface ItineraryDayProps {
  day: number;
  title: string;
  description: string;
}

function ItineraryDay({ day, title, description }: ItineraryDayProps) {
  return (
    <div className="flex gap-4">
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
        style={{ backgroundColor: "var(--color-primary)", color: "#ffffff" }}
      >
        {day}
      </div>
      <div>
        <p className="font-semibold text-sm font-[family-name:var(--font-poppins)]" style={{ color: "var(--color-fg)" }}>
          {title}
        </p>
        <p className="text-sm leading-relaxed mt-1" style={{ color: "var(--color-muted)" }}>
          {description}
        </p>
      </div>
    </div>
  );
}
