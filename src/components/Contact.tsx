import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS } from "../lib/emailjs";
import { PROFILE } from "../content/profile";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;
    setStatus("sending");
    emailjs
      .sendForm(
        EMAILJS.SERVICE_ID,
        EMAILJS.TEMPLATE_ID,
        formRef.current,
        EMAILJS.PUBLIC_KEY,
      )
      .then(() => {
        setStatus("sent");
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 60 }}>
      <div className="container">
        <div className="reveal" data-reveal>
          <p className="contact-eyebrow">05 — Contact</p>
          <h2 className="contact-title">
            Let's build
            <br />
            something.
          </h2>
        </div>

        <div className="contact-grid">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="contact-form reveal"
            data-reveal
          >
            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.dev"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Let's build something…"
              />
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="form-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message ↗"}
              </button>
              <span aria-live="polite">
                {status === "sent" && (
                  <span className="form-ok">✓ Thanks — I'll reply soon.</span>
                )}
                {status === "error" && (
                  <span className="form-err">
                    ✕ Something broke — email me directly instead.
                  </span>
                )}
              </span>
            </div>
          </form>

          <div className="contact-card reveal reveal-d1" data-reveal>
            <p className="mono-label">Or reach me directly</p>
            <a href={`mailto:${PROFILE.email}`} className="contact-email">
              {PROFILE.email}
            </a>
            <p className="contact-line">{PROFILE.phone}</p>
            <p className="contact-line">{PROFILE.location}</p>
            <div className="contact-socials">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
              >
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
              >
                X
              </a>
            </div>
          </div>
        </div>

        <footer className="footer">
          <span className="footer-text">© 2026 Abhay Madan</span>
          <span className="footer-text">Software Engineer · Delhi, India</span>
          <a href="#top" className="footer-top">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
