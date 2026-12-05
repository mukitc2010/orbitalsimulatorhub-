import { Link } from "wouter";

const TOPICS = [
  { href: "/learn/orbital-mechanics", title: "Orbital mechanics", detail: "Orbits, Kepler, and gravity." },
  { href: "/labs", title: "Labs", detail: "Launch, Hohmann, and slingshot practice." },
  { href: "/daily", title: "Daily challenge", detail: "One free puzzle a day." },
  { href: "/learn/how-mars-rovers-work", title: "Mars", detail: "Rovers and the trip between planets." },
  { href: "/space-news", title: "Space news", detail: "What flew recently." },
  { href: "/careers", title: "Careers", detail: "Paths into space work." },
  { href: "/ai-in-space", title: "AI in space", detail: "How software flies with the hardware." },
  { href: "/learn/astronomy-for-kids", title: "For kids", detail: "Start here with no account." },
];

export function Community() {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">Free learning space</p>
      <h1 className="headline mt-1">Community</h1>
      <p className="subhead mt-2">
        Talk about orbits with the rest of the site. There is no separate app and no fee. An account is optional.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/community/guidelines" className="min-h-[44px] rounded border border-slate-300 px-3 py-2 text-sm">Guidelines</Link>
        <Link href="/account" className="min-h-[44px] rounded border border-slate-300 px-3 py-2 text-sm">Account</Link>
        <Link href="/daily" className="min-h-[44px] rounded bg-slate-900 px-3 py-2 text-sm text-white">Today's challenge</Link>
      </div>
      <h2 className="mt-8 text-xl font-semibold">Topics</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {TOPICS.map((topic) => (
          <li key={topic.href}>
            <Link href={topic.href} className="block rounded-xl border border-slate-200 bg-white p-4">
              <span className="font-semibold">{topic.title}</span>
              <span className="mt-1 block text-sm text-slate-600">{topic.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CommunityGuidelines() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="headline">Community guidelines</h1>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
        <li>Be kind. This site is used by students, including kids.</li>
        <li>Stay on space, orbits, and learning.</li>
        <li>No harassment, scams, or spam.</li>
        <li>Don't post your real name, address, school, or anyone else's.</li>
        <li>Use a display handle if you join the optional leaderboard.</li>
      </ul>
      <p className="mt-6 text-sm">
        <Link href="/community" className="underline">Back to community</Link>
      </p>
    </div>
  );
}
