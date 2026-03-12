"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "@/lib/ThemeContext";

export function SiteNavbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b transition-colors"
      style={{
        backgroundColor: isDark ? "#1A1A2E" : "#026CDF",
        borderColor: isDark ? "#374151" : "rgba(255,255,255,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm"
              style={{ backgroundColor: "#E60000", color: "#fff" }}
            >
              TM
            </div>
            <span className="text-white font-bold text-lg hidden sm:inline">
              ticketmaster
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {["Concerts", "Sports", "Theater", "Comedy", "Festivals"].map(
              (cat) => (
                <Link
                  key={cat}
                  href={`/search?category=${cat.toLowerCase()}`}
                  className="text-white/80 hover:text-white text-sm font-medium no-underline transition-colors"
                >
                  {cat}
                </Link>
              )
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="text-white/80 hover:text-white p-2 rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-2"
              aria-label="Menu"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
          <div className="px-4 py-3 space-y-2">
            {["Concerts", "Sports", "Theater", "Comedy", "Festivals"].map(
              (cat) => (
                <Link
                  key={cat}
                  href={`/search?category=${cat.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="block text-white/80 hover:text-white py-2 text-sm font-medium no-underline"
                >
                  {cat}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
