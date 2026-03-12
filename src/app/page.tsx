"use client";

import React, { useState } from "react";
import { HeroSearch } from "@/components/HeroSearch";
import { EventCard } from "@/components/EventCard";
import { useTheme } from "@/lib/ThemeContext";
import {
  EVENTS,
  CATEGORIES,
  getEventsByCategory,
  getFeaturedEvents,
} from "@/lib/events";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { isDark } = useTheme();

  const featured = getFeaturedEvents();
  const filtered = getEventsByCategory(activeCategory);

  return (
    <>
      <HeroSearch />

      {/* Featured section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-xl sm:text-2xl font-bold"
            style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
          >
            Featured Events
          </h2>
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{
              backgroundColor: isDark ? "#7C3AED22" : "#EDE9FE",
              color: "#7C3AED",
            }}
          >
            2026 Season
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Browse all section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <h2
          className="text-xl sm:text-2xl font-bold mb-5"
          style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
        >
          Browse Events
        </h2>

        {/* Category tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0"
              style={{
                backgroundColor:
                  activeCategory === cat.key
                    ? "#026CDF"
                    : isDark
                    ? "#1F2937"
                    : "#F3F4F6",
                color:
                  activeCategory === cat.key
                    ? "#FFFFFF"
                    : isDark
                    ? "#D1D5DB"
                    : "#4B5563",
                border: `1px solid ${
                  activeCategory === cat.key
                    ? "#026CDF"
                    : isDark
                    ? "#374151"
                    : "#E5E7EB"
                }`,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}>
              No events found in this category.
            </p>
          </div>
        )}
      </section>

      {/* Mobile-first promo banner */}
      <section
        className="mx-4 sm:mx-auto max-w-4xl mb-12 rounded-2xl p-8 sm:p-12 text-center"
        style={{
          background: isDark
            ? "linear-gradient(135deg, #1A1A3E, #0F0F1A)"
            : "linear-gradient(135deg, #026CDF, #01285E)",
        }}
      >
        <h3 className="text-white text-xl sm:text-2xl font-bold mb-3">
          The 2026 Mobile Ticket Experience
        </h3>
        <p className="text-white/70 text-sm sm:text-base mb-6 max-w-lg mx-auto">
          Secure entry with rotating SafeTix&trade; barcodes, real-time ticket
          transfer, and seamless integration with the Ignite SDK for third-party
          venue apps.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm">
          {[
            "Rotating Barcodes",
            "Secure Transfer",
            "Ignite SDK Ready",
            "ADA Compliant",
          ].map((feat) => (
            <span
              key={feat}
              className="bg-white/10 text-white/90 border border-white/20 rounded-full px-4 py-1.5 font-medium"
            >
              {feat}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
