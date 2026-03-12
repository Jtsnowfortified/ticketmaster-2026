"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { getEventById, EVENTS } from "@/lib/events";
import { EventCard } from "@/components/EventCard";
import { useTheme } from "@/lib/ThemeContext";

// Dynamic import to avoid SSR issues with styled-components
const Ticket2026View = dynamic(
  () => import("@/components/Ticket2026View"),
  { ssr: false }
);

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isDark } = useTheme();
  const event = getEventById(params.id as string);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2
          className="text-2xl font-bold mb-3"
          style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
        >
          Event not found
        </h2>
        <p
          className="mb-6"
          style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
        >
          This event may have been removed or the link is incorrect.
        </p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-2.5 rounded-full text-white font-semibold text-sm"
          style={{ backgroundColor: "#026CDF" }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Get related events (same category, excluding current)
  const related = EVENTS.filter(
    (e) => e.category === event.category && e.id !== event.id
  ).slice(0, 3);

  return (
    <div>
      {/* Back button */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-4"
        style={{ backgroundColor: isDark ? "#0F0F1A" : "#F5F7FA" }}
      >
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-medium mb-2 transition-colors"
          style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      </div>

      {/* Event detail / ticket view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-8 max-w-7xl mx-auto lg:px-6">
        {/* Left: Ticket view */}
        <div className="lg:col-span-2">
          <Ticket2026View ticketData={event} />
        </div>

        {/* Right: Event info sidebar (desktop) */}
        <div className="hidden lg:block pt-4">
          <div
            className="sticky top-20 rounded-xl p-6"
            style={{
              backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
              border: `1px solid ${isDark ? "#374151" : "#E5E7EB"}`,
            }}
          >
            <h3
              className="text-lg font-bold mb-4"
              style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
            >
              Event Info
            </h3>

            <div className="space-y-4 text-sm">
              <InfoRow isDark={isDark} label="Date" value={event.date} />
              <InfoRow isDark={isDark} label="Time" value={event.time} />
              <InfoRow isDark={isDark} label="Venue" value={event.venue} />
              <InfoRow isDark={isDark} label="City" value={event.city} />
              <InfoRow isDark={isDark} label="Price Range" value={event.priceRange} />
            </div>

            <div
              className="mt-5 pt-5 text-sm"
              style={{
                borderTop: `1px solid ${isDark ? "#374151" : "#E5E7EB"}`,
                color: isDark ? "#D1D5DB" : "#4B5563",
              }}
            >
              <p>{event.description}</p>
            </div>

            <button
              className="w-full mt-5 py-3 rounded-xl text-white font-semibold text-sm transition-colors hover:opacity-90"
              style={{ backgroundColor: "#026CDF" }}
            >
              Buy Tickets
            </button>
          </div>
        </div>
      </div>

      {/* Related events */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h3
            className="text-lg font-bold mb-5"
            style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
          >
            More {event.category === "concerts" ? "Concerts" : "Events"} You
            Might Like
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function InfoRow({
  isDark,
  label,
  value,
}: {
  isDark: boolean;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div
        className="text-xs uppercase tracking-wide font-semibold mb-0.5"
        style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
      >
        {label}
      </div>
      <div style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}>{value}</div>
    </div>
  );
}
