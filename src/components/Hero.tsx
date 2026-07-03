import { useHeroTilt } from "../hooks/useHeroTilt";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { PROFILE } from "../content/profile";

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const { heroRef, nameRef } = useHeroTilt(!reducedMotion);

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="hero-circle" aria-hidden="true" />
      <div className="hero-square" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-main">
          <p className="hero-eyebrow rise rise-1">{PROFILE.eyebrow}</p>
          <div className="hero-persp">
            <div ref={nameRef} className="hero-name-wrap">
              <h1 className="hero-name">
                ABHAY
                <br />
                MADAN
              </h1>
            </div>
          </div>
          <p className="hero-sub rise rise-2">{PROFILE.heroLine}</p>
          <div className="hero-ctas rise rise-3">
            <a href="#work" className="btn btn--accent">
              SELECTED WORK
            </a>
            <a href="#contact" className="btn btn--lime">
              GET IN TOUCH
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              GITHUB ↗
            </a>
          </div>
        </div>

        <div className="hero-side rise rise-4">
          <div className="status-card">
            <div className="status-head">
              <span className="status-dot" /> Available for internships
            </div>
            <div className="status-body">
              {PROFILE.status.map((item) => (
                <div key={item.big} className="status-item">
                  <p className="status-big">{item.big}</p>
                  <p className="status-small">{item.small}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">↓ Scroll</div>
    </section>
  );
}
