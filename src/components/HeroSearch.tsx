"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/lib/ThemeContext";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { isDark } = useTheme();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #0F0F1A 0%, #1A1A3E 50%, #0F0F1A 100%)"
          : "linear-gradient(135deg, #026CDF 0%, #01285E 50%, #026CDF 100%)",
      }}
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
          style={{ backgroundColor: "#E60000" }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-5"
          style={{ backgroundColor: "#00B4D8" }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight">
          Live starts here.
        </h1>
        <p className="text-white/70 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
          Discover concerts, sports, theater, and more — powered by the new 2026
          mobile-first secure entry experience.
        </p>

        <form
          onSubmit={handleSearch}
          className="max-w-xl mx-auto flex items-center rounded-full overflow-hidden shadow-2xl"
          style={{
            backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
          }}
        >
          <div className="flex-1 flex items-center pl-5 gap-2">
            <svg
              width="20"
              height="20"
              fill="none"
              stroke={isDark ? "#9CA3AF" : "#6B7280"}
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search artists, events, venues..."
              className="flex-1 bg-transparent border-none outline-none py-3.5 text-sm sm:text-base"
              style={{ color: isDark ? "#F9FAFB" : "#1A1A2E" }}
            />
          </div>
          <button
            type="submit"
            className="m-1.5 px-5 sm:px-7 py-2.5 rounded-full text-white font-semibold text-sm transition-colors hover:opacity-90"
            style={{ backgroundColor: "#026CDF" }}
          >
            Search
          </button>
        </form>

        {/* Quick links */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {["SZA", "World Cup 2026", "Taylor Swift", "Hamilton"].map((tag) => (
            <button
              key={tag}
              onClick={() => router.push(`/search?q=${encodeURIComponent(tag)}`)}
              className="text-white/60 hover:text-white text-xs sm:text-sm border border-white/20 hover:border-white/50 rounded-full px-3 py-1.5 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
