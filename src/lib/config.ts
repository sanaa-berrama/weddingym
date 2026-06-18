/**
 * Single source of truth for the invitation content.
 * Change everything about the wedding here — no need to touch components.
 */

export interface WeddingConfig {
  initials: { left: string; right: string };
  verse: { arabic: string; sourceArabic: string; sourceFrench: string };
  intro: string;
  /** ISO string with timezone offset — drives both copy and the live countdown */
  dateISO: string;
  calendar: {
    monthLabel: string;
    /** 6 days leading up to, then the wedding day is highlighted with the heart */
    leadingDays: { n: number; muted: boolean }[];
    highlightDay: number;
  };
  details: {
    dateLine: { top: string; main: string };
    timeLine: { top: string; main: string };
    venue: { name: string; area: string };
  };
  mapsQuery: string;
  footer: string;
}

export const wedding: WeddingConfig = {
  initials: { left: "Y", right: "M" },
  verse: {
    arabic: "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    sourceArabic: "سورة الروم، آية ٢١",
    sourceFrench: "Sourate Ar-Rûm · verset 21",
  },
  intro:
    "Avec la bénédiction d'Allah, nous avons le plaisir de vous convier à la célébration de notre mariage.",
  dateISO: "2026-06-28T11:00:00+01:00", // Alger (UTC+1)
  calendar: {
    monthLabel: "Juin 2026",
    leadingDays: [
      { n: 22, muted: false },
      { n: 23, muted: false },
      { n: 24, muted: false },
      { n: 25, muted: false },
      { n: 26, muted: false },
      { n: 27, muted: false },
    ],
    highlightDay: 28,
  },
  details: {
    dateLine: { top: "Dimanche", main: "28 juin 2026" },
    timeLine: { top: "À partir de", main: "11h00" },
    venue: { name: "Salle des Fêtes La Familia", area: "El Khroub, Constantine" },
  },
  mapsQuery: "https://maps.app.goo.gl/SNXNz4U2sjtbQNqn9",
  footer: "Avec amour, Y & M",
};

export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
