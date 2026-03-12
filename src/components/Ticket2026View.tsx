"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import type { EventData } from "@/lib/events";

interface Ticket2026ViewProps {
  ticketData: Partial<EventData>;
}

const Ticket2026View: React.FC<Ticket2026ViewProps> = ({ ticketData = {} }) => {
  const [showBarcode, setShowBarcode] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <TicketWrapper $isDark={isDark}>
      {/* 2026 Branding Header — mobile ticket redesign style */}
      <BrandBanner $color={ticketData.brandColor || "#E60000"}>
        <BrandLogo
          src={ticketData.artistLogo || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80"}
          alt={ticketData.artist || "Artist"}
        />
        <BrandTitle>{ticketData.eventName || "Event Name"}</BrandTitle>
        <BrandSubtitle>
          {ticketData.date} &middot; {ticketData.time}
        </BrandSubtitle>
      </BrandBanner>

      {/* Content area */}
      {showBarcode ? (
        <TicketBarcode ticketData={ticketData} isDark={isDark} />
      ) : (
        <TicketDetails ticketData={ticketData} isDark={isDark} />
      )}

      {/* Sticky Action Bar — 2026 official secure entry style */}
      <StickyBar $isDark={isDark}>
        <ActionButton
          $primary
          onClick={() => setShowBarcode(!showBarcode)}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {showBarcode ? (
              <path strokeLinecap="round" d="M15 19l-7-7 7-7" />
            ) : (
              <path strokeLinecap="round" d="M15 5h2a2 2 0 012 2v10a2 2 0 01-2 2h-2M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h2M12 3v18" />
            )}
          </svg>
          {showBarcode ? "Details" : "View Ticket"}
        </ActionButton>
        <ActionButton>
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M8 7h12m0 0l-4-4m4 4l-4 4M16 17H4m0 0l4-4m-4 4l4 4" />
          </svg>
          Transfer
        </ActionButton>
        <ActionButton>
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 8v2" />
          </svg>
          Sell
        </ActionButton>
      </StickyBar>
    </TicketWrapper>
  );
};

/* --- Sub-components --- */

function TicketDetails({
  ticketData,
  isDark,
}: {
  ticketData: Partial<EventData>;
  isDark: boolean;
}) {
  const infoPanels = [
    {
      icon: "🎟️",
      title: "Your Seat",
      value: ticketData.seat || "Section A12, Row 5, Seat 8",
    },
    {
      icon: "🎒",
      title: "Bag Policy",
      value: ticketData.bagPolicy || "No large bags allowed",
    },
    {
      icon: "🅿️",
      title: "Parking",
      value: ticketData.parking || "Available on site",
    },
    {
      icon: "♿",
      title: "Accessibility",
      value: ticketData.accessibility || "Wheelchair accessible",
    },
  ];

  return (
    <DetailsContainer>
      {/* Event image */}
      <EventImage
        src={ticketData.image || "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80"}
        alt={ticketData.eventName || "Event"}
      />

      {/* Venue info */}
      <VenueRow $isDark={isDark}>
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>
          {ticketData.venue || "Venue"} &middot; {ticketData.city || "City"}
        </span>
      </VenueRow>

      {/* Info cards */}
      {infoPanels.map((panel) => (
        <InfoCard key={panel.title} $isDark={isDark}>
          <span className="text-xl">{panel.icon}</span>
          <div>
            <InfoLabel $isDark={isDark}>{panel.title}</InfoLabel>
            <InfoValue $isDark={isDark}>{panel.value}</InfoValue>
          </div>
        </InfoCard>
      ))}

      {/* Secure entry badge */}
      <SecureEntryBadge $isDark={isDark}>
        <svg width="16" height="16" fill="none" stroke="#10B981" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span>Secure Entry &middot; Powered by Ticketmaster 2026 SDK</span>
      </SecureEntryBadge>
    </DetailsContainer>
  );
}

function TicketBarcode({
  ticketData,
  isDark,
}: {
  ticketData: Partial<EventData>;
  isDark: boolean;
}) {
  return (
    <BarcodeContainer>
      <BarcodeCard $isDark={isDark}>
        <BarcodeLabel>MOBILE ENTRY</BarcodeLabel>
        <BarcodeImageWrapper>
          {/* SVG barcode simulation */}
          <svg viewBox="0 0 300 100" width="280" height="90">
            {Array.from({ length: 60 }).map((_, i) => (
              <rect
                key={i}
                x={i * 5}
                y="0"
                width={Math.random() > 0.5 ? 3 : 1.5}
                height="100"
                fill={isDark ? "#E5E7EB" : "#1A1A2E"}
              />
            ))}
          </svg>
          <LiveLight />
        </BarcodeImageWrapper>
        <SeatText $isDark={isDark}>
          {ticketData.seat || "Section A12, Row 5, Seat 8"}
        </SeatText>
        <TimestampText>
          Refreshes automatically &middot; Do not screenshot
        </TimestampText>
      </BarcodeCard>

      <SecureEntryBadge $isDark={isDark}>
        <svg width="16" height="16" fill="none" stroke="#10B981" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span>Verified Secure Entry &middot; SafeTix&trade; Technology</span>
      </SecureEntryBadge>
    </BarcodeContainer>
  );
}

