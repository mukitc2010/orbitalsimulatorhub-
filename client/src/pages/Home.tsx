import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "wouter";
import { ShareBar } from "../components/ShareBar";
import { EARTH_RADIUS_KM, MU_EARTH_KM3_S2 } from "../../../shared/const";

const HomeRest = lazy(() => import("./HomeRest").then((m) => ({ default: m.HomeRest })));

function BelowHero() {
  const [arm, setArm] = useState(false);
  useEffect(() => {
    const start = () => setArm(true);
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(start, { timeout: 2000 });
      return () => cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 1);
    return () => window.clearTimeout(id);
  }, []);
  const hold = <div style={{ minHeight: "40rem" }} aria-hidden="true" />;
  if (!arm) return hold;
  return <Suspense fallback={hold}><HomeRest /></Suspense>;
}

const LEO_ALTITUDE_KM = 400;
const LEO_RADIUS_KM = EARTH_RADIUS_KM + LEO_ALTITUDE_KM;
const LEO_SPEED_KM_S = Math.sqrt(MU_EARTH_KM3_S2 / LEO_RADIUS_KM);
const LEO_PERIOD_MIN = (2 * Math.PI * Math.sqrt(LEO_RADIUS_KM ** 3 / MU_EARTH_KM3_S2)) / 60;
const shareTitle = `A ${LEO_ALTITUDE_KM} km orbit moves at ${LEO_SPEED_KM_S.toFixed(2)} km/s and returns in ${LEO_PERIOD_MIN.toFixed(0)} minutes. Free orbit sandbox.`;

export function Home() {
  return (
    <div className="home-page-wrapper -mx-4 px-4 py-2 rounded-2xl">
      <div className="max-w-5xl mx-auto">
        <section className="home-hero relative mb-6 min-h-screen overflow-hidden rounded-3xl border border-cyan-400/25 bg-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_55%)]" aria-hidden="true" />
          <div className="home-hero-copy relative z-10 flex min-h-screen flex-col justify-end px-6 py-8 sm:px-10">
            <h1 className="lcp-title max-w-xl text-4xl font-bold leading-tight text-white sm:text-5xl">Watch a satellite fall around Earth.</h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-100">
              A free orbital simulator and orbit sandbox. A {LEO_ALTITUDE_KM} km circular orbit moves at {LEO_SPEED_KM_S.toFixed(2)} km/s and returns in {LEO_PERIOD_MIN.toFixed(0)} minutes.
            </p>
            <Link href="/simulator">
              <a className="mt-5 inline-flex w-fit rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950">Launch the simulator</a>
            </Link>
            <div className="home-hero-share mt-4">
              <ShareBar compact path="/simulator" title={shareTitle} />
            </div>
            <p className="mt-4 text-lg font-semibold text-cyan-100">
              {LEO_ALTITUDE_KM} km · {LEO_SPEED_KM_S.toFixed(2)} km/s · {LEO_PERIOD_MIN.toFixed(0)} min
            </p>
          </div>
        </section>
        <BelowHero />
      </div>
    </div>
  );
}
