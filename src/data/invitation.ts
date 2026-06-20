import {
  CalendarDays,
  Clock3,
  Heart,
  MapPin,
  Rocket,
  Sparkles,
  Stars,
} from "lucide-react";

export const wedding = {
  couple: "Romeo & Juliet",
  date: "August 8, 2026",
  dateTime: "Saturday, August 8, 2026 at 4:30 PM",
  since: "December 2022",
  venue: "The Celestial Observatory",
  location: "Moonlit Garden Deck, Verona Station",
  rsvpBy: "July 18, 2026",
};

export const missionStats = [
  {
    label: "Launch Date",
    value: wedding.date,
    icon: CalendarDays,
  },
  {
    label: "Boarding Time",
    value: "4:30 PM",
    icon: Clock3,
  },
  {
    label: "Coordinates",
    value: "Verona Station",
    icon: MapPin,
  },
  {
    label: "Orbiting Since",
    value: wedding.since,
    icon: Heart,
  },
];

export const storyTimeline = [
  {
    year: "Dec 2022",
    title: "First Signal",
    text: "Romeo and Juliet met, found an easy rhythm, and began the journey that brought them here.",
  },
  {
    year: "2023",
    title: "Shared Orbit",
    text: "Small dates became favorite routines, and ordinary days started feeling like home.",
  },
  {
    year: "2024 - 2025",
    title: "Deep Space",
    text: "They kept choosing each other through distance, plans, surprises, and new dreams.",
  },
  {
    year: "2026",
    title: "Forever Launch",
    text: "Now they invite their favorite people to witness the start of their married life.",
  },
];

export const flightPlan = [
  {
    time: "4:30 PM",
    title: "Docking Opens",
    text: "Guests arrive, settle in, and enjoy welcome drinks beneath the observation dome.",
    icon: Rocket,
  },
  {
    time: "5:15 PM",
    title: "Vow Ceremony",
    text: "Romeo and Juliet exchange vows as the evening sky begins to glow.",
    icon: Stars,
  },
  {
    time: "6:30 PM",
    title: "Reception Orbit",
    text: "Dinner, music, toasts, and dancing continue the celebration.",
    icon: Sparkles,
  },
];

export const galleryMoments = [
  {
    title: "First Signal",
    label: "December 2022",
    text: "The moment their worlds crossed and the whole map started to change.",
  },
  {
    title: "Shared Orbit",
    label: "Favorite Rituals",
    text: "Coffee runs, late walks, and small traditions that made ordinary days glow.",
  },
  {
    title: "Forever Launch",
    label: wedding.date,
    text: "One more bright beginning, this time witnessed by the people they love most.",
  },
];

export const guestNotes = [
  "Dress code: cosmic formal with comfortable shoes for the garden deck.",
  "Please arrive at least 20 minutes before the ceremony.",
  "RSVP by July 18, 2026 so the crew can finalize seating.",
];
