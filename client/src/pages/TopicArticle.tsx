import { Link, useLocation } from "wouter";
import { getTopicArticle } from "../data/topicArticles";

export function TopicArticle() {
  const [path] = useLocation();
  const article = getTopicArticle(path);
  if (!article) {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <h1 className="headline">Page not found</h1>
        <p className="mt-3 text-slate-700">This address is not a lesson on the site.</p>
        <p className="mt-4"><Link href="/" className="text-[var(--accent-cyan)]">Back to the orbit simulator</Link></p>
      </div>
    );
  }
  return (
    <article className="max-w-3xl mx-auto space-y-6 py-4">
      <header>
        <h1 className="headline">{article.h1}</h1>
        <p className="subhead mt-3">{article.description}</p>
      </header>
      {article.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-xl font-bold text-slate-800">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-slate-700 leading-7">{paragraph}</p>
          ))}
        </section>
      ))}
      <p className="text-sm text-slate-600">
        <Link href="/simulator" className="text-[var(--accent-cyan)]">Open Orbit Bench</Link>
        {" · "}
        <Link href="/learn/aerospace" className="text-[var(--accent-cyan)]">Aerospace reference</Link>
        {" · "}
        <Link href="/research" className="text-[var(--accent-cyan)]">Research hub</Link>
      </p>
      <noscript>
        <p>The orbit animations elsewhere on this site need JavaScript. The explanation on this page is complete without it.</p>
      </noscript>
    </article>
  );
}
