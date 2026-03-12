"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/lib/ThemeContext";
import type { EventData } from "@/lib/events";

export function EventCard({ event }: { event: EventData }) {
  const { isDark } = useTheme();

  return (
    <Link href={`/event/${event.id}`} className="group no-underline block">
      <div
        className="rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        style={{
          backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
          border: `1px solid ${isDark ? "#374151" : "#E5E7EB"}`,
        }}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={event.image}
            alt={event.eventName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Category badge */}
          <span
            className="absolute top-3 left-3 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{ backgroundColor: event.brandColor }}
          >
            {event.category}
          </span>

          {/* Price */}
          <span className="absolute bottom-3 right-3 text-white text-sm font-semibold bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-lg">
            {event.priceRange}
          </span>
        </div>

        {/* Details */}
        <div className="p-4">
          <h3
            className="font-bold text-base mb-1 line-clamp-1"
            style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
          >
            {event.eventName}
          </h3>
          <p
            className="text-sm mb-2"
            style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
          >
            {event.date} &middot; {event.time}
          </p>
          <div className="flex items-center gap-1.5">
            <svg
              width="14"
              height="14"
              fill="none"
              stroke={isDark ? "#9CA3AF" : "#6B7280"}
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span
              className="text-xs"
              style={{ color: isDark ? "#9CA3AF" : "#6B7280" }}
            >
              {event.venue} &middot; {event.city}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
