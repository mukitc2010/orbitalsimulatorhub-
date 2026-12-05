import { Link } from "wouter";

export function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto">
      <section className="hero-gradient rounded-2xl px-6 py-10 text-center mb-8">
        <h1 className="headline mb-3 text-white">Privacy Policy</h1>
        <p className="text-white/95">
          OrbitalSimulatorHub — Last updated: December 2026
        </p>
      </section>

      <div className="rounded-xl border-2 border-[var(--accent-cyan)]/40 bg-white p-6 space-y-6 text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">1. Information We Collect</h2>
          <p>
            OrbitalSimulatorHub (orbitalsimulatorhub.com) is an educational space platform. We may collect:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Usage data (pages visited, features used) to improve the site</li>
            <li>Analytics via third-party services (e.g., Google Analytics) — anonymized</li>
            <li>Information you provide when contacting us or signing up for features</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">2. How We Use Information</h2>
          <p>
            We use collected information to operate the site, improve content, and provide a better experience. We do not sell your personal data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">3. Cookies & Tracking</h2>
          <p>
            We may use cookies and similar technologies for analytics and functionality. You can control cookies through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">4. Third-Party Links</h2>
          <p>
            Our site may link to external sites (e.g., NASA, Amazon affiliate links). We are not responsible for their privacy practices.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">5. Children and COPPA</h2>
          <p>
            Orbital Simulator Hub is free for everyone, including kids. You can use the simulator, daily challenge, and labs with no account. Streaks and lab progress stay in this browser.
          </p>
          <p className="mt-2">
            An account is optional. Before one is created, we ask only for a birth year. If that year means you might still be under 13, we do not create an account and we do not ask for an email. We do not store the birth year.
          </p>
          <p className="mt-2">
            Ages 13–17 can have an account, and it stays private: no public profile and no real name on a leaderboard. Adults can later choose a public display handle. Leaderboards show that handle, not a legal name. We do not sell children's information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-2">6. Contact</h2>
          <p>
            For questions about this policy, contact us through the site or at the email provided in our footer.
          </p>
        </section>

        <p className="text-sm text-slate-500 pt-4">
          By using OrbitalSimulatorHub, you agree to this Privacy Policy.
        </p>
      </div>

      <p className="text-center mt-6">
        <Link href="/">
          <a className="text-[var(--accent-cyan)] hover:underline">← Back to Home</a>
        </Link>
      </p>
    </div>
  );
}
