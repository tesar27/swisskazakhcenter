"use client";

import { useEffect, useRef, useState } from "react";

const navItems = ["About Us", "Membership", "Sponsorship", "Events", "Networking"];

const languageOptions = [
  { code: "EN", label: "English" },
  { code: "KZ", label: "Kazakh" },
  { code: "DE", label: "German" },
  { code: "RU", label: "Russian" },
];

export default function Home() {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState("EN");
  const languageMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isLanguageOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setIsLanguageOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isLanguageOpen]);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-block" aria-label="Swiss Kazakh Cultural Center brand">
            <div className="brand-mark">
              <img src="/logo.png" alt="Swiss Kazakh Cultural Center logo" />
            </div>
          </div>

          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item} href="#" className="nav-link">
                {item}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="language-switcher" ref={languageMenuRef}>
              <button
                type="button"
                className="language-toggle"
                aria-label="Select language"
                aria-expanded={isLanguageOpen}
                onClick={() => setIsLanguageOpen((current) => !current)}
              >
                {activeLanguage}
              </button>

              <div
                className={`language-menu ${isLanguageOpen ? "open" : "closed"}`}
                role="menu"
                aria-label="Language menu"
              >
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    className={`language-option ${
                      activeLanguage === option.code ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveLanguage(option.code);
                      setIsLanguageOpen(false);
                    }}
                  >
                    {option.code}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="join-button">
              Join Us
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-main">
        <section className="hero-section">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p>Building bridges</p>
            <h1>
              Swiss Kazakh <span>Cultural Center</span>
            </h1>
            <div className="hero-copy">
              Based in Schaffhausen, Switzerland, we bring together people and
              businesses to build lasting cultural and commercial relationships.
            </div>
            <div className="hero-actions">
              <button type="button" className="hero-btn primary">
                Become a Member
              </button>
              <button type="button" className="hero-btn secondary">
                Explore Events
              </button>
            </div>
          </div>
        </section>

        <section className="info-grid">
          <article className="feature-card">
            <div className="feature-image">
              <div className="feature-badge">Our mission</div>
              <div className="feature-title">
                Connecting communities, businesses, and opportunities.
              </div>
            </div>
          </article>

          <div className="info-panel">
            <div className="section-header">
              <h2>Why members join</h2>
            </div>

            <div className="value-list">
              <div className="value-item">
                <span className="value-index">01</span>
                <div>
                  <h3>Professional relationships</h3>
                  <p>Build trusted connections with Swiss and Kazakh leaders.</p>
                </div>
              </div>

              <div className="value-item">
                <span className="value-index">02</span>
                <div>
                  <h3>Cultural exchange</h3>
                  <p>Celebrate identity, traditions, and cross-border understanding.</p>
                </div>
              </div>

              <div className="value-item">
                <span className="value-index">03</span>
                <div>
                  <h3>Business opportunities</h3>
                  <p>Access events, introductions, and partnerships that create value.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="cta-content">
            <div>
              <p className="eyebrow">Membership</p>
              <h3>Become part of a trusted Swiss-Kazakh network.</h3>
            </div>
            <button type="button" className="cta-button">
              Apply Now
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-mark">✦</div>
            <div>
              <strong>Swiss Kazakh</strong>
              <span>Cultural Center</span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Membership</a>
            <a href="#">Events</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-contact">
            <p>Schaffhausen, Switzerland</p>
            <p>hello@swisskazakhcenter.ch</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
