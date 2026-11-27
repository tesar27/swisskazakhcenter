const navItems = [
  "ABOUT STCC",
  "MEMBERSHIP",
  "EVENTS",
  "WORKING GROUPS",
  "LEGAL",
  "CONTACT US",
  "ARTICLE",
];

const upcomingEvents = [
  {
    date: "04 Dec 2026 | 11:30 AM - 02:00 PM",
    title: "Swiss Peak Cafe & Restaurant Bangkok",
    subtitle: "STCC Connect: Christmas Fundue Lunch",
  },
  {
    date: "18 Jan 2027 | 09:00 AM - 12:00 PM",
    title: "Swiss Business Circle Geneva",
    subtitle: "STCC Networking Breakfast",
  },
];

const pastEvents = [
  {
    date: "26 Nov 2026 | 09:00 AM - 11:00 AM",
    title: "Embassy of Switzerland",
    subtitle: "Sector spotlight: STCC x Respondek & Fan",
  },
  {
    date: "12 Oct 2026 | 02:00 PM - 05:00 PM",
    title: "Swiss Innovation Forum",
    subtitle: "Startup and investment connections",
  },
];

const sponsors = [
  { label: "BUCHER", tone: "dark" },
  { label: "COSMO", tone: "blue" },
  { label: "DACHSER", tone: "gold" },
  { label: "E@", tone: "green" },
  { label: "Luther.", tone: "pink" },
  { label: "Nestlé.", tone: "tan" },
  { label: "BAK", tone: "light" },
  { label: "contagi", tone: "purple" },
  { label: "mister LOO", tone: "rose" },
];

