import Link from "next/link";
import { org } from "@/lib/org";

/**
 * Homepage hero panel: a plain editorial card (mission statement and three
 * real entry points). Deliberately no generated imagery.
 */
export function HeroLattice() {
  const links = [
    { href: "/research", n: "01", label: "Research & Publications", note: "Open-access papers and briefs" },
    { href: "/gurgaon-briefs", n: "02", label: "Mini Gurgaon Policy Briefs", note: "Short briefs on local issues" },
    { href: "/get-involved", n: "03", label: "Get Involved", note: "Join the team, board or advisors" },
  ];
  return (
    <aside className="hero-panel" aria-label="About Youth Policy Lab">
      <p className="hero-panel-kicker">Our mission</p>
      <blockquote className="hero-panel-quote">{org.mission}</blockquote>
      <ul className="hero-panel-links">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>
              <span className="n">{l.n}</span>
              <span className="t">
                <strong>{l.label}</strong>
                <small>{l.note}</small>
              </span>
              <span className="arr" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Small schematic map motif for the Gurgaon brief cover. */
export function GurgaonMotif() {
  return (
    <svg viewBox="0 0 200 110" className="gg-map" aria-hidden="true">
      <g stroke="currentColor" fill="none" strokeWidth="0.7">
        <path d="M0 80 L200 52" />
        <path d="M0 40 L200 66" opacity=".6" />
        <path d="M40 0 L70 110" opacity=".6" />
        <path d="M120 0 L104 110" />
        <path d="M168 0 L180 110" opacity=".5" />
        <path d="M10 104 C 60 90, 90 100, 140 84 S 190 70, 200 72" stroke="#b08a36" strokeWidth="1.2" />
      </g>
      <circle cx="108" cy="62" r="3.5" fill="#b08a36" />
      <circle cx="108" cy="62" r="9" stroke="#b08a36" fill="none" strokeWidth="0.7" />
    </svg>
  );
}
