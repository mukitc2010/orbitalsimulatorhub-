/**
 * SEO Configuration for Pages
 * This file stores SEO meta tags for each page
 * Can be updated via API for n8n automation
 */
import { normalizePath } from "../lib/normalizePath";



export interface SEOConfig {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  lastUpdated: string; // ISO date string
}

export const SEO_CONFIGS: Record<string, SEOConfig> = {
  "/games/space-math": {
    path: "/games/space-math",
    title: "Orbit Score Lab | Orbital Simulator Hub",
    description: "Play six advanced space-math missions: orbits, Hohmann transfers, plane changes and rocket propulsion. Timed daily challenges, hints and worked solutions. Free to participate.",
    keywords: "space math game, orbital mechanics challenge, Hohmann transfer game, rocket equation game, daily science challenge",
    lastUpdated: "2026-10-24T00:00:00Z",
  },
  "/asi-mission-control": {
    path: "/asi-mission-control",
    title: "ASI Mission Control — ORACLE AI Agent | Orbital Simulator Hub",
    description: "Talk to ORACLE, an AI mission-control agent with real tools: it runs live orbital mechanics and deploys satellites into the 3D simulator on your command. Free.",
    keywords: "space AI agent, orbital mechanics AI, AI mission control, satellite deployment simulator, ASI agent, space chatbot with tools, orbital calculator AI, Claude space agent",
    lastUpdated: "2026-08-17T00:00:00Z",
  },

  "/research/autonomous-space-robots": {
    path: "/research/autonomous-space-robots",
    title: "Autonomous Humanoid Robotics for Space Exploration | Research Paper",
    description: "Read the research concept on heterogeneous space robots, bounded autonomy, mission optimization and readiness gates. Explore an interactive lunar task-budget model.",
    keywords: "space robotics research, humanoid robots, lunar mission planning, bounded autonomy, robot task allocation",
    lastUpdated: "2026-10-23T00:00:00Z",
  },
  "/": {
    path: "/",
    title: "Free Orbital Simulator & 3D Orbit Sandbox | Orbit Bench",
    description: "Free orbital simulator: fly LEO, GPS, GEO and HEO orbits in 3D with live speed, period and energy, checked against Kepler. No signup, no download.",
    keywords: "orbital mechanics simulator, free satellite orbit simulator, 3D orbit simulator online, free orbit simulator no download, how to learn orbital mechanics, space simulator free, ISS orbit speed 7.66 km/s, ISS orbital period 92 minutes, how fast does the ISS orbit Earth, swarm simulator AI collision avoidance, Starlink satellite internet simulator, LEO MEO GEO explained, orbital velocity calculator, astronaut database 500 profiles, planet explorer weight calculator, space for kids, space for students, NASA space study free, James Webb Space Telescope discoveries, Artemis II moon mission 2026, SpaceX Falcon 9 landing, SpaceX Starship, Mars mission how long, cancelled DRACO nuclear rocket, satellite orbit visualization, space education free Africa, orbit simulator game, how many satellites in space 2026, escape velocity calculator, Kepler laws orbital mechanics, vis-viva equation, Hohmann transfer calculator, black hole simulator, Space AGI research, AGI artificial general intelligence, humanoid robot space NASA Valkyrie, Tsiolkovsky rocket equation",
    ogTitle: "Free Orbital Simulator & 3D Orbit Sandbox | Orbit Bench",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/welcome": {
    path: "/welcome",
    title: "Welcome to Orbital Simulator Hub: Start Here",
    description: "New to Orbital Simulator Hub? Start here for the simulator, AstroBot, the space blog, research hub, astronaut database and planet explorer.",
    keywords: "space community, orbital simulator hub, space learning, simulator, AstroBot, space blog, research hub",
    ogTitle: "Welcome to Orbital Simulator Hub: Start Here",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/aerospace": {
    path: "/learn/aerospace",
    title: "Aerospace Reference: Newton, Orbit Formulas & NASA Data",
    description: "Aerospace reference: Newton's laws, orbit speed and period formulas, Kepler's laws, and real NASA ISS and rover numbers. Check them in a free simulator.",
    keywords: "space study, aerospace engineering, NASA, aerospace reference, space missions, Newton laws, orbital mechanics, PhD research, aerospace algorithms, space rovers, NTRS, SPICE, Horizons",
    ogTitle: "Aerospace Reference: Newton, Orbit Formulas & NASA Data",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/simulator": {
    path: "/simulator",
    title: "Free 3D Satellite Orbit Simulator | Orbit Bench",
    description: "Launch LEO, GPS, GEO or HEO orbits in 3D with live speed, period and energy. RK4 checked against Kepler. Free satellite simulator, no download.",
    keywords: "satellite orbit simulator, 3D orbit simulator free, orbit simulator online no download, add ISS Starlink GPS satellite, LEO MEO GEO simulator, how to simulate satellite orbit, swarm simulator AI collision avoidance, Starlink constellation simulator 6000, ISS orbit speed 7.66 km/s, satellite collision probability calculator, space traffic management AI, orbital debris avoidance, free space simulator browser, orbit visualization tool, satellite tracking simulator real-time, how fast does ISS orbit, orbital period calculator, perigee apogee explained, J2 perturbation simulation, geostationary orbit simulator",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/simulator/spacecraft": {
    path: "/simulator/spacecraft",
    title: "Spacecraft Operations Simulator: Ground vs Onboard Control",
    description: "Run a spacecraft at Mars distance and compare ground control with onboard autonomy as faults appear, including the real light-time delay.",
    keywords: "spacecraft operations simulator, ground control vs onboard AGI, Mars signal delay, spacecraft fault repair, educational space simulator",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/simulator/euler-lab": {
    path: "/simulator/euler-lab",
    title: "Euler vs RK4 Orbit Integrator Comparison Lab",
    description: "Compare explicit Euler, semi-implicit Euler and RK4 on the same Earth orbit and watch energy and angular momentum drift in real time.",
    keywords: "Euler method orbit, semi-implicit Euler, Runge-Kutta 4 orbit, orbital mechanics laboratory, circular orbit period",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/simulator/swarm": {
    path: "/simulator/swarm",
    title: "Satellite Swarm Collision Avoidance Simulator",
    description: "Watch a satellite swarm avoid collisions with J2 drift, collision-probability estimates and optimization-based control, all running in your browser.",
    keywords: "swarm simulator, satellite collision avoidance, AI space traffic, orbital collision probability, J2 propagation, OSQP satellite control, Starlink constellation simulator, space debris avoidance, autonomous satellite navigation, collision probability Pc, mega-constellation simulator, 500 satellites simulator, space traffic management AI, collision avoidance algorithm, MPC satellite control",
    ogTitle: "Satellite Swarm Collision Avoidance Simulator",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/quantum-space-agi/scenario": {
    path: "/quantum-space-agi/scenario",
    title: "Choose a Black Hole Flyby Scenario | Quantum Nav Lab",
    description: "Pick a starting scenario for the black hole flyby sandbox: approach distance, spin and probe speed, then launch the simulation in one click.",
    keywords: "quantum space scenario, Schwarzschild, Kerr, wormhole",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/quantum-space-agi/sim": {
    path: "/quantum-space-agi/sim",
    title: "Quantum Space AGI Simulator — Black Hole Flyby",
    description: "Quantum-assisted black hole flyby simulator. Schwarzschild, Kerr, wormhole scenarios.",
    keywords: "quantum space simulator, black hole flyby, Schwarzschild, Kerr",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/quantum-space-agi/compare": {
    path: "/quantum-space-agi/compare",
    title: "Compare Runs — Quantum Space AGI Lab",
    description: "Comparison is available inside the Simulator when you run Quantum Assist.",
    keywords: "quantum space compare, classical vs quantum",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/simulator/quantum-space-agi": {
    path: "/simulator/quantum-space-agi",
    title: "Black Hole Flyby Simulator: Schwarzschild and Kerr",
    description: "Fly a probe past a black hole in 3D and compare Schwarzschild and Kerr spacetimes with a Newtonian baseline. Educational curvature sandbox.",
    keywords: "quantum space simulator, black hole flyby, Schwarzschild, Kerr black hole, wormhole simulator, quantum assist space, GR simulator, general relativity toy, tidal limit, event horizon, space AGI",
    ogTitle: "Black Hole Flyby Simulator: Schwarzschild and Kerr",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/play": {
    path: "/play",
    title: "Space Learning Playground: Simulator, Math and Science",
    description: "A space learning playground: run the orbit simulator, then explore NASA facts, space math, physics and chemistry cards in short, guided sections.",
    keywords: "space for kids, play and learn space, orbit simulator, solar system, space learning",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/formulas-library": {
    path: "/formulas-library",
    title: "Orbital Mechanics Formulas: Vis-Viva, Period, Escape",
    description: "Every core orbital mechanics formula on one sheet: vis-viva, circular speed, orbital period, escape velocity and the rocket equation, with units.",
    keywords: "orbital mechanics formulas, orbital velocity formula, v equals root mu over r, escape velocity formula, Kepler laws, Kepler third law, rocket equation, Tsiolkovsky equation, orbital period formula, gravity formula space, space physics formulas, orbital mechanics equations",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/satellites": {
    path: "/satellites",
    title: "ISS, Starlink and GPS Orbit Data: Altitude and Speed",
    description: "Real orbit numbers for the ISS, Starlink and GPS: altitude, speed, period and inclination side by side, with each orbit ready to fly in 3D.",
    keywords: "ISS orbit, ISS speed 7.66 km/s, how fast does ISS orbit, Starlink satellites altitude, GPS orbit altitude, satellite altitude data, real satellite orbit data, ISS orbital period 92 minutes, satellite tracking data, LEO satellite speed",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/calculators": {
    path: "/calculators",
    title: "Orbital Velocity Calculator: Speed, Period, Escape, Δv",
    description: "Free orbit calculators: orbital speed and period for any altitude, escape velocity, gravity force, Hohmann transfer delta-v and collision probability.",
    keywords: "orbit calculator free, orbital velocity calculator, how fast does ISS orbit Earth km/s, ISS speed 7.66 km/s 27600 km/h, orbital period calculator, escape velocity calculator Earth Mars Moon, gravity calculator planet, Hohmann transfer calculator delta v, collision probability calculator, Mars communication delay calculator, orbital period formula T equals 2 pi r over v, v equals root mu over r, free orbit calculator online, satellite speed calculator, delta v budget calculator, specific impulse calculator, how to calculate orbital velocity, weight on other planets calculator",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/guide": {
    path: "/guide",
    title: "How to Use Orbit Bench: Presets, Controls and Readouts",
    description: "A walkthrough of Orbit Bench: pick a preset, set altitude, speed and inclination, read the live telemetry, and understand the Kepler check.",
    keywords: "orbital mechanics guide, space guide for beginners, how to use orbit simulator, space for kids guide, learn space free, satellite guide, LEO MEO GEO guide",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/astrobot": {
    path: "/astrobot",
    title: "Ask AstroBot: Free AI Answers About Orbits and Space",
    description: "Ask AstroBot anything about orbits, the ISS, rockets or planets and get a short, sourced answer, with links to the simulator and calculators.",
    keywords: "space chatbot, ask space questions, space Q&A free, orbital mechanics help, why do satellites fall, how does ISS orbit, space AI assistant, astronaut facts, planet questions, Mars rover questions, space homework help, space quiz answers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research": {
    path: "/research",
    title: "Space Research Hub: Orbital Labs, Papers and Data",
    description: "The research hub: orbital and quantum labs, astrodynamics notes, autonomy papers and real mission data, organized for students and researchers.",
    keywords: "space research, orbital mechanics research, PhD aerospace, space agency resources, NASA research, orbital mechanics algorithms, space mission data, aerospace research papers, space science resources",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/future-civilization": {
    path: "/research/future-civilization",
    title: "Kardashev Scale and the Future of Space Civilization",
    description: "The Kardashev scale explained with real energy numbers, where humanity sits today, and the steps from an Earth-bound to a spacefaring civilization.",
    keywords: "future space civilization, space future, interstellar, Mars colonization, lunar base, space habitat",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/next-100-years": {
    path: "/research/next-100-years",
    title: "Space Exploration Timeline: The Next 100 Years",
    description: "A space exploration timeline for 2025-2125 grounded in physics: travel times, delta-v and signal delays for the Moon, Mars, outer planets and beyond.",
    keywords: "next 100 years space, space roadmap, Mars 2030s, interstellar 2100, space future",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/neuro-space": {
    path: "/research/neuro-space",
    title: "Light-Speed Delay and Spacecraft Autonomy: A Framework",
    description: "How light-speed delay limits spacecraft control: signal times to the Moon, Mars and beyond, and why deep-space missions need onboard decision-making.",
    keywords: "neuro-space, light-speed constraints, autonomous spacecraft, aerospace AI, deep space navigation, relativistic aerospace, quantum space communication",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/space-agi-lab": {
    path: "/research/space-agi-lab",
    title: "Space Autonomy Lab: Orbit, Swarm and Mission Calculators",
    description: "A hands-on autonomy lab: orbit and swarm simulators, Hohmann and collision-probability calculators, and Mars signal-delay tools in one place.",
    keywords: "Space-AGI, autonomous spacecraft, AI satellites, Mars rover AI, swarm satellites, orbital mechanics AI, space decision intelligence, delayed MDP, Mars delay, autonomous navigation, space AI lab, future spacecraft",
    ogTitle: "Space Autonomy Lab: Orbit, Swarm and Mission Calculators",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/math-history": {
    path: "/research/math-history",
    title: "From Ancient Math to Spacecraft: Euler, PMP and Orbits",
    description: "How mathematics built spaceflight: from Babylonian astronomy and Kepler to Euler's method and the Pontryagin maximum principle used for trajectories.",
    keywords: "history of orbital mechanics, conic sections orbit, Apollonius ellipse, Kepler laws, Euler method satellite, Lagrange spacecraft",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/space-agi-math": {
    path: "/research/space-agi-math",
    title: "Space-AGI Mathematics — Optimal Control, MPC, LQR, Pontryagin | Orbital Simulator Hub",
    description: "Graduate-level aerospace control: optimal control, Pontryagin's maximum principle, MPC, LQR. Space-AGI framework: knowledge-energy optimization, intelligence growth, safety-constrained cosmic optimization.",
    keywords: "optimal control space, Pontryagin maximum principle, MPC satellites, LQR aerospace, Space-AGI mathematics, orbital control theory",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/research/space-agi-explanation": {
    path: "/research/space-agi-explanation",
    title: "Space Autonomy Math Explained: MDPs, Kalman and MPC",
    description: "The math behind autonomous spacecraft in plain English: Markov decision processes, Kalman filters, model predictive control and delayed decisions.",
    keywords: "orbital mechanics for beginners, optimal control explained, MPC LQR explained, Pontryagin explained simply, satellite math easy, space AI for students, Space-AGI for teens, control theory for beginners, how satellites avoid collisions",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/space-agi-roadmap": {
    path: "/research/space-agi-roadmap",
    title: "Autonomous Spacecraft Roadmap: AI Satellites to Probes",
    description: "A roadmap for autonomous space systems: AI-run satellites, Mars mission control delays, self-repairing spacecraft, swarms and interstellar probes.",
    keywords: "Space-AGI roadmap, AI satellites 2025, autonomous Mars missions, self-repair spacecraft, interstellar probes, space AGI future",
    ogTitle: "Autonomous Spacecraft Roadmap: AI Satellites to Probes",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/agi-asi-framework": {
    path: "/research/agi-asi-framework",
    title: "AGI and ASI in Space — Future AI Concepts for Autonomous Missions | Orbital Simulator Hub",
    description: "A dedicated explainer for AGI and ASI in space, covering general autonomy, mission intelligence, and long-term visions for coordinated planetary and interplanetary systems.",
    keywords: "AGI in space, ASI in space, artificial general intelligence space, artificial superintelligence space, future space AI, autonomous space intelligence",
    lastUpdated: "2026-08-01T00:00:00Z",
  },
  "/research/asi-astronaut-mathematics": {
    path: "/research/asi-astronaut-mathematics",
    title: "ASI Astronaut Mathematics — Mars Autonomous Mission Equations and AI Control Stack | Orbital Simulator Hub",
    description: "A dedicated module for ASI-oriented astronaut autonomy: 15-level AI math foundations, spacecraft dynamics, PMP, HJB, MPC, Bayesian estimation, and conceptual unified mission objective for Mars travel.",
    keywords: "ASI astronaut mathematics, mars autonomous spacecraft math, AI astronaut equations, PMP HJB MPC Mars mission, spacecraft dynamics ASI, Bayesian estimation space autonomy, multi-agent ASI space",
    lastUpdated: "2026-08-04T00:00:00Z",
  },
  "/research/pmp-nmpc-autonomous-control": {
    path: "/research/pmp-nmpc-autonomous-control",
    title: "PMP–NMPC Autonomous Control Framework — Resilient Spacecraft Guidance | Orbital Simulator Hub",
    description: "Hybrid autonomous guidance architecture: PMP reference trajectory, EKF/UKF/MHE estimation, NMPC tracking, reachability guarantees, and CBF safety filtering for resilient space missions.",
    keywords: "PMP NMPC spacecraft, autonomous spacecraft control, nonlinear model predictive control space, Pontryagin maximum principle trajectory, control barrier function spacecraft, reachability analysis space guidance, EKF UKF MHE navigation",
    lastUpdated: "2026-07-23T00:00:00Z",
  },
  "/careers": {
    path: "/careers",
    title: "Space Careers Guide: Jobs, Degrees and Internships",
    description: "How to start a space career: the main job families, the degrees and skills each needs, and where to find NASA, ESA and industry internships.",
    keywords: "space careers, how to become astronaut, aerospace engineer career, NASA careers, SpaceX jobs, astronaut requirements, space industry jobs, space scientist salary, space internships, aerospace engineering degree",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/orbital-mechanics": {
    path: "/learn/orbital-mechanics",
    title: "Orbital Mechanics for Beginners: Lesson Path Hub",
    description: "Orbital mechanics for beginners: start with gravity and speed, then follow the numbered lesson path from Newton to Hohmann transfers and Lagrange points.",
    keywords: "orbital mechanics for beginners, learn orbital mechanics free, how satellites orbit Earth, Kepler three laws explained simply, Kepler first law ellipse, Kepler second law equal areas, Kepler third law T squared a cubed, LEO MEO GEO explained for students, orbital velocity formula v equals root mu over r, Newton law of gravitation, gravity and orbits explained, why dont satellites fall, orbital mechanics tutorial pdf, space physics for students, how to learn orbital mechanics, vis-viva equation explained, Hohmann transfer orbit formula, escape velocity Earth, orbital period formula, semi-major axis, eccentricity, perigee apogee, circular orbit, elliptical orbit, delta v budget",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/blog": {
    path: "/blog",
    title: "Space Blog: Orbits, NASA Missions and Science Explainers",
    description: "Space blog with orbit explainers, NASA and SpaceX mission notes, astronomy lessons and robotics features, sorted by category and updated weekly.",
    keywords: "space blog, space news today 2026, NASA news Artemis, ISS news, Starlink satellite news, Mars rover Perseverance, James Webb telescope discoveries, space facts for students, satellite tutorials how satellites work, astronomy lessons free, orbital mechanics blog, space physics explained, space exploration news, daily space updates, space news 2026, AGI research blog, artificial general intelligence space, robot engineering NASA Valkyrie, cancelled DRACO program, swarm robotics blog, SpaceX Starship news, Kepler laws explained, vis-viva equation tutorial, how GPS works, how ISS works, black hole explained",
    ogTitle: "Space Blog: Orbits, NASA Missions and Science Explainers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/recommended-books": {
    path: "/recommended-books",
    title: "Best Space Books: Orbital Mechanics, NASA and Astronomy",
    description: "Recommended space books for every level: orbital mechanics textbooks, astronaut memoirs, NASA histories and astronomy guides, with who each suits.",
    keywords: "space books, orbital mechanics books, astrophysics books, aerospace engineering books, NASA books, space science books, physics books for students, recommended space books",
    ogTitle: "Best Space Books: Orbital Mechanics, NASA and Astronomy",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/space-shop": {
    path: "/space-shop",
    title: "Space Gifts: NASA T-Shirts, Models, Toys and Books",
    description: "Space gift ideas: NASA t-shirts, rocket and shuttle models, science toys and books, picked for space fans of every age. Links go to Amazon.",
    keywords: "NASA t-shirt, NASA toy, space toy, LEGO NASA, orbital mechanics book, NASA merchandise, space shop",
    ogTitle: "Space Gifts: NASA T-Shirts, Models, Toys and Books",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/nasa-study-guide": {
    path: "/learn/nasa-study-guide",
    title: "NASA Study Guide: Missions, Orbits and Key Numbers",
    description: "A NASA study guide with a mission timeline, the orbit numbers worth memorising, practice questions with answers, and free tools to test yourself.",
    keywords: "space study, space study guide, NASA, aerospace engineering, space missions, orbital mechanics study, space for students",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-satellites-work": {
    path: "/learn/how-satellites-work",
    title: "How Do Satellites Work? Orbits, Power and Signals",
    description: "How satellites stay up, what keeps them powered and pointed, how they send data to the ground, and which orbit each job needs, with worked numbers.",
    keywords: "why dont satellites fall, how satellites work, LEO MEO GEO explained, satellite orbit explained, how GPS works, Starlink orbit altitude, ISS orbit, gravity and satellites, orbital velocity explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/astronomy-for-kids": {
    path: "/learn/astronomy-for-kids",
    title: "Astronomy for Kids: Planets, Moon and Stars Made Simple",
    description: "Astronomy for kids: easy facts about the Sun, Moon, planets and stars, with size comparisons, a planet weight game and a 3D orbit to explore together.",
    keywords: "astronomy for kids, space for kids, solar system kids, space learning kids",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/nasa-for-students": {
    path: "/learn/nasa-for-students",
    title: "NASA Resources for Students: Internships and Study Topics",
    description: "NASA resources for students: core study topics, internship and career paths, and free tools for orbital mechanics, from high school to graduate level.",
    keywords: "space for students, orbital mechanics students, space internships, space careers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/space-news": {
    path: "/space-news",
    title: "Space News Today: Daily NASA, ESA and SpaceX Updates",
    description: "Daily space news from NASA, ESA and SpaceX in short summaries, with links to the mission, planet and orbit pages that explain the science behind each.",
    keywords: "space news, space news today 2026, what is happening in space today, Artemis II launch date 2026, ISS news crew rotation, Mars rover Perseverance news, James Webb telescope new images 2026, SpaceX news Starship launch, SpaceX Falcon 9 launch schedule, NASA news today, space mission updates latest, daily space news, space exploration 2026 timeline, astronomy news discoveries, Starlink launch date, Europa Clipper mission, lunar Gateway construction, space debris news, rocket launch schedule 2026, ISRO Chandrayaan, China space station Tiangong",
    ogTitle: "Space News Today: Daily NASA, ESA and SpaceX Updates",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/nasa-for-kids": {
    path: "/learn/nasa-for-kids",
    title: "NASA for Kids: Astronauts, Rockets and the Moon Landing",
    description: "NASA for kids: who astronauts are, how rockets reach space, the Moon landing story and Mars rovers, explained simply with games and quizzes.",
    keywords: "space for kids, astronomy for kids, space learning kids",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/ai-in-aerospace": {
    path: "/ai-in-aerospace",
    title: "AI in Aerospace – MPC, LQR, Space AGI, Delayed MDP, Autonomous Satellites | Orbital Simulator Hub",
    description: "Mission-grade AI in space: Model Predictive Control (MPC), Linear Quadratic Regulator (LQR), Space AGI five pillars, delayed MDP for Mars. Autonomous orbit determination, collision avoidance, Mars rover AI. ChatGPT, Claude, Ollama. Free learning hub.",
    keywords: "AI in aerospace, AI in space, Space AGI, MPC satellite control, LQR orbital mechanics, delayed MDP Mars, autonomous spacecraft, AI satellites, collision avoidance AI, Mars rover AI, reinforcement learning space, model predictive control orbit, Pontryagin maximum principle, FDIR spacecraft, anomaly detection AI, SpaceX AI, NASA AI missions",
    ogTitle: "AI in Aerospace – MPC, LQR, Space AGI, Autonomous Satellites",
    lastUpdated: "2026-02-25T00:00:00Z",
  },
  "/ai-in-space": {
    path: "/ai-in-space",
    title: "AI in Space: Satellites, Rovers and Mission Planning",
    description: "How AI is used in space today: autonomous satellite navigation, Mars rover driving, mission planning, collision avoidance and agency programs.",
    keywords: "AI in space, Space AGI, MPC LQR, autonomous spacecraft, AI satellites, Mars rover AI",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/satellite-tutorial": {
    path: "/learn/satellite-tutorial",
    title: "Satellite Tutorials: Step-by-Step Guides for Students",
    description: "An index of free satellite tutorials: how satellites work, GPS, the ISS, Starlink, launch and orbit types, each paired with a 3D simulator exercise.",
    keywords: "satellite tutorial, how satellites work, satellite tutorials, learn satellites, GPS tutorial, orbital mechanics tutorial",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/space-quiz": {
    path: "/space-quiz",
    title: "Space Quiz: Test Your Knowledge of Planets and Orbits",
    description: "Free space quizzes for all ages: planets, astronauts, missions and orbital mechanics. Instant answers with short explanations and links to learn more.",
    keywords: "space quiz, space quiz for kids, orbital mechanics quiz, astronomy quiz",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/astronauts": {
    path: "/astronauts",
    title: "Astronaut Database: Profiles of Moonwalkers and Pioneers",
    description: "Browse astronaut profiles: all 12 Apollo moonwalkers plus space pioneers like Gagarin, Glenn, Ride and Jemison, with missions, EVAs and time in space.",
    keywords: "astronaut database, all astronauts list, how many astronauts walked on the moon, Neil Armstrong first man on moon, Buzz Aldrin moonwalker, Apollo 11 crew members, 12 moonwalkers names, ISS astronauts current, space missions by astronaut, astronaut biography profiles, who walked on moon first, all astronaut names, NASA astronauts list, female astronauts in space, astronaut facts for kids, Yuri Gagarin first human in space, Sally Ride first American woman, John Glenn, Alan Shepard, Apollo 17 Gene Cernan Harrison Schmitt, how to become an astronaut, astronaut training",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/planets": {
    path: "/planets",
    title: "Planet Facts and Your Weight on Other Planets",
    description: "Compare all eight planets plus the Moon and Pluto: size, gravity, distance and year length, and find out what you would weigh on each world.",
    keywords: "planet explorer, solar system planets facts, all 8 planets data, Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune, planet facts for kids, planet distance from Sun chart, planet gravity comparison, how much would I weigh on Mars calculator, how much would I weigh on Jupiter, planet quiz for kids, solar system for students, Mars facts water, Jupiter Great Red Spot, Saturn rings, planet atmosphere, planet temperature, planet moons count, dwarf planet Pluto, Moon facts distance, planets in order from sun, smallest planet Mercury, largest planet Jupiter, planet orbital period, space for kids planets",
    ogTitle: "Planet Facts and Your Weight on Other Planets",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/missions": {
    path: "/missions",
    title: "Space Mission Database: Vostok to Apollo and the Shuttle",
    description: "Explore crewed missions from Vostok 1 to Apollo 17 and the first Space Shuttle flights: crews, dates, durations, landing sites and key events.",
    keywords: "space missions, Apollo missions, Apollo 11, Moon landing missions, space missions history, Gemini missions, Mercury missions, Space Shuttle missions",
    ogTitle: "Space Mission Database: Vostok to Apollo and the Shuttle",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/artifacts": {
    path: "/artifacts",
    title: "Moon Rocks and Space Samples: What Humans Brought Back",
    description: "What humans have brought back from space: 382 kg of Apollo Moon rock, Luna and Chang'e samples, and asteroid material from Hayabusa2 and OSIRIS-REx.",
    keywords: "lunar samples, Moon rocks, Apollo samples, what astronauts brought back, Hayabusa2 samples, OSIRIS-REx Bennu, Stardust comet, space samples, lunar geology",
    ogTitle: "Moon Rocks and Space Samples: What Humans Brought Back",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/lunar-geology": {
    path: "/learn/lunar-geology",
    title: "Lunar Geology: Apollo Landing Sites and Moon Rock Types",
    description: "Lunar geology from the Apollo sites: maria basalts, highland anorthosite, breccias, the Fra Mauro Formation, and what each mission's rocks revealed.",
    keywords: "Fra Mauro formation, lunar geology, Apollo landing sites, Moon geology, Imbrium Basin, lunar breccia, anorthosite, KREEP, Moon rocks, lunar geological timeline, Apollo 14 geology",
    ogTitle: "Lunar Geology: Apollo Landing Sites and Moon Rock Types",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-solar-system-works": {
    path: "/learn/how-solar-system-works",
    title: "How the Solar System Works: Orbits, Gravity and Planets",
    description: "How the solar system works: why planets orbit the Sun, how far and fast each one goes, and what sets the length of a year, with an animated 3D model.",
    keywords: "how solar system works, planet orbits, solar system gravity, Kepler laws, solar system for students",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/astrophysics": {
    path: "/learn/astrophysics",
    title: "Astrophysics Basics: Stars, Black Holes and Dark Energy",
    description: "A plain-English astrophysics primer: how stars fuse hydrogen, what black holes are, the evidence for dark matter and dark energy, and the Big Bang.",
    keywords: "astrophysics, stars, galaxies, black holes, dark matter, cosmology, stellar evolution, space physics",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/quantum-physics": {
    path: "/learn/quantum-physics",
    title: "Quantum Physics Basics: Duality, Uncertainty, Entanglement",
    description: "Quantum physics basics: wave-particle duality, the uncertainty principle, the Schrödinger equation, superposition and entanglement, explained step by step.",
    keywords: "quantum physics, quantum mechanics, wave-particle duality, quantum entanglement, quantum space, quantum GPS",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/aerodynamics": {
    path: "/learn/aerodynamics",
    title: "Rocket Aerodynamics: Drag, Max-Q and Re-entry Heating",
    description: "How air shapes spaceflight: drag on ascent, why rockets throttle at max-Q, shock waves at hypersonic speed, and how heat shields survive re-entry.",
    keywords: "aerodynamics, lift and drag, Bernoulli principle, rocket aerodynamics, re-entry physics, spacecraft design",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/compare/orbits": {
    path: "/compare/orbits",
    title: "LEO vs MEO vs GEO: Orbit Altitude, Speed and Period",
    description: "LEO vs MEO vs GEO side by side: altitude, speed, period, latency and typical satellites in each orbit, with a 3D view to compare them yourself.",
    keywords: "compare orbits, LEO vs MEO vs GEO, orbit comparison, satellite orbit types, orbit altitude comparison",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/missions/timeline": {
    path: "/missions/timeline",
    title: "Space Exploration Timeline: Sputnik to Artemis",
    description: "Key moments in spaceflight from Sputnik in 1957 through Vostok, Apollo, the Shuttle and the ISS to Artemis, on one scrollable timeline.",
    keywords: "space mission timeline, Apollo timeline, space history, mission history, Sputnik to Artemis",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/simulator/ai-astronaut-robot": {
    path: "/simulator/ai-astronaut-robot",
    title: "AI Astronaut Robot Simulator: Build and Task a Space Robot",
    description: "Build a space robot, pick an environment and assign tasks to see how sensors, planning and autonomy work for robots on the ISS, Moon and Mars.",
    keywords: "AI astronaut robot simulator, space robot simulator, humanoid robot space, build space robot online, space AGI robotics, NASA Valkyrie robot, Robonaut 2, Mars rover AI, ISS robot, computer vision space, robot engineering, space robotics training, autonomous robot space, AI humanoid robot, robot manipulation space, bipedal robot Mars, space construction robot, swarm robotics orbit",
    ogTitle: "AI Astronaut Robot Simulator: Build and Task a Space Robot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/quantum-space-agi": {
    path: "/quantum-space-agi",
    title: "Quantum Navigation Lab: Curvature-Aware Probe Guidance",
    description: "An educational lab comparing a classical navigation baseline with curvature-aware guidance for a probe near a black hole, with a safety shield.",
    keywords: "quantum space AGI, quantum navigation space, black hole simulator, Schwarzschild metric, Kerr black hole, wormhole simulator, quantum computing space, general relativity simulator, curvature navigation, quantum assist planner, event horizon simulation, tidal forces simulator, spacetime curvature, gravitational lensing, quantum gravity",
    ogTitle: "Quantum Navigation Lab: Curvature-Aware Probe Guidance",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-gps-works": {
    path: "/learn/how-gps-works",
    title: "GPS Satellites Explained: Orbit, Number and How They Work",
    description: "GPS satellites orbit at 20,200 km, circle Earth twice a day at about 3.87 km/s, and need 4 in view to fix your position. See the orbit in 3D, free.",
    keywords: "how GPS works, GPS satellite trilateration, GPS atomic clock, GPS relativistic correction, satellite navigation, GPS accuracy, 31 GPS satellites, MEO orbit GPS, GPS signal travel time, how does GPS calculate position",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-iss-works": {
    path: "/learn/how-iss-works",
    title: "How the ISS Stays in Orbit: Altitude, Speed and Period",
    description: "The ISS flies about 400 km up at 7.66 km/s and laps Earth every 92 minutes. See why it needs reboosts, how it was built, and how crews live aboard.",
    keywords: "how ISS works, International Space Station, ISS life support, ISS orbit altitude 408 km, ISS speed 7.66 km/s, ISS crew, ISS solar panels, ISS modules, space station science, ISS experiments, microgravity research",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-starlink-works": {
    path: "/learn/how-starlink-works",
    title: "How Starlink Works: Satellite Internet in Low Earth Orbit",
    description: "How Starlink delivers internet from low Earth orbit: shell altitudes near 550 km, laser links, user dishes, and why low orbit cuts latency.",
    keywords: "how Starlink works, Starlink satellite internet, SpaceX Starlink constellation, Starlink LEO orbit, satellite internet explained, Starlink phased array, Starlink laser links, Starlink coverage, low latency satellite internet, Starlink 6000 satellites",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-spacex-lands-rockets": {
    path: "/learn/how-spacex-lands-rockets",
    title: "How SpaceX Lands Rockets: Falcon 9 Boostback to Touchdown",
    description: "How a Falcon 9 booster flips, relights for the boostback and entry burns, steers with grid fins, and lands on a drone ship, with the physics explained.",
    keywords: "how SpaceX lands rockets, Falcon 9 landing, rocket landing explained, SpaceX reusability, boostback burn, reentry burn, landing burn, grid fins, SpaceX drone ship, Starship catch, rocket propulsive landing",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-mars-rovers-work": {
    path: "/learn/how-mars-rovers-work",
    title: "How Mars Rovers Work: Landing, Driving and Science",
    description: "How Perseverance and Curiosity reach Mars, survive entry, descent and landing, drive themselves with AutoNav, and run their science instruments.",
    keywords: "how Mars rovers work, Perseverance rover, Curiosity rover, Mars rover autonomous navigation, RTG nuclear power Mars, Mars sample return, Mars helicopter Ingenuity, Spirit Opportunity rover, Mars rover communication delay",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/how-nasa-launches-satellite": {
    path: "/learn/how-nasa-launches-satellite",
    title: "How Rockets Launch Satellites: Stages to Orbit Insertion",
    description: "Step by step: how a rocket carries a satellite from the pad to orbit, why it uses stages, the gravity turn, and the burn that sets the final orbit.",
    keywords: "how NASA launches satellites, satellite launch process, rocket launch explained, orbit insertion, fairing separation, launch countdown, satellite clean room, launch vehicle selection, Delta V budget launch",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/research/space-agi-doctrine": {
    path: "/research/space-agi-doctrine",
    title: "Spacecraft Autonomy Levels: From Ground Control to Onboard",
    description: "How much a spacecraft decides for itself: ESA's E1-E4 autonomy levels, light-time limits, and real onboard autonomy from Deep Space 1 to Perseverance.",
    keywords: "Space-AGI doctrine, autonomous space intelligence, spacecraft autonomy principles, space AI engineering, delayed communication space, self-healing spacecraft, space intelligence framework, autonomous navigation principles",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/experiments": {
    path: "/learn/experiments",
    title: "Orbit Experiments for Kids: 5 Classroom Space Activities",
    description: "Five hands-on orbit experiments for home or class: ball on a string, drop vs throw, paper rockets, a gravity well and a pendulum, with real numbers.",
    keywords: "space experiments, ISS science experiments, microgravity research, space biology, crystal growth space, combustion science space, fluid physics microgravity, space station experiments, zero gravity experiments",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/space-questions": {
    path: "/learn/space-questions",
    title: "Space Questions Answered: Floating, Falling and Orbits",
    description: "Short, accurate answers to common space questions: why satellites don't fall, why the Moon doesn't crash into Earth, why astronauts float, and more.",
    keywords: "space questions, why dont satellites fall, how fast is light, what is zero gravity, how do astronauts breathe, space FAQ, space questions for kids, astronomy questions answered, why is space dark, can you hear sound in space",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/learn/formulas": {
    path: "/learn/formulas",
    title: "Newton's Formulas Playground: F = ma and Gravity Tools",
    description: "Practice Newton's formulas with live calculators: F = ma, weight on other planets, universal gravitation and momentum, plus a quick reference table.",
    keywords: "newton formulas calculator",
    ogTitle: "Newton's Formulas Playground: F = ma and Gravity Tools",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/learn/newton": {
    path: "/learn/newton",
    title: "Newton's Three Laws of Motion: Simple Examples",
    description: "Newton's three laws of motion in plain words: inertia, F = ma, and action and reaction, each with an everyday example and a spaceflight example.",
    keywords: "newton's three laws of motion",
    ogTitle: "Newton's Three Laws of Motion: Simple Examples",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/learn/quantum-physics-nasa": {
    path: "/learn/quantum-physics-nasa",
    title: "How NASA Uses Quantum Physics: Clocks, Sensors, Comms",
    description: "How NASA uses quantum physics today: atomic clocks for GPS and deep-space navigation, cold-atom sensors, quantum links and early quantum computing.",
    keywords: "nasa quantum physics",
    ogTitle: "How NASA Uses Quantum Physics: Clocks, Sensors, Comms",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/learn/quantum-space": {
    path: "/learn/quantum-space",
    title: "Quantum Technology in Space: A Topic Guide",
    description: "A short guide to quantum technology in space: atomic clocks, gravity sensors, quantum key distribution and quantum computing, with links to each topic.",
    keywords: "quantum technology in space",
    ogTitle: "Quantum Technology in Space: A Topic Guide",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/learn/what-is-moon": {
    path: "/learn/what-is-moon",
    title: "What Is the Moon? Facts, Orbit, Phases and Formation",
    description: "What is the Moon? Size, distance and gravity, how it formed, why it has phases and causes tides, and the math of its 27.3-day orbit around Earth.",
    keywords: "what is the moon",
    ogTitle: "What Is the Moon? Facts, Orbit, Phases and Formation",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/alan-bean": {
    path: "/astronauts/alan-bean",
    title: "Alan Bean: Apollo 12 Moonwalker, Skylab Commander, Artist",
    description: "Alan Bean was the fourth person on the Moon (Apollo 12, 1969), commanded the Skylab 3 crew, and later painted the lunar surface. Full profile and missions.",
    keywords: "alan bean astronaut",
    ogTitle: "Alan Bean: Apollo 12 Moonwalker, Skylab Commander, Artist",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/alan-shepard": {
    path: "/astronauts/alan-shepard",
    title: "Alan Shepard: First American in Space and Apollo 14 Leader",
    description: "Alan Shepard became the first American in space on Freedom 7 in 1961, then commanded Apollo 14 and hit golf balls on the Moon. Profile and missions.",
    keywords: "alan shepard",
    ogTitle: "Alan Shepard: First American in Space and Apollo 14 Leader",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/buzz-aldrin": {
    path: "/astronauts/buzz-aldrin",
    title: "Buzz Aldrin: Apollo 11 Lunar Module Pilot and Moonwalker",
    description: "Buzz Aldrin, Apollo 11 lunar module pilot, became the second person to walk on the Moon in July 1969 after a record-setting Gemini 12 spacewalk.",
    keywords: "buzz aldrin",
    ogTitle: "Buzz Aldrin: Apollo 11 Lunar Module Pilot and Moonwalker",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/charles-duke": {
    path: "/astronauts/charles-duke",
    title: "Charles Duke: Apollo 16 Moonwalker and Apollo 11 CAPCOM",
    description: "Charlie Duke was the Apollo 11 CAPCOM who answered 'Tranquility Base' and, at 36, the youngest moonwalker on Apollo 16. Full profile and missions.",
    keywords: "charles duke astronaut",
    ogTitle: "Charles Duke: Apollo 16 Moonwalker and Apollo 11 CAPCOM",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/chris-hadfield": {
    path: "/astronauts/chris-hadfield",
    title: "Chris Hadfield: Canadian Astronaut and ISS Commander",
    description: "Chris Hadfield made the first Canadian spacewalk, flew three missions and in 2013 became the first Canadian to command the International Space Station.",
    keywords: "chris hadfield",
    ogTitle: "Chris Hadfield: Canadian Astronaut and ISS Commander",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/david-scott": {
    path: "/astronauts/david-scott",
    title: "David Scott: Apollo 15 Commander and Gemini 8 Pilot",
    description: "David Scott flew Gemini 8, Apollo 9 and commanded Apollo 15, the first mission with a lunar rover, where he dropped a hammer and a feather together.",
    keywords: "david scott astronaut",
    ogTitle: "David Scott: Apollo 15 Commander and Gemini 8 Pilot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/edgar-mitchell": {
    path: "/astronauts/edgar-mitchell",
    title: "Edgar Mitchell: Apollo 14 Lunar Module Pilot",
    description: "Edgar Mitchell flew Apollo 14 in 1971 as lunar module pilot and became the sixth person to walk on the Moon, exploring the Fra Mauro highlands.",
    keywords: "edgar mitchell astronaut",
    ogTitle: "Edgar Mitchell: Apollo 14 Lunar Module Pilot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/gene-cernan": {
    path: "/astronauts/gene-cernan",
    title: "Gene Cernan: Apollo 17 Commander, Last Man on the Moon",
    description: "Eugene Cernan flew Gemini 9A and Apollo 10, then commanded Apollo 17 in December 1972, the last person to leave footprints on the Moon.",
    keywords: "gene cernan",
    ogTitle: "Gene Cernan: Apollo 17 Commander, Last Man on the Moon",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/harrison-schmitt": {
    path: "/astronauts/harrison-schmitt",
    title: "Harrison Schmitt: Geologist Who Walked on the Moon",
    description: "Harrison 'Jack' Schmitt, a geologist, flew Apollo 17 as the only professional scientist to walk on the Moon, and later served as a US senator.",
    keywords: "harrison schmitt",
    ogTitle: "Harrison Schmitt: Geologist Who Walked on the Moon",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/james-irwin": {
    path: "/astronauts/james-irwin",
    title: "James Irwin: Apollo 15 Moonwalker and Lunar Rover Pilot",
    description: "James Irwin flew Apollo 15 in 1971, drove the first lunar rover with David Scott, and helped collect the Genesis Rock at Hadley-Apennine.",
    keywords: "james irwin astronaut",
    ogTitle: "James Irwin: Apollo 15 Moonwalker and Lunar Rover Pilot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/john-glenn": {
    path: "/astronauts/john-glenn",
    title: "John Glenn: First American to Orbit Earth, Friendship 7",
    description: "John Glenn orbited Earth three times on Friendship 7 in February 1962, later became a US senator, and flew again on the Space Shuttle at age 77.",
    keywords: "john glenn",
    ogTitle: "John Glenn: First American to Orbit Earth, Friendship 7",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/john-young": {
    path: "/astronauts/john-young",
    title: "John Young: Gemini, Apollo 16 and First Shuttle Commander",
    description: "John Young flew six missions across Gemini, Apollo and the Shuttle: he walked on the Moon on Apollo 16 and commanded STS-1, the first shuttle flight.",
    keywords: "john young astronaut",
    ogTitle: "John Young: Gemini, Apollo 16 and First Shuttle Commander",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/mae-jemison": {
    path: "/astronauts/mae-jemison",
    title: "Mae Jemison: First African American Woman in Space",
    description: "Mae Jemison, physician and engineer, became the first African American woman in space aboard Endeavour on STS-47 in September 1992. Profile and mission.",
    keywords: "mae jemison",
    ogTitle: "Mae Jemison: First African American Woman in Space",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/michael-collins": {
    path: "/astronauts/michael-collins",
    title: "Michael Collins: Apollo 11 Command Module Pilot",
    description: "Michael Collins orbited the Moon alone in Columbia while Armstrong and Aldrin walked below on Apollo 11, after flying and spacewalking on Gemini 10.",
    keywords: "michael collins astronaut",
    ogTitle: "Michael Collins: Apollo 11 Command Module Pilot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/neil-armstrong": {
    path: "/astronauts/neil-armstrong",
    title: "Neil Armstrong: First Person to Walk on the Moon",
    description: "Neil Armstrong commanded Apollo 11 and stepped onto the Moon on July 20, 1969, after flying the first docking in space on Gemini 8. Profile and missions.",
    keywords: "neil armstrong",
    ogTitle: "Neil Armstrong: First Person to Walk on the Moon",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/pete-conrad": {
    path: "/astronauts/pete-conrad",
    title: "Pete Conrad: Apollo 12 Commander and Third Moonwalker",
    description: "Charles 'Pete' Conrad flew Gemini 5 and 11, commanded Apollo 12 as the third person on the Moon, and led the first crew to repair Skylab in orbit.",
    keywords: "pete conrad",
    ogTitle: "Pete Conrad: Apollo 12 Commander and Third Moonwalker",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/sally-ride": {
    path: "/astronauts/sally-ride",
    title: "Sally Ride: First American Woman in Space on STS-7",
    description: "Sally Ride became the first American woman in space on Challenger's STS-7 in June 1983, flew again on STS-41G, and later championed science education.",
    keywords: "sally ride",
    ogTitle: "Sally Ride: First American Woman in Space on STS-7",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/astronauts/yuri-gagarin": {
    path: "/astronauts/yuri-gagarin",
    title: "Yuri Gagarin: First Human in Space on Vostok 1",
    description: "Yuri Gagarin became the first human in space on April 12, 1961, completing one orbit of Earth in about 108 minutes aboard Vostok 1. Profile and flight.",
    keywords: "yuri gagarin",
    ogTitle: "Yuri Gagarin: First Human in Space on Vostok 1",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/earth": {
    path: "/planets/earth",
    title: "Earth Facts: Gravity, Size, Orbit and Atmosphere",
    description: "Earth facts: 9.81 m/s² surface gravity, 12,742 km diameter, a 365.25-day orbit at 1 AU, and the atmosphere and magnetic field that protect life.",
    keywords: "earth facts",
    ogTitle: "Earth Facts: Gravity, Size, Orbit and Atmosphere",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/jupiter": {
    path: "/planets/jupiter",
    title: "Jupiter Facts: Gravity, Size, Moons and Great Red Spot",
    description: "Jupiter facts: 2.5 times Earth's gravity, a 12-year orbit, the Great Red Spot and dozens of moons including Europa, Ganymede, Io and Callisto.",
    keywords: "jupiter facts",
    ogTitle: "Jupiter Facts: Gravity, Size, Moons and Great Red Spot",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/mars": {
    path: "/planets/mars",
    title: "Mars Facts: Gravity, Distance, Day Length and Rovers",
    description: "Mars facts: 38% of Earth's gravity, a 24.6-hour day, a 687-day year, and the rovers exploring it. See your weight on Mars and how far away it is.",
    keywords: "mars facts",
    ogTitle: "Mars Facts: Gravity, Distance, Day Length and Rovers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/mercury": {
    path: "/planets/mercury",
    title: "Mercury Facts: Smallest Planet, Gravity and 88-Day Year",
    description: "Mercury facts: the smallest planet and closest to the Sun, 38% of Earth's gravity, an 88-day year and surface temperatures from -180 to 430 °C.",
    keywords: "mercury planet facts",
    ogTitle: "Mercury Facts: Smallest Planet, Gravity and 88-Day Year",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/moon": {
    path: "/planets/moon",
    title: "Moon Data Sheet: Gravity, Distance and Orbit Numbers",
    description: "The Moon by the numbers: 1.62 m/s² gravity (about 1/6 of Earth's), 384,400 km average distance, a 27.3-day orbit and a 3,474 km diameter.",
    keywords: "moon gravity and distance",
    ogTitle: "Moon Data Sheet: Gravity, Distance and Orbit Numbers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/neptune": {
    path: "/planets/neptune",
    title: "Neptune Facts: Gravity, Winds and a 165-Year Orbit",
    description: "Neptune facts: the farthest planet, 1.1 times Earth's gravity, the fastest winds in the solar system, and a 165-year orbit 30 AU from the Sun.",
    keywords: "neptune facts",
    ogTitle: "Neptune Facts: Gravity, Winds and a 165-Year Orbit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/pluto": {
    path: "/planets/pluto",
    title: "Pluto Facts: Dwarf Planet Gravity, Orbit and New Horizons",
    description: "Pluto facts: why it is a dwarf planet, 6% of Earth's gravity, a 248-year orbit, and what New Horizons found when it flew past in July 2015.",
    keywords: "pluto facts",
    ogTitle: "Pluto Facts: Dwarf Planet Gravity, Orbit and New Horizons",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/saturn": {
    path: "/planets/saturn",
    title: "Saturn Facts: Rings, Gravity, Moons and a 29-Year Orbit",
    description: "Saturn facts: rings of ice and rock, gravity close to Earth's, a 29-year orbit, and moons like Titan and Enceladus that may hold liquid water.",
    keywords: "saturn facts",
    ogTitle: "Saturn Facts: Rings, Gravity, Moons and a 29-Year Orbit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/uranus": {
    path: "/planets/uranus",
    title: "Uranus Facts: Sideways Tilt, Gravity and an 84-Year Orbit",
    description: "Uranus facts: a planet tipped about 98 degrees on its side, gravity about 90% of Earth's, an 84-year orbit and an icy, methane-blue atmosphere.",
    keywords: "uranus facts",
    ogTitle: "Uranus Facts: Sideways Tilt, Gravity and an 84-Year Orbit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/planets/venus": {
    path: "/planets/venus",
    title: "Venus Facts: Hottest Planet, Pressure and Gravity",
    description: "Venus facts: the hottest planet at about 465 °C, crushing pressure 92 times Earth's, gravity 90% of ours, and a day longer than its year.",
    keywords: "venus facts",
    ogTitle: "Venus Facts: Hottest Planet, Pressure and Gravity",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-11": {
    path: "/missions/apollo-11",
    title: "Apollo 11 Mission: Crew, Timeline and Moon Landing",
    description: "Apollo 11 timeline: launch on July 16, 1969, landing at Tranquility Base on July 20, two and a half hours on the surface, and splashdown on July 24.",
    keywords: "apollo 11 mission",
    ogTitle: "Apollo 11 Mission: Crew, Timeline and Moon Landing",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-12": {
    path: "/missions/apollo-12",
    title: "Apollo 12 Mission: Lightning Launch and Surveyor 3 Visit",
    description: "Apollo 12 survived two lightning strikes at launch in November 1969, then landed a short walk from the Surveyor 3 probe in the Ocean of Storms.",
    keywords: "apollo 12 mission",
    ogTitle: "Apollo 12 Mission: Lightning Launch and Surveyor 3 Visit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-14": {
    path: "/missions/apollo-14",
    title: "Apollo 14 Mission: Fra Mauro Landing and Shepard's Golf",
    description: "Apollo 14 (February 1971) reached the Fra Mauro highlands after Apollo 13's abort, carried Alan Shepard back to space and hit golf balls on the Moon.",
    keywords: "apollo 14 mission",
    ogTitle: "Apollo 14 Mission: Fra Mauro Landing and Shepard's Golf",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-15": {
    path: "/missions/apollo-15",
    title: "Apollo 15 Mission: First Lunar Rover at Hadley Rille",
    description: "Apollo 15 (July 1971) brought the first lunar roving vehicle to Hadley-Apennine, stayed three days on the Moon and returned the Genesis Rock.",
    keywords: "apollo 15 mission",
    ogTitle: "Apollo 15 Mission: First Lunar Rover at Hadley Rille",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-16": {
    path: "/missions/apollo-16",
    title: "Apollo 16 Mission: Descartes Highlands Exploration",
    description: "Apollo 16 (April 1972) was the only Apollo landing in the central lunar highlands, with John Young and Charlie Duke exploring the Descartes region.",
    keywords: "apollo 16 mission",
    ogTitle: "Apollo 16 Mission: Descartes Highlands Exploration",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/apollo-17": {
    path: "/missions/apollo-17",
    title: "Apollo 17 Mission: Last Crewed Moon Landing, 1972",
    description: "Apollo 17 (December 1972) was the last crewed Moon landing: three days at Taurus-Littrow, a geologist on the surface and a record haul of lunar samples.",
    keywords: "apollo 17 mission",
    ogTitle: "Apollo 17 Mission: Last Crewed Moon Landing, 1972",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/freedom-7": {
    path: "/missions/freedom-7",
    title: "Freedom 7: Alan Shepard's First US Spaceflight, 1961",
    description: "Freedom 7 carried Alan Shepard on a 15-minute suborbital flight on May 5, 1961, making him the first American in space. Crew, timeline and key facts.",
    keywords: "freedom 7",
    ogTitle: "Freedom 7: Alan Shepard's First US Spaceflight, 1961",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/friendship-7": {
    path: "/missions/friendship-7",
    title: "Friendship 7: John Glenn's Three Orbits of Earth",
    description: "On February 20, 1962, John Glenn flew Friendship 7 around Earth three times in under five hours, the first US orbital flight. Timeline and key facts.",
    keywords: "friendship 7",
    ogTitle: "Friendship 7: John Glenn's Three Orbits of Earth",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/gemini-8": {
    path: "/missions/gemini-8",
    title: "Gemini 8: First Docking in Space and an Emergency Return",
    description: "Gemini 8 (March 1966) made the first docking of two spacecraft, then a stuck thruster sent it spinning and Armstrong and Scott had to abort early.",
    keywords: "gemini 8",
    ogTitle: "Gemini 8: First Docking in Space and an Emergency Return",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/sts-1": {
    path: "/missions/sts-1",
    title: "STS-1: First Space Shuttle Flight of Columbia, 1981",
    description: "STS-1 launched Columbia on April 12, 1981 with John Young and Robert Crippen, testing the first reusable orbiter for two days before a runway landing.",
    keywords: "sts-1",
    ogTitle: "STS-1: First Space Shuttle Flight of Columbia, 1981",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/sts-7": {
    path: "/missions/sts-7",
    title: "STS-7: Sally Ride's Shuttle Mission on Challenger, 1983",
    description: "STS-7 flew Challenger in June 1983, carrying Sally Ride as the first American woman in space and deploying two communications satellites.",
    keywords: "sts-7",
    ogTitle: "STS-7: Sally Ride's Shuttle Mission on Challenger, 1983",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/missions/vostok-1": {
    path: "/missions/vostok-1",
    title: "Vostok 1: Yuri Gagarin's Flight, First Human in Orbit",
    description: "Vostok 1 launched Yuri Gagarin on April 12, 1961 for a single orbit of about 108 minutes, the first human spaceflight. Timeline, craft and facts.",
    keywords: "vostok 1",
    ogTitle: "Vostok 1: Yuri Gagarin's Flight, First Human in Orbit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/aerodynamics": {
    path: "/blog/category/aerodynamics",
    title: "Aerodynamics Articles: Lift, Drag and Hypersonic Flight",
    description: "Aerodynamics articles: how lift really works, drag and max-Q on launch, hypersonic flight and re-entry heating, written for students and engineers.",
    keywords: "aerodynamics articles",
    ogTitle: "Aerodynamics Articles: Lift, Drag and Hypersonic Flight",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/agi-research": {
    path: "/blog/category/agi-research",
    title: "AGI Research Articles: Benchmarks, Reasoning and Safety",
    description: "Articles on AGI research: ARC-AGI benchmarks, neuro-symbolic AI, multi-agent systems and alignment, with a focus on autonomy for spacecraft.",
    keywords: "agi research articles",
    ogTitle: "AGI Research Articles: Benchmarks, Reasoning and Safety",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/astronomy-lessons": {
    path: "/blog/category/astronomy-lessons",
    title: "Astronomy Lessons: Stars, Black Holes and Planets",
    description: "Short astronomy lessons on neutron stars, black holes, Mars and the solar system, each with numbers you can check and links to interactive tools.",
    keywords: "astronomy lessons",
    ogTitle: "Astronomy Lessons: Stars, Black Holes and Planets",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/nasa-news": {
    path: "/blog/category/nasa-news",
    title: "NASA News Articles: Artemis, Webb and Nuclear Propulsion",
    description: "NASA news and analysis: Artemis Moon missions, James Webb discoveries, nuclear propulsion and humanoid robots, with the orbital context explained.",
    keywords: "nasa news articles",
    ogTitle: "NASA News Articles: Artemis, Webb and Nuclear Propulsion",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/quantum-physics": {
    path: "/blog/category/quantum-physics",
    title: "Quantum and Space Articles: Entanglement to Navigation",
    description: "Articles where quantum physics meets spaceflight: entanglement-based links, atomic clocks in navigation satellites and quantum sensors in orbit.",
    keywords: "quantum space articles",
    ogTitle: "Quantum and Space Articles: Entanglement to Navigation",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/robot-engineering": {
    path: "/blog/category/robot-engineering",
    title: "Space Robotics Articles: Humanoids, Swarms, Soft Robots",
    description: "Space robotics articles: NASA's Valkyrie humanoid, robot swarms for orbital construction, soft actuators and AI-based astronaut assistants.",
    keywords: "space robotics articles",
    ogTitle: "Space Robotics Articles: Humanoids, Swarms, Soft Robots",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/satellite-tutorials": {
    path: "/blog/category/satellite-tutorials",
    title: "Satellite Tutorials Blog: Orbits, ISS Speed and GEO",
    description: "Satellite tutorials on the blog: ISS speed, geostationary orbit, LEO vs MEO vs GEO, vis-viva and why satellites don't fall, each with worked numbers.",
    keywords: "satellite tutorials blog",
    ogTitle: "Satellite Tutorials Blog: Orbits, ISS Speed and GEO",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/space-agi": {
    path: "/blog/category/space-agi",
    title: "Space AGI Articles: Autonomy for Spacecraft and Rovers",
    description: "Articles on AI autonomy in space: what space AGI could mean, roadmaps from LEO to interstellar probes, and how orbital autonomy feeds AI research.",
    keywords: "space agi articles",
    ogTitle: "Space AGI Articles: Autonomy for Spacecraft and Rovers",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/space-engineering": {
    path: "/blog/category/space-engineering",
    title: "Space Engineering Articles: CubeSats, Propulsion, Control",
    description: "Space engineering articles: CubeSats for universities, nuclear thermal propulsion, MPC and LQR control for swarms, and the math behind them.",
    keywords: "space engineering articles",
    ogTitle: "Space Engineering Articles: CubeSats, Propulsion, Control",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/category/space-facts": {
    path: "/blog/category/space-facts",
    title: "Space Facts: Surprising Numbers From Across the Universe",
    description: "Surprising space facts with the math behind them: neutron star density, how many satellites orbit Earth, why astronauts float and why Mars is red.",
    keywords: "space facts",
    ogTitle: "Space Facts: Surprising Numbers From Across the Universe",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/quiz/orbital-mechanics": {
    path: "/quiz/orbital-mechanics",
    title: "Orbital Mechanics Quiz: 15 Questions on Satellites",
    description: "Take a 15-question orbital mechanics quiz on gravity, orbital speed, LEO and GEO, escape velocity and transfers. Instant feedback and explanations.",
    keywords: "orbital mechanics quiz",
    ogTitle: "Orbital Mechanics Quiz: 15 Questions on Satellites",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/privacy-policy": {
    path: "/privacy-policy",
    title: "Privacy Policy | Orbital Simulator Hub",
    description: "How Orbital Simulator Hub handles data: what analytics and cookies the site uses, what AstroBot stores, and how to contact us about your privacy.",
    keywords: "orbital simulator hub privacy policy",
    ogTitle: "Privacy Policy | Orbital Simulator Hub",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/a-teaspoon-of-neutron-star-weighs-6-billion-tons-20260402": {
    path: "/blog/a-teaspoon-of-neutron-star-weighs-6-billion-tons-20260402",
    title: "Neutron Star Density: Why a Teaspoon Weighs Billions",
    description: "Why a teaspoon of neutron star would weigh billions of tons: the math of neutron-star density, with mass, radius and a step-by-step calculation.",
    keywords: "neutron star density",
    ogTitle: "Neutron Star Density: Why a Teaspoon Weighs Billions",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/agi-safety-alignment-autonomous-spacecraft-2026": {
    path: "/blog/agi-safety-alignment-autonomous-spacecraft-2026",
    title: "AGI Safety for Autonomous Spacecraft: Alignment Explained",
    description: "How alignment and safety apply to autonomous spacecraft: constraint checking, verification and human override when a probe decides on its own.",
    keywords: "agi safety autonomous spacecraft",
    ogTitle: "AGI Safety for Autonomous Spacecraft: Alignment Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/arc-agi-benchmark-2026-measuring-artificial-general-intelligence": {
    path: "/blog/arc-agi-benchmark-2026-measuring-artificial-general-intelligence",
    title: "ARC-AGI Benchmark 2026: How AGI Progress Is Measured",
    description: "What the ARC-AGI benchmark tests, how scoring works, and what 2026 results say about progress toward artificial general intelligence.",
    keywords: "arc-agi benchmark 2026",
    ogTitle: "ARC-AGI Benchmark 2026: How AGI Progress Is Measured",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/arc-agi-benchmark-measuring-progress-toward-agi-2026": {
    path: "/blog/arc-agi-benchmark-measuring-progress-toward-agi-2026",
    title: "ARC-AGI Results Explained: Abstract Reasoning Tasks",
    description: "Duplicate topic of the ARC-AGI 2026 post: abstract reasoning puzzles, scoring and recent results. Redirect planned to the main benchmark article.",
    keywords: "arc-agi results",
    ogTitle: "ARC-AGI Results Explained: Abstract Reasoning Tasks",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/artemis-ii-launch-pad-ops-february-2026-nasa-begins-countdown": {
    path: "/blog/artemis-ii-launch-pad-ops-february-2026-nasa-begins-countdown",
    title: "Artemis II Launch Pad Ops: February 2026 Fueling Test",
    description: "Artemis II pad operations in February 2026: the wet dress rehearsal fueling test, countdown milestones and what comes next for the crewed lunar flyby.",
    keywords: "artemis ii launch pad",
    ogTitle: "Artemis II Launch Pad Ops: February 2026 Fueling Test",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/artemis-moon-mission-update-2026-humans-returning-to-moon": {
    path: "/blog/artemis-moon-mission-update-2026-humans-returning-to-moon",
    title: "Artemis Mission Update 2026: Schedule and Crew Status",
    description: "Duplicate-intent Artemis update. Merging into the complete Artemis guide so one page covers schedule, crew, SLS and Orion in full detail.",
    keywords: "artemis mission update 2026",
    ogTitle: "Artemis Mission Update 2026: Schedule and Crew Status",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/cubesats-and-nanosatellites-space-access-for-universities-20260403": {
    path: "/blog/cubesats-and-nanosatellites-space-access-for-universities-20260403",
    title: "CubeSats for Universities: Sizes, Costs and Launch Options",
    description: "How universities get to orbit with CubeSats: the 1U to 12U sizes, typical budgets, rideshare launches and what fits in a 10 cm cube.",
    keywords: "cubesats for universities",
    ogTitle: "CubeSats for Universities: Sizes, Costs and Launch Options",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-artemis-moon-mission-works-2026-complete-guide": {
    path: "/blog/how-artemis-moon-mission-works-2026-complete-guide",
    title: "How the Artemis Moon Mission Works: Complete Guide",
    description: "How Artemis works: SLS and Orion, the lunar flyby on Artemis II, the planned landing with a commercial lander, and why the orbit near the Moon matters.",
    keywords: "how artemis works",
    ogTitle: "How the Artemis Moon Mission Works: Complete Guide",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-fast-does-iss-travel-speed-mph-kmh": {
    path: "/blog/how-fast-does-iss-travel-speed-mph-kmh",
    title: "How Fast Does the ISS Travel? 17,100 mph Explained",
    description: "The ISS travels about 7.66 km/s: roughly 27,600 km/h or 17,100 mph. See the conversions, why that speed is needed and how to check it yourself.",
    keywords: "how fast does the iss travel",
    ogTitle: "How Fast Does the ISS Travel? 17,100 mph Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-infinity-math-affects-aerospace-engineering": {
    path: "/blog/how-infinity-math-affects-aerospace-engineering",
    title: "Infinity in Aerospace Math: Limits and Singularities",
    description: "Where infinity shows up in aerospace engineering: limits in calculus, infinite series in orbit theory, and the singularities engineers must avoid.",
    keywords: "infinity in aerospace engineering",
    ogTitle: "Infinity in Aerospace Math: Limits and Singularities",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-iss-orbits-earth-16-times-daily": {
    path: "/blog/how-iss-orbits-earth-16-times-daily",
    title: "Why the ISS Orbits Earth About 16 Times a Day",
    description: "Why the ISS laps Earth about 15.5 times a day: a 92-minute period at 400 km, the sunrise count crews see, and the math. Merging into the ISS guide.",
    keywords: "iss orbits per day",
    ogTitle: "Why the ISS Orbits Earth About 16 Times a Day",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-lift-is-generated-bernoulli-vs-newton-explanations-20260404": {
    path: "/blog/how-lift-is-generated-bernoulli-vs-newton-explanations-20260404",
    title: "How Lift Works: Bernoulli vs Newton Explanations Compared",
    description: "Bernoulli or Newton? How wings really make lift, why both explanations are partly right, and the common myths about equal transit time.",
    keywords: "bernoulli vs newton lift",
    ogTitle: "How Lift Works: Bernoulli vs Newton Explanations Compared",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-many-satellites-are-in-space-2026": {
    path: "/blog/how-many-satellites-are-in-space-2026",
    title: "How Many Satellites Are in Space? 2026 Count by Orbit",
    description: "How many satellites orbit Earth in 2026: active and inactive counts, how many are Starlink, and how they split between LEO, MEO and GEO.",
    keywords: "how many satellites are in space",
    ogTitle: "How Many Satellites Are in Space? 2026 Count by Orbit",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-mpc-and-lqr-control-algorithms-keep-satellite-swarms-safe-20260405": {
    path: "/blog/how-mpc-and-lqr-control-algorithms-keep-satellite-swarms-safe-20260405",
    title: "MPC vs LQR for Satellite Swarms: Control Explained",
    description: "How model predictive control and LQR keep satellite swarms from colliding: cost functions, constraints and when each controller is the better choice.",
    keywords: "mpc vs lqr satellite",
    ogTitle: "MPC vs LQR for Satellite Swarms: Control Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-quantum-physics-helps-satellites-navigate-space": {
    path: "/blog/how-quantum-physics-helps-satellites-navigate-space",
    title: "Quantum Navigation for Satellites: Clocks and Sensors",
    description: "How quantum physics helps satellites navigate: atomic clocks in GNSS, cold-atom accelerometers and quantum gravimeters for navigation without GPS.",
    keywords: "quantum navigation satellites",
    ogTitle: "Quantum Navigation for Satellites: Clocks and Sensors",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-satellites-send-internet-around-the-world": {
    path: "/blog/how-satellites-send-internet-around-the-world",
    title: "How Satellites Send Internet: GEO vs LEO Latency",
    description: "How satellite internet reaches you: dish to satellite to ground station, why GEO adds about 0.5 s of delay, and how LEO networks like Starlink cut it.",
    keywords: "how satellite internet works",
    ogTitle: "How Satellites Send Internet: GEO vs LEO Latency",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/how-space-will-build-ai-based-astronaut-robots-for-future-missions": {
    path: "/blog/how-space-will-build-ai-based-astronaut-robots-for-future-missions",
    title: "AI Astronaut Robots: How Space Agencies Plan to Build Them",
    description: "How space agencies plan AI robot assistants for astronauts: humanoids like Valkyrie, free-flyers like Astrobee, and the autonomy each needs.",
    keywords: "ai astronaut robots",
    ogTitle: "AI Astronaut Robots: How Space Agencies Plan to Build Them",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/keplers-laws-explained-simply": {
    path: "/blog/keplers-laws-explained-simply",
    title: "Kepler's Three Laws of Planetary Motion in Plain English",
    description: "Kepler's three laws in plain English: elliptical orbits, equal areas in equal times, and the period-distance rule, with one planet example each.",
    keywords: "kepler's laws of planetary motion",
    ogTitle: "Kepler's Three Laws of Planetary Motion in Plain English",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/latest-space-news-nasa-mission-today": {
    path: "/blog/latest-space-news-nasa-mission-today",
    title: "Space News Roundup: NASA Missions This Week",
    description: "Duplicate intent of /space-news. Consolidating into the daily space news page so one URL ranks for NASA mission updates and today's launches.",
    keywords: "nasa mission news roundup",
    ogTitle: "Space News Roundup: NASA Missions This Week",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/leo-vs-meo-vs-geo-complete-comparison-chart": {
    path: "/blog/leo-vs-meo-vs-geo-complete-comparison-chart",
    title: "LEO, MEO and GEO Comparison Chart (Printable Table)",
    description: "A printable chart of LEO, MEO and GEO orbits. This post is merging into the interactive comparison page with the same data and a 3D view.",
    keywords: "leo meo geo chart",
    ogTitle: "LEO, MEO and GEO Comparison Chart (Printable Table)",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/multi-agent-ai-orchestration-parallel-agi-tasks-2026": {
    path: "/blog/multi-agent-ai-orchestration-parallel-agi-tasks-2026",
    title: "Multi-Agent AI Orchestration: Parallel Agents Explained",
    description: "How multi-agent AI systems split big tasks across parallel agents, how they coordinate, and what that could mean for running spacecraft fleets.",
    keywords: "multi-agent ai orchestration",
    ogTitle: "Multi-Agent AI Orchestration: Parallel Agents Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nasa-james-webb-telescope-new-discoveries-2026": {
    path: "/blog/nasa-james-webb-telescope-new-discoveries-2026",
    title: "James Webb Telescope Discoveries in 2026: Highlights",
    description: "The James Webb Space Telescope's 2026 highlights: early galaxies, exoplanet atmospheres and star formation, with what each result means.",
    keywords: "james webb discoveries 2026",
    ogTitle: "James Webb Telescope Discoveries in 2026: Highlights",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nasa-sr1-freedom-nuclear-propulsion-mars-2028": {
    path: "/blog/nasa-sr1-freedom-nuclear-propulsion-mars-2028",
    title: "NASA SR-1 Freedom: Nuclear-Powered Mars Mission Plan",
    description: "SR-1 Freedom is NASA's first fission-powered spacecraft: a late-2028 Mars mission to test nuclear electric propulsion and drop three SkyFall helicopters.",
    keywords: "nasa sr-1 freedom",
    ogTitle: "NASA SR-1 Freedom: Nuclear-Powered Mars Mission Plan",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nasa-valkyrie-humanoid-robot-mars-mission-2026": {
    path: "/blog/nasa-valkyrie-humanoid-robot-mars-mission-2026",
    title: "NASA Valkyrie Humanoid Robot: A Decade of Engineering",
    description: "NASA's Valkyrie humanoid robot: how it was built for disaster response, what a decade of testing taught engineers, and its role in Mars planning.",
    keywords: "nasa valkyrie robot",
    ogTitle: "NASA Valkyrie Humanoid Robot: A Decade of Engineering",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nasa-valkyrie-humanoid-robot-mars-missions-2026": {
    path: "/blog/nasa-valkyrie-humanoid-robot-mars-missions-2026",
    title: "Valkyrie Robot Returns to NASA: Ready for Mars?",
    description: "Near-duplicate of the main Valkyrie article covering the robot's return to NASA. Merging so one page covers Valkyrie's history and Mars outlook.",
    keywords: "valkyrie robot returns",
    ogTitle: "Valkyrie Robot Returns to NASA: Ready for Mars?",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/neuro-symbolic-ai-path-to-agi-space-autonomy": {
    path: "/blog/neuro-symbolic-ai-path-to-agi-space-autonomy",
    title: "Neuro-Symbolic AI for Space Autonomy: How It Works",
    description: "Neuro-symbolic AI combines neural networks with logic rules. Here is how it works and why it suits spacecraft that must explain their decisions.",
    keywords: "neuro-symbolic ai",
    ogTitle: "Neuro-Symbolic AI for Space Autonomy: How It Works",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nuclear-rockets-mars-draco-space-elevators-future-space-travel": {
    path: "/blog/nuclear-rockets-mars-draco-space-elevators-future-space-travel",
    title: "Future Space Travel: Nuclear Rockets and Space Elevators",
    description: "Future space travel options compared: nuclear thermal and electric rockets, space elevators and solar sails, with realistic timelines and physics limits.",
    keywords: "future space travel",
    ogTitle: "Future Space Travel: Nuclear Rockets and Space Elevators",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/nuclear-thermal-propulsion-draco-mars-transit-2026": {
    path: "/blog/nuclear-thermal-propulsion-draco-mars-transit-2026",
    title: "Nuclear Thermal Propulsion for Mars: What the Cancelled DRACO Engine Was Meant to Prove",
    description: "DARPA and NASA's DRACO nuclear thermal rocket was cancelled in April 2025, before any engine flew. Here is the physics it was meant to prove: roughly 900 seconds of specific impulse, twice chemical rockets, and shorter Mars transits.",
    keywords: "nuclear thermal propulsion",
    ogTitle: "Nuclear Thermal Propulsion for Mars: What the Cancelled DRACO Engine Was Meant to Prove",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/quantum-entanglement-and-future-space-communication-20260404": {
    path: "/blog/quantum-entanglement-and-future-space-communication-20260404",
    title: "Quantum Entanglement for Space Communication: Micius to QKD",
    description: "How entanglement could secure space links: the Micius satellite experiments, quantum key distribution from orbit and the limits of quantum networks.",
    keywords: "quantum entanglement space communication",
    ogTitle: "Quantum Entanglement for Space Communication: Micius to QKD",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/soft-robotics-and-compliant-actuators-for-safe-human-robot-collaboration-20260402": {
    path: "/blog/soft-robotics-and-compliant-actuators-for-safe-human-robot-collaboration-20260402",
    title: "Soft Robotics and Compliant Actuators for Safe Robots",
    description: "How soft robots and compliant actuators make human-robot collaboration safer, from pneumatic grippers to series elastic joints used in space robots.",
    keywords: "soft robotics compliant actuators",
    ogTitle: "Soft Robotics and Compliant Actuators for Safe Robots",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/space-agi-convergence-how-orbital-autonomy-accelerates-agi-research-20260402": {
    path: "/blog/space-agi-convergence-how-orbital-autonomy-accelerates-agi-research-20260402",
    title: "Orbital Autonomy and AGI Research: Where They Converge",
    description: "How autonomy problems in orbit, such as delayed control, scarce power and fault recovery, give AI researchers hard real-world test cases.",
    keywords: "orbital autonomy ai research",
    ogTitle: "Orbital Autonomy and AGI Research: Where They Converge",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/space-agi-roadmap-2025-2060-from-leo-autonomy-to-interstellar-probes-20260402": {
    path: "/blog/space-agi-roadmap-2025-2060-from-leo-autonomy-to-interstellar-probes-20260402",
    title: "Space AI Roadmap 2025-2060: LEO Autonomy to Deep Space",
    description: "A 2025-2060 roadmap for AI in space, decade by decade: autonomous LEO fleets, lunar and Mars operations, and fully independent interstellar probes.",
    keywords: "space ai roadmap 2060",
    ogTitle: "Space AI Roadmap 2025-2060: LEO Autonomy to Deep Space",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/space-news-february-2026-artemis-crew-12-starlink": {
    path: "/blog/space-news-february-2026-artemis-crew-12-starlink",
    title: "Space News February 2026: Artemis II, Crew-12, Starlink",
    description: "February 2026 in space: the Artemis II fueling test, Crew-12 arriving at the ISS, and the month's Starlink launches, summarized with sources.",
    keywords: "space news february 2026",
    ogTitle: "Space News February 2026: Artemis II, Crew-12, Starlink",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/swarm-robotics-orbital-construction-2026": {
    path: "/blog/swarm-robotics-orbital-construction-2026",
    title: "Swarm Robotics for Orbital Construction: How It Works",
    description: "How swarms of small robots could assemble space stations and telescopes in orbit, the control problems involved and current demonstrations.",
    keywords: "swarm robotics orbital construction",
    ogTitle: "Swarm Robotics for Orbital Construction: How It Works",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/vis-viva-equation-explained-master-formula-orbits": {
    path: "/blog/vis-viva-equation-explained-master-formula-orbits",
    title: "Vis-Viva Equation Explained with Worked Orbit Examples",
    description: "The vis-viva equation explained: how one formula gives a spacecraft's speed anywhere on an orbit, with worked LEO, GPS and elliptical examples.",
    keywords: "vis-viva equation",
    ogTitle: "Vis-Viva Equation Explained with Worked Orbit Examples",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/what-happens-if-you-fall-into-black-hole": {
    path: "/blog/what-happens-if-you-fall-into-black-hole",
    title: "What Happens If You Fall Into a Black Hole?",
    description: "Falling into a black hole step by step: tidal stretching, the event horizon, time dilation seen from outside, and why big black holes are gentler.",
    keywords: "what happens if you fall into a black hole",
    ogTitle: "What Happens If You Fall Into a Black Hole?",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/what-is-geostationary-orbit-explained": {
    path: "/blog/what-is-geostationary-orbit-explained",
    title: "What Is a Geostationary Orbit? 35,786 km Explained",
    description: "A geostationary orbit sits 35,786 km above the equator and takes one sidereal day to circle Earth, so the satellite seems to hover. Here's why.",
    keywords: "what is geostationary orbit",
    ogTitle: "What Is a Geostationary Orbit? 35,786 km Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/what-is-space-agi-why-it-matters": {
    path: "/blog/what-is-space-agi-why-it-matters",
    title: "What Is Space AGI? General AI for Spacecraft Explained",
    description: "What 'space AGI' means, how it differs from today's narrow onboard autonomy, and why communication delays make smarter spacecraft attractive.",
    keywords: "what is space agi",
    ogTitle: "What Is Space AGI? General AI for Spacecraft Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/why-do-astronauts-float-in-space": {
    path: "/blog/why-do-astronauts-float-in-space",
    title: "Why Do Astronauts Float? Microgravity Explained",
    description: "Astronauts float because they are in free fall, not because gravity is gone: at ISS height it is still about 90% of surface gravity. Here's the math.",
    keywords: "why do astronauts float",
    ogTitle: "Why Do Astronauts Float? Microgravity Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/why-mars-looks-red-from-earth": {
    path: "/blog/why-mars-looks-red-from-earth",
    title: "Why Is Mars Red? Iron Oxide Dust Explained",
    description: "Mars looks red because its dust is rich in iron oxide, the same compound as rust. See how the color forms and why sunsets on Mars look blue.",
    keywords: "why is mars red",
    ogTitle: "Why Is Mars Red? Iron Oxide Dust Explained",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

  "/blog/why-satellites-dont-fall-gravity-explained": {
    path: "/blog/why-satellites-dont-fall-gravity-explained",
    title: "Why Don't Satellites Fall? Orbital Speed vs Gravity",
    description: "Satellites are always falling but moving sideways fast enough to keep missing Earth: about 7.7 km/s at 400 km. See the math and test it in 3D.",
    keywords: "why don't satellites fall",
    ogTitle: "Why Don't Satellites Fall? Orbital Speed vs Gravity",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/daily": {
    path: "/daily",
    title: "Daily Space Challenge | Orbital Simulator Hub",
    description: "One free orbit puzzle a day. Local streak, spoiler-free share grid, no account required.",
    keywords: "daily space challenge, orbit puzzle, free orbital mechanics practice",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/labs": {
    path: "/labs",
    title: "Guided Orbit Labs | Orbital Simulator Hub",
    description: "Free labs for circular orbit speed, escape speed, Hohmann transfers, and gravity assists.",
    keywords: "orbit lab, Hohmann transfer lab, gravity assist lesson, escape velocity",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/labs/launch": {
    path: "/labs/launch",
    title: "Launch Lab | Orbital Simulator Hub",
    description: "Match circular speed and escape speed with live orbital telemetry. Free, in the browser.",
    keywords: "circular orbit velocity, escape velocity lab",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/labs/hohmann": {
    path: "/labs/hohmann",
    title: "Hohmann Transfer Lab | Orbital Simulator Hub",
    description: "Compute both Hohmann burns and the coast time, then read an Earth–Mars porkchop plot.",
    keywords: "Hohmann transfer delta-v, Earth Mars porkchop",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/community": {
    path: "/community",
    title: "Community | Orbital Simulator Hub",
    description: "Free space-learning topics on Orbital Simulator Hub. No separate app and no account required.",
    keywords: "space community, orbital mechanics students",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/community/guidelines": {
    path: "/community/guidelines",
    title: "Community Guidelines | Orbital Simulator Hub",
    description: "Kind, on-topic, and safe for students. No real names on the public board.",
    keywords: "community guidelines, kids space site",
    lastUpdated: "2026-12-05T00:00:00Z",
  },
  "/labs/slingshot": {
    path: "/labs/slingshot",
    title: "Gravity Slingshot Lab | Orbital Simulator Hub",
    description: "See how a planetary flyby changes heliocentric speed. Free gravity-assist lab.",
    keywords: "gravity assist, slingshot velocity gain",
    lastUpdated: "2026-12-05T00:00:00Z",
  },

};

/** Writer QA: these routes stay in the app but must not be indexed. */
export const NOINDEX_PATHS = new Set<string>([
  "/quantum-space-agi/scenario",
  "/welcome",
  "/account",
]);

export function getSEOConfig(path: string): SEOConfig | null {
  const cleanPath = normalizePath(path);
  if (SEO_CONFIGS[cleanPath]) return SEO_CONFIGS[cleanPath];

  const astronautMatch = cleanPath.match(/^\/astronauts\/(.+)$/);
  if (astronautMatch) {
    const slug = astronautMatch[1];
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} – Astronaut Profile, Missions & Biography | Orbital Simulator Hub`,
      description: `Explore ${name}'s complete astronaut profile: biography, space missions, EVA details, Moon experience, fun facts. Kids Mode and Research Mode available. Orbital Simulator Hub astronaut database.`,
      keywords: `${name}, astronaut, space missions, astronaut biography, ${name} missions`,
      ogTitle: `${name} — Astronaut Profile & Missions`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const planetMatch = cleanPath.match(/^\/planets\/(.+)$/);
  if (planetMatch) {
    const slug = planetMatch[1];
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} – Planet Facts, Distance, Gravity | Orbital Simulator Hub`,
      description: `Explore ${name} with real mission data: distance from Sun, gravity, temperature, atmosphere, missions. Weight calculator, AI quiz, Kids Mode, Research Mode with orbital equations.`,
      keywords: `${name}, planet, ${name} distance, ${name} gravity, ${name} temperature, ${name} moons, solar system`,
      ogTitle: `${name} — Planet Explorer`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const missionMatch = cleanPath.match(/^\/missions\/(.+)$/);
  if (missionMatch) {
    const slug = missionMatch[1];
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} Mission – Crew, Timeline, Samples, Geology | Orbital Simulator Hub`,
      description: `Complete ${name} mission details: crew, launch data, surface operations, landing site geology, samples returned, highlights. Explore the ${name} mission.`,
      keywords: `${name}, space mission, ${name} crew, ${name} mission details, Apollo mission`,
      ogTitle: `${name} — Mission Details`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const blogCategoryMatch = cleanPath.match(/^\/blog\/category\/(.+)$/);
  if (blogCategoryMatch) {
    const cat = blogCategoryMatch[1];
    const labels: Record<string, { title: string; desc: string; kw: string }> = {
      "space-agi": { title: "Space AGI", desc: "AI satellites, autonomous spacecraft, Space AGI. MPC, LQR, collision avoidance. The future of space intelligence.", kw: "Space AGI, AI satellites, autonomous spacecraft, orbital mechanics AI, swarm satellites, collision avoidance" },
      "space-engineering": { title: "Space Engineering", desc: "Orbital mechanics formulas: vis-viva, Tsiolkovsky, Hohmann, Kepler. Aerospace engineering explained.", kw: "space engineering, orbital mechanics formulas, vis-viva, Tsiolkovsky, Hohmann transfer, aerospace formulas" },
      "nasa-news": { title: "NASA News", desc: "Latest NASA mission news: Artemis, ISS, Mars rovers, James Webb, SpaceX. Daily updates.", kw: "NASA news, Artemis, ISS, Mars rover, James Webb, SpaceX, space mission news" },
      "space-facts": { title: "Space Facts", desc: "Space facts and science: orbital mechanics, satellites, planets, astronomy. Learn something new every day.", kw: "space facts, space science, orbital mechanics, satellite facts, astronomy facts" },
      "satellite-tutorials": { title: "Satellite Tutorials", desc: "How satellites work: GPS, ISS, Starlink, LEO MEO GEO. Step-by-step tutorials for students and space fans.", kw: "satellite tutorial, how satellites work, GPS, ISS, Starlink, orbital mechanics tutorial" },
      "astronomy-lessons": { title: "Astronomy Lessons", desc: "Astronomy lessons: solar system, stars, galaxies, black holes. Free space education.", kw: "astronomy lessons, solar system, stars, galaxies, space education" },
      aerodynamics: { title: "Aerodynamics", desc: "Aerodynamics and flight: re-entry, hypersonic, rocket design. Aerospace engineering.", kw: "aerodynamics, aerospace engineering, re-entry, hypersonic flight" },
      "quantum-physics": { title: "Quantum & Space", desc: "Quantum physics in space: atomic clocks, GPS, quantum sensors. NASA technology.", kw: "quantum physics space, atomic clocks, GPS, quantum sensors" },
      "agi-research": { title: "AGI Research", desc: "Artificial General Intelligence research: ARC-AGI benchmark, compositional reasoning, neuro-symbolic AI, multi-agent swarm architectures. How AGI connects to space autonomy.", kw: "AGI research, artificial general intelligence, ARC-AGI benchmark, AGI safety, AGI alignment, neuro-symbolic AI, compositional reasoning, machine learning AGI, general intelligence, AGI 2026" },
      "robot-engineering": { title: "Robot Engineering", desc: "Humanoid robotics and robot engineering: NASA Valkyrie, Robonaut 2, bipedal locomotion, swarm robotics, soft actuators. Building robots for Moon, Mars, and deep space.", kw: "robot engineering, humanoid robot, NASA Valkyrie, Robonaut 2, space robotics, bipedal robot, robot locomotion, soft robotics, swarm robotics, Mars rover robot, robot manipulation space, exoskeleton astronaut" },
    };
    const info = labels[cat] || { title: cat.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), desc: `Articles in ${cat}.`, kw: cat };
    return {
      path: cleanPath,
      title: `${info.title} — Space Blog & News | Orbital Simulator Hub`,
      description: info.desc,
      keywords: info.kw,
      ogTitle: `${info.title} | Orbital Simulator Hub`,
      lastUpdated: "2026-02-23T00:00:00Z",
    };
  }

  const blogMatch = cleanPath.match(/^\/blog\/(.+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} | Space Blog – Orbital Simulator Hub`,
      description: `Read about ${name.toLowerCase()} on the Orbital Simulator Hub space blog. Daily space news, space facts, and satellite tutorials.`,
      keywords: `space blog, space news, ${slug.replace(/-/g, ", ")}`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  return null;
}

export function updateSEOConfig(path: string, config: Partial<SEOConfig>): void {
  const cleanPath = normalizePath(path);
  if (SEO_CONFIGS[cleanPath]) {
    SEO_CONFIGS[cleanPath] = {
      ...SEO_CONFIGS[cleanPath],
      ...config,
      lastUpdated: new Date().toISOString(),
    };
  } else {
    SEO_CONFIGS[cleanPath] = {
      path: cleanPath,
      title: config.title || "",
      description: config.description || "",
      keywords: config.keywords || "",
      ogTitle: config.ogTitle,
      ogDescription: config.ogDescription,
      lastUpdated: new Date().toISOString(),
    };
  }
}
