"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/lib/ThemeContext";

export function SiteFooter() {
  const { isDark } = useTheme();

  return (
    <footer
      className="border-t mt-12 transition-colors"
      style={{
        backgroundColor: isDark ? "#1A1A2E" : "#01285E",
        borderColor: isDark ? "#374151" : "transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="text-white font-semibold mb-3">Discover</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {["Concerts", "Sports", "Theater", "Festivals"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/search?category=${item.toLowerCase()}`}
                    className="text-white/60 hover:text-white no-underline transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {["Help Center", "My Account", "Contact Us", "Accessibility"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-white/60 cursor-default">{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {["About", "Careers", "Press", "Developers"].map((item) => (
                <li key={item}>
                  <span className="text-white/60 cursor-default">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {["Facebook", "Twitter / X", "Instagram", "YouTube"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-white/60 cursor-default">{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded flex items-center justify-center font-extrabold text-xs"
              style={{ backgroundColor: "#E60000", color: "#fff" }}
            >
              TM
            </div>
            <span className="text-white/80 text-sm font-semibold">
              ticketmaster
            </span>
          </div>
          <p className="text-white/40 text-xs">
            &copy; 2026 Ticketmaster. A Live Nation company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
