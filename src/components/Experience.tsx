import { EXPERIENCE } from "../content/experience";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="sec-head reveal" data-reveal>
          <span className="sec-num">03</span>
          <h2 className="sec-title">Experience</h2>
          <span className="sec-rule" />
        </div>

        <div className="exp-block reveal" data-reveal>
          <div className="exp-left">
            <p className="exp-status">
              <span className="exp-pulse" /> {EXPERIENCE.status}
            </p>
            <h3 className="exp-title">
              {EXPERIENCE.title} <em>{EXPERIENCE.year}</em>
            </h3>
            <p className="exp-role">
              {EXPERIENCE.role}
              <br />
              {EXPERIENCE.org}
              <br />
              {EXPERIENCE.dates}
            </p>
            <div className="exp-chips">
              {EXPERIENCE.tech.map((t) => (
                <span key={t} className="chip chip--lime">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="exp-right">
            <p className="exp-lede">{EXPERIENCE.intro}</p>
            <div className="exp-points">
              {EXPERIENCE.points.map((point, i) => (
                <div key={i} className="exp-point">
                  <span className="exp-point-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
