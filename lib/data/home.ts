// ─── Home Hero ────────────────────────────────────────────────────────────────

// Photos shown in the rotating hero carousel on the home page, in order.
export const heroImages: string[] = [
  "/images/main/team2.png",
  "/images/main/team1.jpg",
];

// ─── Upcoming Conference Presentations ──────────────────────────────

export interface Presentation {
  title: string;
  presenter: string;
  session: string;
  /** Order of this talk within its session (1 = first). */
  talkNumber?: number;
  time: string;
  location: string;
  kind: "Journal Paper" | "Conference Paper";
}

export interface ConferenceFeature {
  name: string;
  heading: string;
  subtitle?: string;
  presentations: Presentation[];
}

// Set to null to hide the section from the home page.
export const upcomingConference: ConferenceFeature | null = null;
