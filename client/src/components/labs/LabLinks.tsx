import { Link } from "wouter";

const LINKS = [
  ["/labs", "All labs"],
  ["/labs/launch", "Launch"],
  ["/labs/hohmann", "Hohmann"],
  ["/labs/slingshot", "Slingshot"],
];

export function LabLinks({ current }: { current: string }) {
  return (
    <nav aria-label="Labs" className="mb-4 flex flex-wrap gap-2">
      {LINKS.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={current === href ? "page" : undefined}
          className="mission-secondary-button min-h-[44px] px-3"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
