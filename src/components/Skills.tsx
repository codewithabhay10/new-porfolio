import { SKILLS } from "../content/skills";

const DELAY_CLASS = ["", " reveal-d1", " reveal-d2", " reveal-d3"];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="sec-head reveal" data-reveal>
          <span className="sec-num">04</span>
          <h2 className="sec-title">Skills</h2>
          <span className="sec-rule" />
        </div>

        <div className="skills-grid">
          {SKILLS.map((group, i) => (
            <div
              key={group.code}
              className={`skill-col reveal${DELAY_CLASS[i] ?? ""}`}
              data-reveal
            >
              <p className="mono-label">
                [ {group.code} ] {group.label}
              </p>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
