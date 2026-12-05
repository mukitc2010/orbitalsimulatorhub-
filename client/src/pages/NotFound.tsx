import { useEffect } from "react";
import { Link } from "wouter";

export function NotFound() {
  useEffect(() => {
    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.content = "noindex";
    document.querySelector('link[rel="canonical"]')?.remove();
  }, []);

  return (
    <div className="text-center py-16">
      <h1 className="headline text-4xl mb-4">404</h1>
      <p className="subhead mb-6">Page not found.</p>
      <Link href="/" className="text-[var(--accent-cyan)] font-medium hover:underline">
        Back to Home
      </Link>
    </div>
  );
}
