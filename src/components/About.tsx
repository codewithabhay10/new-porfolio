import { PROFILE } from "../content/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="sec-head reveal" data-reveal>
          <span className="sec-num">01</span>
          <h2 className="sec-title">About</h2>
          <span className="sec-rule" />
        </div>

        <div className="about-grid">
          <div className="about-photo reveal" data-reveal>
            <div className="about-photo-bg" aria-hidden="true" />
            <img src={PROFILE.photo} alt="Abhay Madan" />
          </div>

          <div className="about-body reveal reveal-d1" data-reveal>
            <p className="about-lede">{PROFILE.bio[0]}</p>
            <p className="about-para">{PROFILE.bio[1]}</p>

            <div className="fact-grid">
              <div className="fact">
                <p className="mono-label">Education</p>
                <p className="fact-big">{PROFILE.education.school}</p>
                <p className="fact-small">
                  {PROFILE.education.degree}
                  {"\n"}
                  {PROFILE.education.detail}
                </p>
              </div>
              <div className="fact">
                <p className="mono-label">Based in</p>
                <p className="fact-big">{PROFILE.basedIn.city}</p>
                <p className="fact-small">{PROFILE.basedIn.detail}</p>
              </div>
            </div>

            <p className="mono-label ach-title">★ Achievements</p>
            <div className="ach-list">
              {PROFILE.achievements.map((item, i) => (
                <div key={item} className="ach-item">
                  <span className="ach-num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