export default function Home() {
  return (
    <div className="page-shell">
      <div className="top-red-bar">
        <a href="#main-content">Skip to main content</a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand-block" aria-label="Swiss Kazakh Cultural Center brand">
            <div className="brand-wordmark">
              <span className="brand-english">Swiss</span>
              <span className="brand-italic">Kazakh</span>
            </div>
            <div className="brand-subtitle">CHAMBER OF COMMERCE</div>
          </div>

          <div className="header-search" aria-label="Search">
            <span className="search-icon">⌕</span>
            <span>SEARCH</span>
          </div>

          <div className="header-actions">
            <button type="button" className="header-action secondary">
              Login
            </button>
            <button type="button" className="header-action primary">
              Register
            </button>
            <button type="button" className="social-button" aria-label="Follow us">
              f
            </button>
          </div>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href="#" className="nav-link">
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content" className="page-main">
        <section className="hero-section">
          <div className="hero-content">
            <p>Welcome to the</p>
            <h1>
              Swiss <span>Kazakh</span> Cultural Center
            </h1>
            <div className="hero-actions">
              <button type="button" className="hero-btn primary">
                History
              </button>
              <button type="button" className="hero-btn secondary">
                See All Events
              </button>
            </div>
          </div>
        </section>

        <section className="news-layout">
          <article className="feature-card">
            <div
              className="feature-image"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(13,18,27,0.2), rgba(13,18,27,0.68)), url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80')",
              }}
            >
              <div className="feature-badge">FEATURED NEWS</div>
              <div className="feature-title">
                STCC Office <br />
                Expansion and <br />
                Opening of the S...
              </div>
            </div>
            <button type="button" className="feature-link">
              Read All About It
            </button>
          </article>

          <div className="events-panel">
            <div className="section-header">
              <h2>Upcoming Events</h2>
              <a href="#">See All Events</a>
            </div>

            {upcomingEvents.map((event) => (
              <div key={event.subtitle} className="event-row">
                <div className="event-card-mini">
                  <div className="mini-badge">CHRISTMAS</div>
                  <div className="mini-badge alt">FONDUE LUNCH</div>
                </div>
                <div className="event-meta">
                  <div className="event-date">{event.date}</div>
                  <div className="event-place">{event.title}</div>
                  <div className="event-name">{event.subtitle}</div>
                </div>
                <div className="event-actions">
                  <button type="button" aria-label="Add event" className="tiny-icon">
                    +
                  </button>
                  <button type="button" aria-label="Share event" className="tiny-icon">
                    ↗
                  </button>
                </div>
              </div>
            ))}

            <div className="section-header section-header-next">
              <h2>Past Events</h2>
              <a href="#">See All Events</a>
            </div>

            {pastEvents.map((event) => (
              <div key={event.subtitle} className="event-row past">
                <div className="event-poster">
                  <div className="poster-swatch" />
                </div>
                <div className="event-meta">
                  <div className="event-date">{event.date}</div>
                  <div className="event-place">{event.title}</div>
                  <div className="event-name">{event.subtitle}</div>
                </div>
                <div className="event-actions compact">
                  <button type="button" aria-label="Share event" className="tiny-icon">
                    ↗
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <div className="cta-inner">
            <h3>
              Join us and become a part of the Swiss-Kazakh Business
              Community
            </h3>
            <div className="cta-buttons">
              <button type="button" className="cta-button outlined">
                Application
              </button>
              <button type="button" className="cta-button outlined">
                Directory
              </button>
            </div>
          </div>
        </section>

        <section className="newsletter-strip">
          <div className="newsletter-label">STAY UP TO DATE</div>
          <div className="newsletter-form">
            <span className="input-icon">✉</span>
            <input type="email" placeholder="Enter Your Business Email" />
          </div>
          <button type="button" className="newsletter-button">
            SIGN UP
          </button>
        </section>

        <section className="sponsor-section" aria-label="Sponsors and partners">
          <div className="sponsor-group">
            <h4>Platinum Sponsor</h4>
            <div className="sponsor-grid">
              {sponsors.slice(0, 3).map((sponsor) => (
                <div key={sponsor.label} className={`brand-badge ${sponsor.tone}`}>
                  {sponsor.label}
                </div>
              ))}
            </div>
          </div>

          <div className="sponsor-group">
            <h4>Gold Sponsor</h4>
            <div className="sponsor-grid compact">
              {sponsors.slice(3, 6).map((sponsor) => (
                <div key={sponsor.label} className={`brand-badge ${sponsor.tone}`}>
                  {sponsor.label}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-mark">✚</span>
            <div>
              <strong>SWITZERLAND</strong>
              <span>GLOBAL ENTERPRISE</span>
            </div>
          </div>

          <div className="footer-logo-pair">
            <div className="footer-flag">❖</div>
          </div>

          <div className="footer-badge">
            <span className="crest">◈</span>
          </div>
        </div>

        <div className="footer-lower">
          <div className="footer-column subscribe">
            <h5>SUBSCRIBE TO OUR NEWSLETTER</h5>
            <div className="footer-form">
              <input type="email" placeholder="Enter Your Business Email" />
              <button type="button">Sign Up</button>
            </div>
          </div>

          <div className="footer-column">
            <h5>NAVIGATE</h5>
            <ul>
              <li>History</li>
              <li>News</li>
              <li>Events</li>
              <li>Become a member</li>
              <li>Links</li>
            </ul>
          </div>

          <div className="footer-column">
            <h5>STAY CONNECTED WITH US</h5>
            <div className="social-icons">
              <span>f</span>
              <span>in</span>
            </div>
          </div>

          <div className="footer-column">
            <h5>CONTACT INFORMATION</h5>
            <p>SWISSKAZAKH CHAMBER OF COMMERCE</p>
            <p>
              c/o Embassy of
              <br />
              Switzerland
              <br />
              35 North Wireles Road,
              <br />
              Lumpini, Phatumwan,
              <br />
              Bangkok 10330
            </p>
            <p>Telephone: +66 2 038 53 05</p>
            <p>Email: secretary@swisskazakh.com</p>
          </div>
        </div>

        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <span>Powered by GlueUp</span>
          <a href="#">Terms of Use</a>
        </div>
      </footer>
    </div>
  );
}
