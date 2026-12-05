/**
 * Daily Featured Topics
 * Auto-updated daily with new space, Newton, quantum physics, astrophysics topics
 */

export interface DailyTopic {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  icon: string;
  category: "nasa" | "newton" | "quantum-physics" | "astrophysics" | "orbital-mechanics";
  description: string;
  learnMoreUrl: string;
  keywords: string[];
  external?: boolean;
}

export const DAILY_TOPICS: DailyTopic[] = [
  {
    id: "ai-astronaut-robots-2026-03-05",
    date: "2026-03-05",
    title: "AI Astronaut Robots for Space Missions",
    icon: "🤖",
    category: "orbital-mechanics",
    description: "How NASA & SpaceX will build AI-based astronaut robots. Humanoid, rover, vision AI. Multi-planet robotics for Moon, Mars, zero-G.",
    learnMoreUrl: "/blog/how-space-will-build-ai-based-astronaut-robots-for-future-missions",
    keywords: ["AI astronaut robots", "Space robotics", "AGI", "NASA", "computer vision", "humanoid robots"],
  },
  {
    id: "artemis-ii-launch-pad-2026-02-23",
    date: "2026-02-23",
    title: "Artemis II: Launch Pad Ops Begin",
    icon: "🌙",
    category: "nasa",
    description: "NASA completed wet dress rehearsal Feb 19. 700,000+ gallons propellant loaded. Crew in quarantine for March launch. First crewed Moon mission in 50+ years.",
    learnMoreUrl: "/blog/artemis-ii-launch-pad-ops-february-2026-nasa-begins-countdown",
    keywords: ["Artemis II", "NASA", "SLS", "Moon mission", "wet dress rehearsal"],
  },
  {
    id: "nuclear-rockets-draco-2026-02-22",
    date: "2026-02-22",
    title: "Nuclear Rockets to Mars: DRACO",
    icon: "🚀",
    category: "nasa",
    description: "DARPA and NASA's DRACO nuclear thermal rocket was cancelled in April 2025. Why nuclear rockets could still shorten trips to Mars.",
    learnMoreUrl: "/blog/nuclear-rockets-mars-draco-space-elevators-future-space-travel",
    keywords: ["nuclear propulsion", "DRACO", "Mars mission", "NASA", "space travel"],
  },
  {
    id: "neuro-space-2026-02-19",
    date: "2026-02-19",
    title: "Neuro-Space: Light-Speed & Autonomous AI",
    icon: "🌌",
    category: "orbital-mechanics",
    description: "Light-speed constraints, neuro-space cognition, and aerospace dynamics. Future autonomous spacecraft for Mars and beyond.",
    learnMoreUrl: "/research/neuro-space",
    keywords: ["neuro-space", "light-speed", "autonomous AI", "deep space", "aerospace"],
  },
  {
    id: "newton-laws-2026-02-15",
    date: "2026-02-15",
    title: "Newton's Laws of Motion",
    icon: "⚖️",
    category: "newton",
    description: "Learn how Newton's three laws explain how objects move in space and why satellites stay in orbit.",
    learnMoreUrl: "/learn/newton",
    keywords: ["Newton", "laws of motion", "physics", "gravity"],
  },
  {
    id: "iss-orbit-2026-02-14",
    date: "2026-02-14",
    title: "International Space Station",
    icon: "🛰️",
    category: "nasa",
    description: "Discover how the ISS orbits Earth 16 times per day and what life is like in microgravity.",
    learnMoreUrl: "/satellites",
    keywords: ["ISS", "space station", "orbit"],
  },
];

export function getTodayTopic(): DailyTopic | null {
  const today = new Date().toISOString().split("T")[0];
  return DAILY_TOPICS.find((t) => t.date === today) || DAILY_TOPICS[DAILY_TOPICS.length - 1] || null;
}

export function getTopicByDate(date: string): DailyTopic | null {
  return DAILY_TOPICS.find((t) => t.date === date) || null;
}

export function getRecentTopics(limit = 7): DailyTopic[] {
  return [...DAILY_TOPICS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
