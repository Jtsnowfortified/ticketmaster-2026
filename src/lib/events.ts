export interface EventData {
  id: string;
  eventName: string;
  artist: string;
  venue: string;
  city: string;
  date: string;
  time: string;
  image: string;
  artistLogo: string;
  brandColor: string;
  category: "concerts" | "sports" | "theater" | "comedy" | "festivals";
  priceRange: string;
  seat: string;
  barcodeUrl: string;
  bagPolicy: string;
  parking: string;
  accessibility: string;
  description: string;
  isFeatured: boolean;
}

export const EVENTS: EventData[] = [
  {
    id: "1",
    eventName: "SZA — LANA World Tour",
    artist: "SZA",
    venue: "SoFi Stadium",
    city: "Los Angeles, CA",
    date: "Sat, Jun 14, 2026",
    time: "7:30 PM",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80",
    brandColor: "#6B21A8",
    category: "concerts",
    priceRange: "$89 — $450",
    seat: "Section 112, Row 8, Seat 14",
    barcodeUrl: "",
    bagPolicy: "Clear bags only, max 12\" x 6\" x 12\"",
    parking: "Lots open 3 hours before showtime",
    accessibility: "ADA seating available — contact venue",
    description: "SZA brings her critically acclaimed LANA World Tour to SoFi Stadium for one unforgettable night.",
    isFeatured: true,
  },
  {
    id: "2",
    eventName: "Lakers vs Celtics",
    artist: "Los Angeles Lakers",
    venue: "Crypto.com Arena",
    city: "Los Angeles, CA",
    date: "Fri, Mar 20, 2026",
    time: "7:00 PM",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1504450758481-7338bbe75c8e?w=100&q=80",
    brandColor: "#552583",
    category: "sports",
    priceRange: "$120 — $2,500",
    seat: "Section 301, Row 2, Seat 5",
    barcodeUrl: "",
    bagPolicy: "No bags larger than 14\" x 14\" x 6\"",
    parking: "Pre-paid parking available",
    accessibility: "Wheelchair accessible seating on all levels",
    description: "The rivalry continues — Lakers host the Celtics in a marquee NBA regular-season matchup.",
    isFeatured: true,
  },
  {
    id: "3",
    eventName: "Kendrick Lamar — GNX Tour",
    artist: "Kendrick Lamar",
    venue: "Madison Square Garden",
    city: "New York, NY",
    date: "Sat, Apr 18, 2026",
    time: "8:00 PM",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80",
    brandColor: "#DC2626",
    category: "concerts",
    priceRange: "$95 — $600",
    seat: "Floor GA, Row 3",
    barcodeUrl: "",
    bagPolicy: "Small clutch bags only",
    parking: "Nearby garages available",
    accessibility: "ADA companion seats available",
    description: "Kendrick Lamar performs live at The Garden on his GNX Tour.",
    isFeatured: true,
  },
  {
    id: "4",
    eventName: "Hamilton",
    artist: "Hamilton Cast",
    venue: "Richard Rodgers Theatre",
    city: "New York, NY",
    date: "Wed, May 6, 2026",
    time: "7:00 PM",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=100&q=80",
    brandColor: "#78350F",
    category: "theater",
    priceRange: "$199 — $849",
    seat: "Orchestra, Row G, Seat 108",
    barcodeUrl: "",
    bagPolicy: "Small personal bags only",
    parking: "Street parking and garages nearby",
    accessibility: "Assistive listening devices available",
    description: "The Pulitzer Prize-winning musical that changed Broadway forever.",
    isFeatured: false,
  },
  {
    id: "5",
    eventName: "Coachella 2026 — Weekend 1",
    artist: "Various Artists",
    venue: "Empire Polo Club",
    city: "Indio, CA",
    date: "Fri–Sun, Apr 10–12, 2026",
    time: "Gates at 12:00 PM",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&q=80",
    brandColor: "#F59E0B",
    category: "festivals",
    priceRange: "$549 — $1,199",
    seat: "General Admission",
    barcodeUrl: "",
    bagPolicy: "No large backpacks, hydration packs allowed",
    parking: "Shuttle service available",
    accessibility: "ADA viewing areas at all stages",
    description: "The world's most iconic music festival returns to the desert.",
    isFeatured: true,
  },
  {
    id: "6",
    eventName: "Trevor Noah — Live",
    artist: "Trevor Noah",
    venue: "The Chicago Theatre",
    city: "Chicago, IL",
    date: "Thu, Jul 9, 2026",
    time: "8:00 PM",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=100&q=80",
    brandColor: "#059669",
    category: "comedy",
    priceRange: "$65 — $195",
    seat: "Balcony, Row A, Seat 22",
    barcodeUrl: "",
    bagPolicy: "Small bags only",
    parking: "Valet and garage parking available",
    accessibility: "Wheelchair accessible",
    description: "Emmy-winning comedian Trevor Noah brings his latest stand-up tour to Chicago.",
    isFeatured: false,
  },
  {
    id: "7",
    eventName: "Taylor Swift — Eras Tour (Extended)",
    artist: "Taylor Swift",
    venue: "MetLife Stadium",
    city: "East Rutherford, NJ",
    date: "Sat, Aug 15, 2026",
    time: "6:30 PM",
    image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80",
    brandColor: "#9333EA",
    category: "concerts",
    priceRange: "$150 — $1,800",
    seat: "Section 134, Row 12, Seat 7",
    barcodeUrl: "",
    bagPolicy: "Clear bags only, max 12\" x 6\" x 12\"",
    parking: "Lots open 4 hours before show",
    accessibility: "ADA seating in all sections",
    description: "The record-breaking Eras Tour adds new dates — experience the show of a lifetime.",
    isFeatured: true,
  },
  {
    id: "8",
    eventName: "World Cup 2026 — Group Stage",
    artist: "FIFA",
    venue: "AT&T Stadium",
    city: "Dallas, TX",
    date: "Mon, Jun 22, 2026",
    time: "4:00 PM",
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80",
    artistLogo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&q=80",
    brandColor: "#1D4ED8",
    category: "sports",
    priceRange: "$75 — $500",
    seat: "Section 215, Row 10, Seat 3",
    barcodeUrl: "",
    bagPolicy: "FIFA clear bag policy enforced",
    parking: "Remote parking with shuttle service",
    accessibility: "Full ADA compliance",
    description: "Experience the FIFA World Cup 2026 live — the first 48-team tournament across North America.",
    isFeatured: true,
  },
];

export function getEventById(id: string): EventData | undefined {
  return EVENTS.find((e) => e.id === id);
}

export function searchEvents(query: string): EventData[] {
  const q = query.toLowerCase();
  return EVENTS.filter(
    (e) =>
      e.eventName.toLowerCase().includes(q) ||
      e.artist.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
  );
}

export function getEventsByCategory(category: string): EventData[] {
  if (category === "all") return EVENTS;
  return EVENTS.filter((e) => e.category === category);
}

export function getFeaturedEvents(): EventData[] {
  return EVENTS.filter((e) => e.isFeatured);
}

export const CATEGORIES = [
  { key: "all", label: "All Events" },
  { key: "concerts", label: "Concerts" },
  { key: "sports", label: "Sports" },
  { key: "theater", label: "Theater & Arts" },
  { key: "comedy", label: "Comedy" },
  { key: "festivals", label: "Festivals" },
] as const;
