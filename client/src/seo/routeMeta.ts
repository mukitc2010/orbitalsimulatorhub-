import { SEO_CONFIGS, type SEOConfig } from "../data/seo-config";
import { getAstronautBySlug } from "../data/astronauts";
import { getMissionBySlug } from "../data/missions";
import { getPlanetBySlug } from "../data/planets";
import { getTopicArticle } from "../data/topicArticles";

export const SITE_ORIGIN = "https://www.orbitalsimulatorhub.com";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro?: string;
}

/** Writer's approved titles, descriptions, and H1s. These replace the bundle values. */
export const ROUTE_OVERRIDES: Record<string, Partial<RouteMeta>> = {
  "/learn/aerospace": {
    title: "Aerospace Reference: Newton, Orbit Formulas & NASA Data",
    description: "Aerospace reference: Newton's laws, orbit speed and period formulas, Kepler's laws, and real NASA ISS and rover numbers. Check them in a free simulator.",
    h1: "Aerospace Reference: Newton's Laws, Orbit Formulas and NASA Data",
    intro: "One page covering Newton's laws, gravity, circular and elliptical orbit speed, Kepler's laws and worked NASA examples. Check every number in the free Orbit Bench simulator.",
  },
  "/learn/how-gps-works": {
    title: "GPS Satellites Explained: Orbit, Number and How They Work",
    description: "GPS satellites orbit at 20,200 km, circle Earth twice a day at about 3.87 km/s, and need 4 in view to fix your position. See the orbit in 3D, free.",
    h1: "GPS Satellites: How They Orbit and How GPS Finds You",
    intro: "GPS satellites fly in medium Earth orbit about 20,200 km up, six orbital planes inclined 55 degrees. This guide covers their orbit, how many there are, and how four signals fix your position.",
  },
  "/simulator": {
    title: "Free 3D Satellite Orbit Simulator | Orbit Bench",
    description: "Launch LEO, GPS, GEO or HEO orbits in 3D with live speed, period and energy. RK4 checked against Kepler. Free satellite simulator, no download.",
  },
};

export function normalizePath(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  if (clean === "" || clean === "/") return "/";
  return clean.replace(/\/$/, "");
}

export function canonicalUrl(path: string): string {
  const clean = normalizePath(path);
  if (clean === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${clean}/`;
}

function h1FromTitle(title: string): string {
  return title.split(/\s[|–—-]\s/)[0].trim();
}

function fromSeo(config: SEOConfig): RouteMeta {
  return {
    path: normalizePath(config.path),
    title: config.title,
    description: config.description,
    h1: h1FromTitle(config.ogTitle || config.title),
  };
}

export function getRouteMeta(path: string): RouteMeta | null {
  const clean = normalizePath(path);
  let meta: RouteMeta | null = null;

  const configured = SEO_CONFIGS[clean];
  if (configured) meta = fromSeo(configured);

  if (!meta && clean.startsWith("/blog/category/")) {
    const category = clean.slice("/blog/category/".length).replace(/-/g, " ");
    meta = {
      path: clean,
      title: `${category} articles | Space Blog`,
      description: `Space blog posts filed under ${category}.`,
      h1: category,
    };
  }

  if (!meta && clean.startsWith("/astronauts/")) {
    const astronaut = getAstronautBySlug(clean.slice("/astronauts/".length));
    if (astronaut) {
      meta = {
        path: clean,
        title: astronaut.seoTitle,
        description: astronaut.seoDescription || astronaut.bioShort,
        h1: astronaut.name,
      };
    }
  }

  if (!meta && clean.startsWith("/planets/")) {
    const planet = getPlanetBySlug(clean.slice("/planets/".length));
    if (planet) {
      meta = {
        path: clean,
        title: planet.seoTitle,
        description: planet.seoDescription,
        h1: planet.name,
      };
    }
  }

  if (!meta && clean.startsWith("/missions/")) {
    const mission = getMissionBySlug(clean.slice("/missions/".length));
    if (mission) {
      meta = {
        path: clean,
        title: mission.seoTitle,
        description: mission.seoDescription || mission.highlights[0] || mission.name,
        h1: mission.name,
      };
    }
  }

  const topic = getTopicArticle(clean);
  if (!meta && topic) {
    meta = { path: clean, title: topic.title, description: topic.description, h1: topic.h1 };
  }

  const override = ROUTE_OVERRIDES[clean];
  if (override) {
    meta = {
      path: clean,
      title: override.title || meta?.title || h1FromTitle(override.h1 || "Orbit Bench"),
      description: override.description || meta?.description || "",
      h1: override.h1 || meta?.h1 || h1FromTitle(override.title || ""),
      intro: override.intro || meta?.intro,
    };
  }

  if (!meta || !meta.title || !meta.description) return meta && meta.title ? meta : null;
  return meta;
}
