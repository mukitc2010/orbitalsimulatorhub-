export interface TopicSection {
  heading: string;
  paragraphs: string[];
}

export interface TopicArticleData {
  path: string;
  title: string;
  description: string;
  h1: string;
  sections: TopicSection[];
}

export const TOPIC_ARTICLES: Record<string, TopicArticleData> = {
  "/research/dark-matter": {
    path: "/research/dark-matter",
    title: "Neutralino Hypothesis — Dark Matter Note",
    description: "A short note on the neutralino as a hypothetical dark-matter candidate. It has not been discovered.",
    h1: "Dark matter: the neutralino is still a hypothesis",
    sections: [
      {
        heading: "What the evidence actually shows",
        paragraphs: [
          "Galaxies spin faster than their visible stars and gas can explain, clusters bend light more than their galaxies account for, and the cosmic microwave background fits a universe whose matter is mostly not made of atoms. Those measurements are the evidence for dark matter. They do not name the particle.",
          "A leading classroom candidate is the lightest neutralino, a hypothetical mixture of superpartners of the photon, Z boson, and Higgs bosons. It would be electrically neutral, stable if a symmetry protects it, and heavy enough to have been cold in the early universe. No collider or underground detector has established it.",
        ],
      },
      {
        heading: "What has not been found",
        paragraphs: [
          "ATLAS and CMS have not found superpartners at the energies they have searched. Direct-detection experiments have not reported a confirmed nuclear recoil from a galactic dark-matter wind. That does not prove the neutralino is absent. It does mean any page that draws one should say it is a model, not a discovery.",
          "Other ideas remain in play: axions, sterile neutrinos, and primordial black holes, plus changes to gravity on galactic scales. This site does not pick a winner. The orbit tools here are Newtonian and do not include a dark-matter halo.",
        ],
      },
      {
        heading: "Why it is on an orbit site",
        paragraphs: [
          "Spacecraft navigation around Earth does not need a dark-matter correction. Galactic dynamics does. If you are comparing this note with orbital mechanics, keep the two scales apart: LEO and GEO are two-body Earth problems; galaxy rotation curves are a different measurement.",
        ],
      },
    ],
  },
  "/research/supersymmetry": {
    path: "/research/supersymmetry",
    title: "Supersymmetry Research Laboratory",
    description: "An educational supersymmetry lab: fermions, bosons, and hypothetical superpartners. ATLAS and CMS have not established supersymmetry.",
    h1: "Supersymmetry is a model, not a measurement",
    sections: [
      {
        heading: "The idea in one paragraph",
        paragraphs: [
          "Supersymmetry pairs each fermion with a boson and each boson with a fermion. The electron would have a selectron, quarks would have squarks, and the photon a photino. The pairing would cancel some huge quantum corrections to the Higgs mass. None of those superpartners has been established.",
        ],
      },
      {
        heading: "What the colliders say",
        paragraphs: [
          "The LHC experiments publish exclusion contours, not a discovery of supersymmetry. Heavier superpartners can still hide above the energies already searched. Teaching pages should show the quantum numbers and then say the particles are hypothetical.",
        ],
      },
    ],
  },
  "/research/particle-physics": {
    path: "/research/particle-physics",
    title: "Particle Comparison — Supersymmetry Laboratory",
    description: "Compare observed Standard Model particles with hypothetical superpartners. The classroom cloud is not an LHC collision.",
    h1: "Standard Model particles and their hypothetical partners",
    sections: [
      {
        heading: "Observed",
        paragraphs: [
          "Electrons, quarks, neutrinos, photons, gluons, W and Z bosons, and the Higgs boson are observed. Their masses and charges are in the Particle Data Group tables. Those are the particles a spacecraft's radiation environment is actually made of.",
        ],
      },
      {
        heading: "Not observed",
        paragraphs: [
          "Selectrons, squarks, and neutralinos are labels in a supersymmetric model. A diagram that places them next to the Standard Model is a comparison of a theory with data, not a collision event. No public LHC result has established those partners.",
        ],
      },
    ],
  },
  "/research/quantum-field-theory": {
    path: "/research/quantum-field-theory",
    title: "Supersymmetry Equations — Field Theory Notes",
    description: "Schematic supersymmetry equations for students. They are models, not a fit to collider data.",
    h1: "Field-theory notes, labeled as models",
    sections: [
      {
        heading: "What a Lagrangian is doing here",
        paragraphs: [
          "A supersymmetric Lagrangian is a compact way to write kinetic terms and interactions so that a symmetry relates bosons and fermions. Writing the formula does not mean nature uses it. The Standard Model Lagrangian, without superpartners, is the one that matches collider data.",
          "On this site the orbit simulators use Newtonian gravity and the circular restricted three-body problem. They are not quantum-field calculations. Use them for trajectories. Use this page only as a warning label on supersymmetry sketches.",
        ],
      },
    ],
  },
  "/simulator/quantum-lab": {
    path: "/simulator/quantum-lab",
    title: "Quantum Laboratory — Hydrogen Orbitals and a Bell State",
    description: "Explore hydrogen 1s, 2s, and 2p radial probability, the textbook 13.6 eV energy, and an ideal Bell state. The Coulomb model limits are labeled on the page.",
    h1: "Hydrogen orbitals, as a textbook model",
    sections: [
      {
        heading: "1s, 2s, and 2p",
        paragraphs: [
          "In the Coulomb model of hydrogen the 1s orbital is the ground state. Its energy is −13.6 eV. The 2s and 2p states share the energy −3.40 eV when fine structure and the Lamb shift are left out. Radial probability for 1s peaks near the Bohr radius, about 0.053 nm. 2s has a node. 2p peaks farther out.",
          "Those curves are solutions of the Schrödinger equation for a point proton and a point electron. They are not a drawing of a spacecraft trajectory, and they are not a picture of an electron as a little planet.",
        ],
      },
      {
        heading: "An ideal Bell state",
        paragraphs: [
          "The state (|00⟩ + |11⟩) / √2 is a textbook entangled pair. Measuring one qubit as 0 means the other is 0, and the same for 1, if the pair was prepared that way and nothing decohered it. A web page can plot the ideal probabilities. It is not a quantum computer.",
          "The interactive plot needs JavaScript. The energies and the node count above do not.",
        ],
      },
    ],
  },
  "/advanced-space": {
    path: "/advanced-space",
    title: "Advanced Space Topics | Orbital Simulator Hub",
    description: "Pointers from orbital mechanics to dark matter notes, exoplanets, and the limits of the two-body simulators on this site.",
    h1: "Advanced topics next to the orbit tools",
    sections: [
      {
        heading: "What belongs here",
        paragraphs: [
          "Orbit Bench propagates a satellite in a two-body Earth gravity field. The pages linked below are the neighboring subjects students ask about after that: exoplanets, dark matter, and why a neutralino sketch is not a discovery.",
          "Start with the aerospace reference for Newton’s laws and the ISS numbers, then open a topic if you want the caveat that goes with it.",
        ],
      },
    ],
  },
  "/exoplanets": {
    path: "/exoplanets",
    title: "Exoplanets | How We Find Planets Around Other Stars",
    description: "What an exoplanet is, how transits and radial velocity find them, and what James Webb can and cannot say about habitability.",
    h1: "Exoplanets: planets orbiting other stars",
    sections: [
      {
        heading: "A planet, a star, and a measurement",
        paragraphs: [
          "An exoplanet is a planet orbiting a star that is not the Sun. Most of the thousands in the catalogs were found because a star dimmed slightly on a schedule, or because the star’s spectral lines wobbled. Both are orbit measurements. Neither is a photograph of a landscape.",
        ],
      },
    ],
  },
  "/exoplanets/what-is-an-exoplanet": {
    path: "/exoplanets/what-is-an-exoplanet",
    title: "What Is an Exoplanet?",
    description: "An exoplanet is a planet orbiting another star. Transits and stellar wobble are how most of them are found.",
    h1: "What is an exoplanet?",
    sections: [
      {
        heading: "Definition",
        paragraphs: [
          "If a body orbits a star other than the Sun and is not itself a star, it is an exoplanet. Brown dwarfs sit near the boundary and are classified by mass and by how they formed. The useful point for this site is dynamical: the same Kepler relation between period and semi-major axis applies when you put the star’s mass in place of the Sun’s.",
        ],
      },
      {
        heading: "How a transit becomes a radius",
        paragraphs: [
          "When a planet crosses the star, the star’s light drops by about the ratio of their areas. A 1% dip means the planet’s radius is about 10% of the star’s, if the geometry is a full crossing and the star is uniformly bright. Real fits also account for limb darkening and for whether the orbit is tilted.",
        ],
      },
    ],
  },
  "/exoplanets/what-makes-a-planet-habitable": {
    path: "/exoplanets/what-makes-a-planet-habitable",
    title: "What Makes a Planet Habitable?",
    description: "Habitable zone means liquid water might be possible at the surface. It does not mean a planet is inhabited.",
    h1: "Habitable means liquid water might be possible",
    sections: [
      {
        heading: "The zone is a stellar flux range",
        paragraphs: [
          "The habitable zone is the range of orbital distances where a rocky planet with an atmosphere could sustain liquid water on the surface. It depends on the star’s luminosity. It does not guarantee oceans, a magnetic field, or life. Venus is near the inner edge of the Sun’s zone and is not habitable at the surface.",
        ],
      },
      {
        heading: "What a spectrum can add",
        paragraphs: [
          "A transmission spectrum during transit can show gases that absorb starlight. Water vapor, methane, and carbon dioxide have been reported on some worlds. A gas is not a biosignature by itself. Abiotic chemistry produces the same molecules.",
        ],
      },
    ],
  },
  "/exoplanets/james-webb-exoplanets": {
    path: "/exoplanets/james-webb-exoplanets",
    title: "James Webb and Exoplanet Atmospheres",
    description: "JWST measures infrared starlight filtered through an exoplanet’s atmosphere during transit. A detection of a gas is not a detection of life.",
    h1: "What JWST measures on an exoplanet",
    sections: [
      {
        heading: "Transit spectroscopy",
        paragraphs: [
          "James Webb watches a star in the infrared. When a planet passes in front, some starlight filters through the planet’s atmosphere. Wavelengths where a gas absorbs come out dimmer. The result is a spectrum, not a map of continents.",
          "Published results include carbon dioxide, water, and sulfur dioxide on particular hot planets. Those planets are usually nothing like Earth: many are Jupiter-sized and close to their stars. Read the planet’s name and temperature before treating a headline as a habitable world.",
        ],
      },
    ],
  },
  "/exoplanets/another-earth": {
    path: "/exoplanets/another-earth",
    title: "Is There Another Earth?",
    description: "Rocky planets in temperate orbits exist in the catalogs. None has a confirmed ocean or biosphere.",
    h1: "Another Earth has not been confirmed",
    sections: [
      {
        heading: "Rocky and temperate is not Earth",
        paragraphs: [
          "Catalogs include planets with radii near Earth’s and orbits where liquid water is not ruled out. Radius from a transit is not a composition. A planet can be rocky, watery, or a small gas ball and share a similar size. Mass from radial velocity or transit timing is what separates those cases, and many temperate planets do not have a measured mass.",
        ],
      },
    ],
  },
  "/exoplanets/life-beyond-earth": {
    path: "/exoplanets/life-beyond-earth",
    title: "Life Beyond Earth: What Would Count as Evidence",
    description: "No exoplanet observation has shown life. A biosignature would have to be a gas, or a combination of gases, that abiotic chemistry does not explain.",
    h1: "Life beyond Earth is an open measurement",
    sections: [
      {
        heading: "What would count",
        paragraphs: [
          "A single gas such as oxygen is not enough, because sunlight can split water and leave oxygen behind. Researchers look for combinations that a lifeless atmosphere has trouble keeping at the same time, and they still argue about false positives. No such claim is settled for an exoplanet.",
          "Inside the solar system the search is different: Mars sample chemistry, Europa’s ocean, and Enceladus’s plumes. Those are not exoplanets. This page is only the exoplanet version of the question.",
        ],
      },
    ],
  },
  "/simulators/habitable-zone": {
    path: "/simulators/habitable-zone",
    title: "Habitable Zone Sketch",
    description: "The orbital distances where liquid water might be possible, scaled to a star’s luminosity. Not a life detector.",
    h1: "A habitable zone is a range of orbits",
    sections: [
      {
        heading: "How to scale it",
        paragraphs: [
          "Earth sits near 1 AU from a star of one solar luminosity. A star with luminosity L, in solar units, has a similar equilibrium temperature at a distance of about √L astronomical units, if you ignore atmosphere. The inner and outer edges used in papers move that estimate with greenhouse models. The square-root scaling is the part you can check by hand.",
          "The interactive star-and-orbit drawing needs JavaScript. The scaling does not. Orbit Bench itself shows Earth satellites, not exoplanet systems.",
        ],
      },
    ],
  },
  "/simulators/solar-storm": {
    path: "/simulators/solar-storm",
    title: "Solar Storm and Satellite Drag",
    description: "A solar storm can heat the upper atmosphere and increase drag on low Earth orbit satellites. This page is the mechanism, not a space-weather forecast.",
    h1: "Why a solar storm changes a low orbit",
    sections: [
      {
        heading: "Drag, not a shove from the flare",
        paragraphs: [
          "A flare and the coronal mass ejection that may follow it dump energy into Earth’s upper atmosphere. The air expands upward. A satellite at a few hundred kilometers then hits more molecules, loses orbital energy, and its altitude drops. The storm does not push the satellite like a wind in the way a surface storm pushes a tree. It changes the density the satellite flies through.",
          "GPS satellites, near 20,200 km, are above most of that density change. LEO satellites such as the ISS and many imaging craft are not. This site’s two-body simulator leaves drag out on purpose, so a storm will not appear in those readouts.",
        ],
      },
    ],
  },
};

export const TOPIC_PATHS = Object.keys(TOPIC_ARTICLES);

export function getTopicArticle(path: string): TopicArticleData | undefined {
  const clean = path.split("?")[0].replace(/\/$/, "") || "/";
  return TOPIC_ARTICLES[clean];
}
