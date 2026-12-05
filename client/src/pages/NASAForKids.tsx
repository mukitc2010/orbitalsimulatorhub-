import { Link } from "wouter";

/**
 * One kids page: astronomy, NASA, and a student path.
 * Former routes /learn/astronomy-for-kids and /learn/nasa-for-students 301 here.
 */
export function NASAForKids() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="headline">Space for kids and students</h1>
        <p className="subhead">
          Astronomy, NASA, astronauts, the Moon, Mars rovers, and how to keep studying. Free games, quizzes, and a 3D orbit simulator.
        </p>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">What is NASA?</h2>
        <p className="text-slate-700">
          NASA is the United States space agency. It sends astronauts to space, rovers to Mars, and telescopes to look at stars. You can learn the Moon landing, the International Space Station, and how rockets work here.
        </p>
        <h2 className="text-xl font-bold text-slate-800">What is astronomy?</h2>
        <p className="text-slate-700">
          Astronomy is the study of everything in space: the Sun, Moon, planets, stars, and galaxies. Telescopes on Earth and in space, including Hubble and James Webb, look farther than our eyes can. A good start is the Moon, the planets, and how astronauts live in orbit.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/play">
          <a className="block p-5 rounded-xl border-2 border-[var(--accent-pink)] bg-[var(--accent-pink)]/10 hover:shadow-md transition">
            <span className="text-2xl mb-2 block">🪐</span>
            <h3 className="font-bold text-slate-800 mb-1">Play and learn</h3>
            <p className="text-sm text-slate-600">Solar system, astronauts, rovers, and the Moon, in short cards.</p>
          </a>
        </Link>
        <Link href="/learn/what-is-moon">
          <a className="block p-5 rounded-xl border-2 border-[var(--accent-gold)] bg-[var(--accent-gold)]/10 hover:shadow-md transition">
            <span className="text-2xl mb-2 block">🌙</span>
            <h3 className="font-bold text-slate-800 mb-1">What is the Moon?</h3>
            <p className="text-sm text-slate-600">Phases, tides, and NASA Moon missions.</p>
          </a>
        </Link>
        <Link href="/learn/how-solar-system-works">
          <a className="block p-5 rounded-xl border-2 border-slate-200 bg-white hover:border-[var(--accent-cyan)] hover:shadow-md transition">
            <span className="text-2xl mb-2 block">🌍</span>
            <h3 className="font-bold text-slate-800 mb-1">How the solar system works</h3>
            <p className="text-sm text-slate-600">Planets, orbits, and gravity, explained simply.</p>
          </a>
        </Link>
        <Link href="/simulator">
          <a className="block p-5 rounded-xl border-2 border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10 hover:shadow-md transition">
            <span className="text-2xl mb-2 block">🛸</span>
            <h3 className="font-bold text-slate-800 mb-1">3D orbit simulator</h3>
            <p className="text-sm text-slate-600">Add satellites and watch them orbit Earth. No sign-up.</p>
          </a>
        </Link>
        <Link href="/astrobot">
          <a className="block p-5 rounded-xl border-2 border-slate-200 bg-white hover:border-[var(--accent-cyan)] hover:shadow-md transition">
            <span className="text-2xl mb-2 block">🤖</span>
            <h3 className="font-bold text-slate-800 mb-1">Ask AstroBot</h3>
            <p className="text-sm text-slate-600">Why is the sky blue? How do rockets work? What do astronauts eat?</p>
          </a>
        </Link>
        <Link href="/space-quiz">
          <a className="block p-5 rounded-xl border-2 border-slate-200 bg-white hover:border-[var(--accent-cyan)] hover:shadow-md transition">
            <span className="text-2xl mb-2 block">📝</span>
            <h3 className="font-bold text-slate-800 mb-1">Space quiz</h3>
            <p className="text-sm text-slate-600">A short quiz after you read.</p>
          </a>
        </Link>
      </div>

      <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">For students</h2>
        <p className="text-slate-700">
          NASA missions use orbital mechanics, aerospace engineering, and data. These pages go further than the kids cards, from high school through early university.
        </p>
        <ul className="space-y-2 text-slate-700">
          <li><Link href="/learn/orbital-mechanics"><a className="text-[var(--accent-cyan)] hover:underline font-medium">Orbital mechanics</a></Link> — how satellites and spacecraft move.</li>
          <li><Link href="/learn/nasa-study-guide"><a className="text-[var(--accent-cyan)] hover:underline font-medium">NASA study guide</a></Link> — missions, a timeline, and the numbers worth memorizing.</li>
          <li><Link href="/learn/how-satellites-work"><a className="text-[var(--accent-cyan)] hover:underline font-medium">How satellites work</a></Link> — LEO, MEO, and GEO, including GPS, the ISS, and Starlink.</li>
          <li><Link href="/ai-in-space"><a className="text-[var(--accent-cyan)] hover:underline font-medium">AI in space</a></Link> — how rovers and satellites use onboard software.</li>
          <li><Link href="/learn/quantum-physics"><a className="text-[var(--accent-cyan)] hover:underline font-medium">Quantum physics</a></Link> — atomic clocks, sensors, and the NASA experiments that use them.</li>
          <li><Link href="/research"><a className="text-[var(--accent-cyan)] hover:underline font-medium">Research hub</a></Link> — references and worked models.</li>
          <li><Link href="/careers"><a className="text-[var(--accent-cyan)] hover:underline font-medium">Space careers</a></Link> — degrees, jobs, and where internships are posted.</li>
        </ul>
      </div>
    </div>
  );
}
