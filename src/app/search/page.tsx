"use client";

import React, { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { EventCard } from "@/components/EventCard";
import { useTheme } from "@/lib/ThemeContext";
import { searchEvents, getEventsByCategory, EVENTS, CATEGORIES } from "@/lib/events";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const { isDark } = useTheme();

  const results = useMemo(() => {
    if (query) return searchEvents(query);
    if (category) return getEventsByCategory(category);
    return EVENTS;
  }, [query, category]);

  const heading = query
    ? `Results for "${query}"`
    : category
    ? CATEGORIES.find((c) => c.key === category)?.label || "Events"
    : "All Events";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1
        className="text-2xl sm:text-3xl font-bold mb-2"
        style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
      >
        {heading}
      </h1>
      <p
        className="text-sm mb-8"
        style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
      >
        {results.length} event{results.length !== 1 ? "s" : ""} found
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {results.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <div className="text-5xl mb-4">🎵</div>
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
          >
            No events found
          </h2>
          <p style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}>
            Try a different search term or browse our categories.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center">
          <p className="text-gray-500">Loading results...</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