/* --- Styled Components --- */

const TicketWrapper = styled.div<{ $isDark: boolean }>`
  min-height: 100vh;
  padding-bottom: 100px;
  background: ${(p) => (p.$isDark ? "#0F0F1A" : "#F5F7FA")};
`;

const BrandBanner = styled.div<{ $color: string }>`
  background: linear-gradient(135deg, ${(p) => p.$color}, ${(p) => p.$color}DD);
  padding: 28px 20px;
  text-align: center;
  color: white;
`;

const BrandLogo = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 10px;
  display: block;
  border: 2px solid rgba(255, 255, 255, 0.3);
`;

const BrandTitle = styled.h2`
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

const BrandSubtitle = styled.p`
  margin: 6px 0 0;
  font-size: 14px;
  opacity: 0.85;
`;

const DetailsContainer = styled.div`
  padding: 16px;
  max-width: 600px;
  margin: 0 auto;
`;

const EventImage = styled.img`
  width: 100%;
  border-radius: 12px;
  margin-bottom: 16px;
  aspect-ratio: 16/10;
  object-fit: cover;
`;

const VenueRow = styled.div<{ $isDark: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  color: ${(p) => (p.$isDark ? "#9CA3AF" : "#6B7280")};
`;

const InfoCard = styled.div<{ $isDark: boolean }>`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  margin-bottom: 10px;
  border-radius: 12px;
  background: ${(p) => (p.$isDark ? "#1F2937" : "#FFFFFF")};
  border: 1px solid ${(p) => (p.$isDark ? "#374151" : "#E5E7EB")};
`;

const InfoLabel = styled.div<{ $isDark: boolean }>`
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
  color: ${(p) => (p.$isDark ? "#9CA3AF" : "#6B7280")};
  margin-bottom: 2px;
`;

const InfoValue = styled.div<{ $isDark: boolean }>`
  font-size: 14px;
  font-weight: 500;
  color: ${(p) => (p.$isDark ? "#F9FAFB" : "#1A1A2E")};
`;

const SecureEntryBadge = styled.div<{ $isDark: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  margin-top: 20px;
  padding: 10px;
  border-radius: 8px;
  background: ${(p) => (p.$isDark ? "#064E3B22" : "#D1FAE522")};
  border: 1px solid ${(p) => (p.$isDark ? "#065F46" : "#A7F3D0")};
  font-size: 12px;
  color: #10b981;
  font-weight: 500;
`;

const BarcodeContainer = styled.div`
  padding: 24px 16px;
  max-width: 400px;
  margin: 0 auto;
`;

const BarcodeCard = styled.div<{ $isDark: boolean }>`
  text-align: center;
  padding: 32px 20px;
  border-radius: 16px;
  background: ${(p) => (p.$isDark ? "#1F2937" : "#FFFFFF")};
  border: 1px solid ${(p) => (p.$isDark ? "#374151" : "#E5E7EB")};
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
`;

const BarcodeLabel = styled.div`
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: #026cdf;
  margin-bottom: 20px;
`;

const BarcodeImageWrapper = styled.div`
  position: relative;
  display: inline-block;
  overflow: hidden;
  border-radius: 4px;
`;

const SeatText = styled.p<{ $isDark: boolean }>`
  font-size: 18px;
  font-weight: 700;
  margin: 20px 0 4px;
  color: ${(p) => (p.$isDark ? "#F9FAFB" : "#1A1A2E")};
`;

const TimestampText = styled.p`
  font-size: 12px;
  color: #9ca3af;
  margin: 0;
`;

const StickyBar = styled.div<{ $isDark: boolean }>`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: ${(p) => (p.$isDark ? "#1A1A2E" : "#FFFFFF")};
  padding: 12px 16px;
  padding-bottom: max(12px, env(safe-area-inset-bottom));
  display: flex;
  gap: 10px;
  box-shadow: 0 -2px 20px rgba(0, 0, 0, 0.12);
  z-index: 100;
  border-top: 1px solid ${(p) => (p.$isDark ? "#374151" : "#E5E7EB")};
`;

const ActionButton = styled.button<{ $primary?: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 8px;
  border-radius: 10px;
  border: none;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: ${(p) => (p.$primary ? "#026CDF" : "#F3F4F6")};
  color: ${(p) => (p.$primary ? "#FFFFFF" : "#374151")};

  &:hover {
    opacity: 0.9;
    transform: scale(0.98);
  }
`;

const LiveLight = styled.div`
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.7),
    transparent
  );
  animation: sweep 2s infinite;

  @keyframes sweep {
    0% {
      left: -100%;
    }
    100% {
      left: 200%;
    }
  }
`;

export default Ticket2026View;
