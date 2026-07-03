import { Fragment } from "react";
import { PROFILE } from "../content/profile";

export default function Marquee() {
  const items = PROFILE.marquee;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <Fragment key={copy}>
            {items.map((item) => (
              <Fragment key={`${copy}-${item}`}>
                <span>{item}</span>
                <span className="marquee-star">✦</span>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
