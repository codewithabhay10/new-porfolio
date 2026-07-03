import { useNav } from "../hooks/useNav";
import { PROFILE } from "../content/profile";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

export default function Nav() {
  const { scrolled, active } = useNav();

  return (
    <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <span className="nav-mark">AM</span>
          <span className="nav-name">{PROFILE.name}</span>
        </a>
        <div className="nav-links">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link${active === link.id ? " is-active" : ""}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta">
            Get in touch ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
