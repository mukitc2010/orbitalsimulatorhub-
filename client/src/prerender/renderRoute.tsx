import { renderToString } from "react-dom/server";
import type { ComponentType } from "react";
import { Router } from "wouter";
import { getTopicArticle } from "../data/topicArticles";

type Page = ComponentType;

const loaders: Record<string, () => Promise<Page>> = {
  "/games/space-math": async () => (await import("../pages/SpaceMathGame")).SpaceMathGame,
  "/play": async () => (await import("../pages/PlayLearn")).PlayLearn,
  "/simulator": async () => (await import("../pages/Simulator")).Simulator,
  "/simulator/mission-control": async () => (await import("../pages/OrbitMissionControl")).OrbitMissionControl,
  "/asi-mission-control": async () => (await import("../pages/ASIMissionControl")).ASIMissionControl,
  "/simulator/swarm": async () => (await import("../pages/SpaceAGISwarmSimulator")).SpaceAGISwarmSimulator,
  "/simulator/ai-astronaut-robot": async () => (await import("../pages/AIAstronautRobotSimulator")).AIAstronautRobotSimulator,
  "/simulator/spacecraft": async () => (await import("../pages/SpacecraftOperations")).SpacecraftOperations,
  "/simulator/euler-lab": async () => (await import("../pages/EulerOrbitalLab")).EulerOrbitalLab,
  "/quantum-space-agi": async () => (await import("../pages/QuantumSpaceAGILab")).QuantumSpaceAGILab,
  "/quantum-space-agi/scenario": async () => (await import("../pages/QuantumSpaceAGIScenario")).QuantumSpaceAGIScenario,
  "/quantum-space-agi/sim": async () => (await import("../pages/QuantumSpaceAGISimulator")).QuantumSpaceAGISimulator,
  "/quantum-space-agi/compare": async () => (await import("../pages/QuantumSpaceAGICompare")).QuantumSpaceAGICompare,
  "/simulator/quantum-space-agi": async () => (await import("../pages/QuantumSpaceAGISimulator")).QuantumSpaceAGISimulator,
  "/learn/newton": async () => (await import("../pages/LearnNewton")).LearnNewton,
  "/learn/formulas": async () => (await import("../pages/NewtonFormulas")).NewtonFormulas,
  "/guide": async () => (await import("../pages/KidsGuide")).KidsGuide,
  "/astrobot": async () => (await import("../pages/AstroBot")).AstroBot,
  "/research": async () => (await import("../pages/ResearchHub")).ResearchHub,
  "/research/autonomous-space-robots": async () => (await import("../pages/SpaceRobotResearch")).SpaceRobotResearch,
  "/research/neuro-space": async () => (await import("../pages/NeuroSpaceResearch")).NeuroSpaceResearch,
  "/research/future-civilization": async () => (await import("../pages/FutureSpaceCivilization")).FutureSpaceCivilization,
  "/research/next-100-years": async () => (await import("../pages/Next100Years")).Next100Years,
  "/research/space-agi-doctrine": async () => (await import("../pages/SpaceAGIDoctrine")).SpaceAGIDoctrine,
  "/research/space-agi-lab": async () => (await import("../pages/SpaceAGIEngineeringLab")).SpaceAGIEngineeringLab,
  "/research/space-agi-roadmap": async () => (await import("../pages/SpaceAGIRoadmap")).SpaceAGIRoadmap,
  "/research/space-agi-math": async () => (await import("../pages/SpaceAGIMathematics")).SpaceAGIMathematics,
  "/research/math-history": async () => (await import("../pages/MathHistory")).MathHistory,
  "/research/space-agi-explanation": async () => (await import("../pages/SpaceAGIExplanation")).SpaceAGIExplanation,
  "/research/agi-asi-framework": async () => (await import("../pages/AGIASIFramework")).AGIASIFramework,
  "/research/pmp-nmpc-autonomous-control": async () => (await import("../pages/PMPNMPCControlFramework")).PMPNMPCControlFramework,
  "/research/asi-astronaut-mathematics": async () => (await import("../pages/ASIAstronautMathematics")).ASIAstronautMathematics,
  "/marketing-ai-agent": async () => (await import("../pages/MarketingAIAgent")).MarketingAIAgent,
  "/welcome": async () => (await import("../pages/Welcome")).Welcome,
  "/privacy-policy": async () => (await import("../pages/PrivacyPolicy")).PrivacyPolicy,
  "/learn/aerospace": async () => (await import("../pages/AerospaceReference")).AerospaceReference,
  "/formulas-library": async () => (await import("../pages/FormulaLibrary")).FormulaLibrary,
  "/satellites": async () => (await import("../pages/RealSatelliteData")).RealSatelliteData,
  "/learn/orbital-mechanics": async () => (await import("../pages/LearnOrbitalMechanics")).LearnOrbitalMechanics,
  "/learn/space-questions": async () => (await import("../pages/SpaceQuestions")).SpaceQuestions,
  "/calculators": async () => (await import("../pages/Calculators")).Calculators,
  "/blog": async () => (await import("../pages/Blog")).Blog,
  "/recommended-books": async () => (await import("../pages/RecommendedBooks")).RecommendedBooks,
  "/space-shop": async () => (await import("../pages/SpaceShop")).SpaceShop,
  "/learn/experiments": async () => (await import("../pages/SpaceExperiments")).SpaceExperiments,
  "/learn/how-gps-works": async () => (await import("../pages/HowGPSWorks")).HowGPSWorks,
  "/learn/how-nasa-launches-satellite": async () => (await import("../pages/HowNASALaunches")).HowNASALaunches,
  "/learn/how-spacex-lands-rockets": async () => (await import("../pages/HowSpaceXLands")).HowSpaceXLands,
  "/learn/how-mars-rovers-work": async () => (await import("../pages/HowMarsRovers")).HowMarsRovers,
  "/learn/how-starlink-works": async () => (await import("../pages/HowStarlinkWorks")).HowStarlinkWorks,
  "/learn/how-iss-works": async () => (await import("../pages/HowISSWorks")).HowISSWorks,
  "/compare/orbits": async () => (await import("../pages/CompareOrbits")).CompareOrbits,
  "/missions": async () => (await import("../pages/MissionList")).MissionList,
  "/missions/timeline": async () => (await import("../pages/MissionTimeline")).MissionTimeline,
  "/artifacts": async () => (await import("../pages/BroughtFromSpace")).BroughtFromSpace,
  "/quiz/orbital-mechanics": async () => (await import("../pages/OrbitalMechanicsQuiz")).OrbitalMechanicsQuiz,
  "/learn/how-solar-system-works": async () => (await import("../pages/HowSolarSystemWorks")).HowSolarSystemWorks,
  "/learn/what-is-moon": async () => (await import("../pages/WhatIsMoon")).WhatIsMoon,
  "/learn/lunar-geology": async () => (await import("../pages/LunarGeology")).LunarGeology,
  "/learn/astrophysics": async () => (await import("../pages/Astrophysics")).Astrophysics,
  "/learn/quantum-physics": async () => (await import("../pages/QuantumPhysics")).QuantumPhysics,
  "/learn/quantum-physics-nasa": async () => (await import("../pages/QuantumPhysicsNASA")).QuantumPhysicsNASA,
  "/learn/aerodynamics": async () => (await import("../pages/Aerodynamics")).Aerodynamics,
  "/learn/quantum-space": async () => (await import("../pages/QuantumSpace")).QuantumSpace,
  "/ai-in-aerospace": async () => (await import("../pages/AIInAerospace")).AIInAerospace,
  "/ai-in-space": async () => (await import("../pages/AIInAerospace")).AIInAerospace,
  "/careers": async () => (await import("../pages/SpaceCareers")).SpaceCareers,
  "/learn/nasa-study-guide": async () => (await import("../pages/NASAStudyGuide")).NASAStudyGuide,
  "/learn/how-satellites-work": async () => (await import("../pages/HowSatellitesWork")).HowSatellitesWork,
  "/learn/astronomy-for-kids": async () => (await import("../pages/AstronomyForKids")).AstronomyForKids,
  "/learn/nasa-for-students": async () => (await import("../pages/NASAForStudents")).NASAForStudents,
  "/space-news": async () => (await import("../pages/SpaceNews")).SpaceNews,
  "/learn/nasa-for-kids": async () => (await import("../pages/NASAForKids")).NASAForKids,
  "/learn/satellite-tutorial": async () => (await import("../pages/SatelliteTutorial")).SatelliteTutorial,
  "/space-quiz": async () => (await import("../pages/SpaceQuiz")).SpaceQuiz,
  "/platform-blueprint": async () => (await import("../pages/PlatformBlueprint")).PlatformBlueprint,
  "/astronauts": async () => (await import("../pages/AstronautExplorer")).AstronautExplorer,
  "/planets": async () => (await import("../pages/PlanetHub")).PlanetHub,
};

async function resolvePage(path: string): Promise<Page> {
  if (loaders[path]) return loaders[path]();
  if (path.startsWith("/blog/category/")) return (await import("../pages/BlogCategory")).BlogCategory;
  if (path.startsWith("/blog/")) return (await import("../pages/BlogPost")).BlogPost;
  if (path.startsWith("/astronauts/")) return (await import("../pages/AstronautProfile")).AstronautProfile;
  if (path.startsWith("/planets/")) return (await import("../pages/PlanetDetail")).PlanetDetail;
  if (path.startsWith("/missions/") && path !== "/missions/timeline") return (await import("../pages/MissionDetail")).MissionDetail;
  if (getTopicArticle(path)) return (await import("../pages/TopicArticle")).TopicArticle;
  throw new Error(`No page module for ${path}`);
}

export async function renderRoute(path: string): Promise<string> {
  const Page = await resolvePage(path);
  return renderToString(
    <Router ssrPath={path}>
      <Page />
    </Router>,
  );
}
