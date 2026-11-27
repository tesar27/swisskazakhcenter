"use client";

import React, { useEffect, useState } from "react";

/**
 * Swiss Kazakh Center
 * Self-contained Next.js homepage.
 *
 * Integration:
 * 1. Copy this file into your Next.js project.
 * 2. Import SwissKazakhCenter into app/page.tsx.
 * 3. Replace placeholder contact information and links.
 * 4. Connect newsletter and contact forms to your backend.
 * 5. Replace demonstration news/events with CMS data.
 */

const CONTENT = {
  name: "Swiss Kazakh Center",
  shortName: "SKC",
  tagline: "Connecting Switzerland and Kazakhstan",
  description:
    "A platform fostering economic cooperation, investment opportunities, cultural exchange and lasting partnerships between Switzerland and Kazakhstan.",
  email: "info@swisskazakhcenter.com",
  location: "Switzerland",
};

const navigation = [
  { label: "About Us", href: "#about" },
  { label: "Our Focus", href: "#focus" },
  { label: "News", href: "#news" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

const focusAreas = [
  {
    number: "01",
    title: "Trade & Business",
    description:
      "Building connections between Swiss and Kazakh companies, supporting market access, partnerships and international trade.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Investment",
    description:
      "Connecting investors, entrepreneurs and institutions to explore opportunities and develop sustainable projects.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Culture & Heritage",
    description:
      "Celebrating the cultural heritage of both nations and creating opportunities for dialogue and mutual understanding.",
    icon: "✳",
  },
  {
    number: "04",
    title: "Education & Innovation",
    description:
      "Encouraging knowledge exchange, academic partnerships, technology transfer and cooperation between institutions.",
    icon: "◎",
  },
];

const news = [
  {
    category: "Center News",
    date: "21 October 2026",
    title:
      "Swiss–Kazakh Cultural and Business Centre inaugurated in Schaffhausen",
    description:
      "A new platform dedicated to strengthening economic, commercial and cultural relations between Switzerland and Kazakhstan.",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85",
    href: "#contact",
  },
  {
    category: "Business",
    date: "Coming soon",
    title: "Discover new opportunities for Swiss–Kazakh cooperation",
    description:
      "Explore opportunities for companies, investors and entrepreneurs seeking to establish international partnerships.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85",
    href: "#focus",
  },
  {
    category: "Culture",
    date: "Coming soon",
    title: "Bringing two cultures closer together",
    description:
      "Discover the traditions, creativity and cultural heritage that connect Switzerland and Kazakhstan.",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=85",
    href: "#focus",
  },
];

const events = [
  {
    day: "21",
    month: "OCT",
    year: "2026",
    title: "Official Opening of the Swiss–Kazakh Cultural and Business Centre",
    location: "Schaffhausen, Switzerland",
    description:
      "An important milestone in strengthening economic and cultural relations between the two countries.",
  },
  {
    day: "—",
    month: "TBA",
    year: "2027",
    title: "Swiss–Kazakh Business Networking",
    location: "Switzerland / Kazakhstan",
    description:
      "A future opportunity for entrepreneurs, companies and institutions to establish meaningful connections.",
  },
];

const partners = [
  "BUSINESS",
  "INNOVATION",
  "CULTURE",
  "EDUCATION",
  "INVESTMENT",
];

const styles = `
  :root {
    --sk-red: #d52b35;
    --sk-dark: #17191b;
    --sk-muted: #74777b;
    --sk-light: #f6f6f4;
    --sk-border: #e9e9e7;
    --sk-white: #ffffff;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
  }

  .skc {
    background: white;
    color: var(--sk-dark);
    font-family: Arial, Helvetica, sans-serif;
    overflow: hidden;
  }

  .skc a {
    color: inherit;
    text-decoration: none;
  }

  .skc button,
  .skc input {
    font: inherit;
  }

  .sk-container {
    width: min(1200px, calc(100% - 64px));
    margin: 0 auto;
  }

  .sk-topbar {
    height: 36px;
    background: #17191b;
    color: white;
    font-size: 11px;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 max(32px, calc((100% - 1200px) / 2));
  }

  .sk-topbar span:last-child {
    color: #d9d9d9;
  }

  .sk-header {
    height: 94px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 max(32px, calc((100% - 1200px) / 2));
    background: white;
    position: relative;
    z-index: 10;
    border-bottom: 1px solid #f1f1f1;
  }

  .sk-logo {
    display: flex;
    align-items: center;
    gap: 13px;
  }

  .sk-logo-symbol {
    width: 43px;
    height: 43px;
    background: var(--sk-red);
    color: white;
    display: grid;
    place-items: center;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: -2px;
  }

  .sk-logo-text strong {
    display: block;
    font-size: 15px;
    letter-spacing: .4px;
  }

  .sk-logo-text small {
    display: block;
    color: var(--sk-muted);
    font-size: 9px;
    letter-spacing: 2px;
    margin-top: 5px;
  }

  .sk-nav {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .sk-nav a {
    font-size: 12px;
    font-weight: 600;
    transition: color .2s;
  }

  .sk-nav a:hover {
    color: var(--sk-red);
  }

  .sk-nav .sk-nav-cta {
    padding: 14px 20px;
    background: var(--sk-red);
    color: white;
  }

  .sk-menu {
    display: none;
    border: none;
    background: transparent;
    font-size: 25px;
    cursor: pointer;
  }

  .sk-hero {
    min-height: 610px;
    background:
      linear-gradient(90deg, rgba(10,16,21,.83) 0%, rgba(10,16,21,.54) 55%, rgba(10,16,21,.12) 100%),
      url("https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=2000&q=90") center 48% / cover;
    display: flex;
    align-items: center;
    color: white;
    position: relative;
  }

  .sk-hero-content {
    max-width: 1200px;
    width: calc(100% - 64px);
    margin: auto;
    padding: 90px 0;
  }

  .sk-eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--sk-red);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
  }

  .sk-eyebrow:before {
    content: "";
    width: 32px;
    height: 2px;
    background: var(--sk-red);
  }

  .sk-hero h1 {
    font-size: clamp(44px, 6vw, 76px);
    line-height: 1.08;
    letter-spacing: -3px;
    max-width: 760px;
    margin: 28px 0;
    font-weight: 600;
  }

  .sk-hero h1 span {
    color: #ff626a;
  }

  .sk-hero-description {
    color: #e3e3e3;
    max-width: 530px;
    font-size: 15px;
    line-height: 1.9;
  }

  .sk-buttons {
    display: flex;
    gap: 14px;
    margin-top: 38px;
    flex-wrap: wrap;
  }

  .sk-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 16px 25px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: .25s;
  }

  .sk-btn-primary {
    background: var(--sk-red);
    color: white !important;
  }

  .sk-btn-primary:hover {
    background: #b91e29;
  }

  .sk-btn-outline {
    border-color: rgba(255,255,255,.65);
    color: white !important;
  }

  .sk-btn-outline:hover {
    background: white;
    color: var(--sk-dark) !important;
  }

  .sk-hero-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    border-top: 1px solid rgba(255,255,255,.2);
    padding: 20px max(32px, calc((100% - 1200px) / 2));
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    letter-spacing: 2px;
    color: #ddd;
  }

  .sk-section {
    padding: 105px 0;
  }

  .sk-section-light {
    background: var(--sk-light);
  }

  .sk-section-heading {
    max-width: 680px;
    margin-bottom: 52px;
  }

  .sk-section-heading h2 {
    font-size: clamp(32px, 4vw, 47px);
    line-height: 1.15;
    letter-spacing: -1.7px;
    font-weight: 500;
    margin: 20px 0;
  }

  .sk-section-heading p {
    color: var(--sk-muted);
    line-height: 1.9;
    font-size: 14px;
  }

  .sk-about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 85px;
    align-items: center;
  }

  .sk-about-image {
    position: relative;
    height: 480px;
  }

  .sk-about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sk-about-stamp {
    position: absolute;
    right: -25px;
    bottom: 30px;
    background: var(--sk-red);
    color: white;
    padding: 27px;
    width: 155px;
    font-size: 11px;
    line-height: 1.7;
    letter-spacing: 1px;
  }

  .sk-about-copy h2 {
    font-size: 43px;
    font-weight: 500;
    line-height: 1.18;
    letter-spacing: -1.5px;
    margin: 20px 0;
  }

  .sk-about-copy p {
    color: var(--sk-muted);
    line-height: 1.95;
    font-size: 14px;
    margin-bottom: 20px;
  }

  .sk-text-link {
    display: inline-flex;
    align-items: center;
    gap: 15px;
    color: var(--sk-red) !important;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    margin-top: 15px;
  }

  .sk-text-link:hover {
    gap: 22px;
  }

  .sk-focus-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--sk-border);
    border-left: 1px solid var(--sk-border);
  }

  .sk-focus-card {
    padding: 35px 27px;
    min-height: 300px;
    border-right: 1px solid var(--sk-border);
    border-bottom: 1px solid var(--sk-border);
    transition: .25s;
  }

  .sk-focus-card:hover {
    background: white;
    transform: translateY(-5px);
    box-shadow: 0 12px 35px rgba(0,0,0,.05);
  }

  .sk-focus-icon {
    font-size: 33px;
    color: var(--sk-red);
    margin: 24px 0;
  }

  .sk-focus-number {
    color: #aaa;
    font-size: 11px;
    letter-spacing: 2px;
  }

  .sk-focus-card h3 {
    font-size: 19px;
    font-weight: 600;
    margin: 15px 0;
  }

  .sk-focus-card p {
    color: var(--sk-muted);
    font-size: 12px;
    line-height: 1.9;
  }

  .sk-quote {
    background: #17191b;
    color: white;
    padding: 75px 0;
    text-align: center;
  }

  .sk-quote-inner {
    max-width: 850px;
    margin: auto;
    padding: 0 25px;
  }

  .sk-quote-mark {
    color: var(--sk-red);
    font-size: 60px;
    line-height: 1;
  }

  .sk-quote h2 {
    font-size: clamp(26px, 4vw, 40px);
    line-height: 1.4;
    font-weight: 400;
    margin: 20px 0;
  }

  .sk-quote p {
    color: #aaa;
    font-size: 11px;
    letter-spacing: 2px;
  }

  .sk-news-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
  }

  .sk-news-card {
    border: 1px solid var(--sk-border);
    background: white;
    transition: .25s;
  }

  .sk-news-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 35px rgba(0,0,0,.07);
  }

  .sk-news-image {
    height: 220px;
    overflow: hidden;
  }

  .sk-news-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .5s;
  }

  .sk-news-card:hover img {
    transform: scale(1.05);
  }

  .sk-news-content {
    padding: 26px;
  }

  .sk-news-meta {
    font-size: 10px;
    letter-spacing: 1px;
    color: var(--sk-red);
    font-weight: 700;
    text-transform: uppercase;
  }

  .sk-news-content h3 {
    font-size: 19px;
    line-height: 1.4;
    margin: 16px 0;
    font-weight: 600;
  }

  .sk-news-content p {
    font-size: 12px;
    line-height: 1.9;
    color: var(--sk-muted);
  }

  .sk-events-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .sk-event {
    display: flex;
    gap: 25px;
    background: white;
    border: 1px solid var(--sk-border);
    padding: 30px;
  }

  .sk-event-date {
    min-width: 70px;
    text-align: center;
    border-right: 1px solid var(--sk-border);
    padding-right: 22px;
  }

  .sk-event-date strong {
    display: block;
    font-size: 36px;
    font-weight: 500;
  }

  .sk-event-date span {
    color: var(--sk-red);
    font-size: 11px;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .sk-event-info h3 {
    font-size: 17px;
    line-height: 1.5;
    margin: 0 0 10px;
  }

  .sk-event-info p {
    color: var(--sk-muted);
    font-size: 12px;
    line-height: 1.8;
  }

  .sk-partners {
    border-top: 1px solid var(--sk-border);
    border-bottom: 1px solid var(--sk-border);
    padding: 42px 0;
  }

  .sk-partners-label {
    text-align: center;
    font-size: 10px;
    color: var(--sk-muted);
    letter-spacing: 2px;
    margin-bottom: 30px;
  }

  .sk-partners-list {
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: 25px;
    flex-wrap: wrap;
  }

  .sk-partners-list span {
    color: #999;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
  }

  .sk-cta {
    padding: 90px 0;
    background:
      linear-gradient(90deg, rgba(16,22,27,.93), rgba(16,22,27,.7)),
      url("https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1600&q=85") center / cover;
    color: white;
  }

  .sk-cta-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
  }

  .sk-cta h2 {
    font-size: clamp(30px, 4vw, 45px);
    font-weight: 500;
    letter-spacing: -1px;
    margin: 20px 0;
  }

  .sk-cta p {
    color: #ccc;
    font-size: 13px;
    line-height: 1.8;
    max-width: 580px;
  }

  .sk-footer {
    background: #17191b;
    color: white;
    padding: 75px 0 25px;
  }

  .sk-footer-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1.3fr;
    gap: 50px;
    padding-bottom: 60px;
  }

  .sk-footer h4 {
    font-size: 11px;
    letter-spacing: 2px;
    margin: 0 0 25px;
  }

  .sk-footer p,
  .sk-footer a {
    color: #aaa;
    font-size: 12px;
    line-height: 2;
  }

  .sk-footer a:hover {
    color: white;
  }

  .sk-footer-links {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .sk-newsletter {
    display: flex;
    margin-top: 20px;
    border-bottom: 1px solid #666;
  }

  .sk-newsletter input {
    background: transparent;
    border: none;
    outline: none;
    padding: 13px 0;
    color: white;
    width: 100%;
    min-width: 0;
    font-size: 12px;
  }

  .sk-newsletter button {
    color: white;
    background: var(--sk-red);
    border: none;
    padding: 0 17px;
    cursor: pointer;
  }

  .sk-footer-bottom {
    border-top: 1px solid #333;
    padding-top: 25px;
    display: flex;
    justify-content: space-between;
    gap: 20px;
    color: #888;
    font-size: 10px;
  }

  .sk-footer-bottom a {
    font-size: 10px;
  }

  .sk-success {
    color: #91d6a4;
    font-size: 11px;
    margin-top: 12px;
  }

  @media (max-width: 900px) {
    .sk-nav {
      gap: 16px;
    }

    .sk-focus-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .sk-about-grid {
      gap: 40px;
    }

    .sk-footer-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .sk-news-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 650px) {
    .sk-container {
      width: calc(100% - 40px);
    }

    .sk-topbar {
      padding: 0 20px;
      font-size: 9px;
    }

    .sk-header {
      height: 75px;
      padding: 0 20px;
    }

    .sk-logo-text strong {
      font-size: 12px;
    }

    .sk-logo-text small {
      font-size: 8px;
    }

    .sk-menu {
      display: block;
    }

    .sk-nav {
      display: none;
      position: absolute;
      top: 75px;
      left: 0;
      right: 0;
      background: white;
      flex-direction: column;
      align-items: stretch;
      padding: 20px;
      box-shadow: 0 10px 20px rgba(0,0,0,.08);
      gap: 0;
    }

    .sk-nav.sk-nav-open {
      display: flex;
    }

    .sk-nav a {
      padding: 16px 5px;
      border-bottom: 1px solid var(--sk-border);
    }

    .sk-nav .sk-nav-cta {
      text-align: center;
      margin-top: 12px;
    }

    .sk-hero {
      min-height: 620px;
    }

    .sk-hero-content {
      width: calc(100% - 40px);
    }

    .sk-hero h1 {
      letter-spacing: -1.5px;
    }

    .sk-hero-bottom {
      padding: 17px 20px;
      font-size: 8px;
    }

    .sk-section {
      padding: 75px 0;
    }

    .sk-about-grid {
      grid-template-columns: 1fr;
    }

    .sk-about-image {
      height: 330px;
    }

    .sk-about-stamp {
      right: 0;
      width: 130px;
    }

    .sk-about-copy h2 {
      font-size: 36px;
    }

    .sk-focus-grid {
      grid-template-columns: 1fr;
    }

    .sk-focus-card {
      min-height: 230px;
    }

    .sk-news-grid,
    .sk-events-grid {
      grid-template-columns: 1fr;
    }

    .sk-cta-inner {
      flex-direction: column;
      align-items: flex-start;
    }

    .sk-footer-grid {
      grid-template-columns: 1fr;
      gap: 35px;
    }

    .sk-footer-bottom {
      flex-direction: column;
    }
  }
`;

export default function SwissKazakhCenter() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    // TODO: Connect to your newsletter API.
    console.log("Newsletter subscription:", email);

    setSubscribed(true);
    setEmail("");
  }

  return (
    <main className="skc">
      <style>{styles}</style>

      {/* TOP BAR */}
      <div className="sk-topbar">
        <span>SWITZERLAND — KAZAKHSTAN</span>
        <span>Building bridges. Creating opportunities.</span>
      </div>

      {/* HEADER */}
      <header className="sk-header">
        <a href="#" className="sk-logo">
          <div className="sk-logo-symbol">SK</div>
          <div className="sk-logo-text">
            <strong>SWISS KAZAKH CENTER</strong>
            <small>SWITZERLAND · KAZAKHSTAN</small>
          </div>
        </a>

        <button
          className="sk-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <nav className={`sk-nav ${menuOpen ? "sk-nav-open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="sk-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            GET IN TOUCH ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="sk-hero">
        <div className="sk-hero-content">
          <div className="sk-eyebrow">An International Platform</div>

          <h1>
            Connecting two nations.
            <br />
            Creating <span>opportunities.</span>
          </h1>

          <p className="sk-hero-description">
            Welcome to the Swiss Kazakh Center — a platform connecting
            Switzerland and Kazakhstan through business, investment, innovation
            and cultural exchange.
          </p>

          <div className="sk-buttons">
            <a href="#about" className="sk-btn sk-btn-primary">
              DISCOVER OUR CENTER →
            </a>
            <a href="#focus" className="sk-btn sk-btn-outline">
              OUR ACTIVITIES
            </a>
          </div>
        </div>

        <div className="sk-hero-bottom">
          <span>SWITZERLAND</span>
          <span>ONE VISION · TWO NATIONS</span>
          <span>KAZAKHSTAN</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sk-section" id="about">
        <div className="sk-container sk-about-grid">
          <div className="sk-about-image">
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&q=85"
              alt="Mountain landscape representing international connections"
            />
            <div className="sk-about-stamp">
              SWITZERLAND
              <br />
              MEETS
              <br />
              KAZAKHSTAN
            </div>
          </div>

          <div className="sk-about-copy">
            <div className="sk-eyebrow">Who We Are</div>

            <h2>
              A bridge between
              <br />
              two worlds.
            </h2>

            <p>
              Switzerland and Kazakhstan share a strong potential for
              cooperation across business, technology, education and culture.
            </p>

            <p>
              The Swiss Kazakh Center aims to bring these opportunities closer
              together by providing a platform where businesses, institutions,
              investors and communities can connect.
            </p>

            <p>
              Our ambition is to encourage meaningful partnerships, facilitate
              knowledge exchange and strengthen the relationship between our two
              countries.
            </p>

            <a href="#focus" className="sk-text-link">
              DISCOVER OUR MISSION →
            </a>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="sk-section sk-section-light" id="focus">
        <div className="sk-container">
          <div className="sk-section-heading">
            <div className="sk-eyebrow">What We Do</div>
            <h2>
              Creating connections
              <br />
              that move us forward.
            </h2>
            <p>
              Our activities are designed to strengthen cooperation between
              Switzerland and Kazakhstan across several important areas.
            </p>
          </div>

          <div className="sk-focus-grid">
            {focusAreas.map((area) => (
              <article className="sk-focus-card" key={area.number}>
                <div className="sk-focus-number">{area.number}</div>
                <div className="sk-focus-icon">{area.icon}</div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="sk-quote">
        <div className="sk-quote-inner">
          <div className="sk-quote-mark">“</div>
          <h2>
            Different traditions. Shared ambitions. A future built through
            cooperation.
          </h2>
          <p>SWISS KAZAKH CENTER</p>
        </div>
      </section>

      {/* NEWS */}
      <section className="sk-section" id="news">
        <div className="sk-container">
          <div className="sk-section-heading">
            <div className="sk-eyebrow">Latest Updates</div>
            <h2>News & Insights</h2>
            <p>
              Stay informed about developments, initiatives and opportunities
              connecting Switzerland and Kazakhstan.
            </p>
          </div>

          <div className="sk-news-grid">
            {news.map((item) => (
              <article className="sk-news-card" key={item.title}>
                <a href={item.href}>
                  <div className="sk-news-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="sk-news-content">
                    <div className="sk-news-meta">
                      {item.category} · {item.date}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="sk-text-link">READ MORE →</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="sk-section sk-section-light" id="events">
        <div className="sk-container">
          <div className="sk-section-heading">
            <div className="sk-eyebrow">What's Happening</div>
            <h2>Events & Activities</h2>
            <p>
              Discover opportunities to meet, exchange ideas and develop new
              relationships.
            </p>
          </div>

          <div className="sk-events-grid">
            {events.map((event, index) => (
              <article className="sk-event" key={index}>
                <div className="sk-event-date">
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                  <p>{event.year}</p>
                </div>

                <div className="sk-event-info">
                  <h3>{event.title}</h3>
                  <p>⌖ {event.location}</p>
                  <p>{event.description}</p>
                  <a href="#contact" className="sk-text-link">
                    LEARN MORE →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS OF COOPERATION */}
      <section className="sk-partners">
        <div className="sk-container">
          <div className="sk-partners-label">AREAS OF COOPERATION</div>
          <div className="sk-partners-list">
            {partners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="sk-cta" id="contact">
        <div className="sk-container sk-cta-inner">
          <div>
            <div className="sk-eyebrow">Let's Work Together</div>
            <h2>
              Your next opportunity
              <br />
              starts with a connection.
            </h2>
            <p>
              Whether you are a company, investor, institution or individual, we
              welcome opportunities to build meaningful relationships between
              Switzerland and Kazakhstan.
            </p>
          </div>

          <a href={`mailto:${CONTENT.email}`} className="sk-btn sk-btn-primary">
            CONTACT OUR TEAM →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="sk-footer">
        <div className="sk-container">
          <div className="sk-footer-grid">
            <div>
              <div className="sk-logo">
                <div className="sk-logo-symbol">SK</div>
                <div className="sk-logo-text">
                  <strong style={{ color: "white" }}>
                    SWISS KAZAKH CENTER
                  </strong>
                  <small>SWITZERLAND · KAZAKHSTAN</small>
                </div>
              </div>

              <p>
                Connecting Switzerland and Kazakhstan through business, culture,
                innovation and international cooperation.
              </p>
            </div>

            <div>
              <h4>EXPLORE</h4>
              <div className="sk-footer-links">
                <a href="#about">About Us</a>
                <a href="#focus">Our Focus</a>
                <a href="#news">News</a>
                <a href="#events">Events</a>
              </div>
            </div>

            <div>
              <h4>COOPERATION</h4>
              <div className="sk-footer-links">
                <a href="#focus">Business</a>
                <a href="#focus">Investment</a>
                <a href="#focus">Culture</a>
                <a href="#focus">Education</a>
              </div>
            </div>

            <div>
              <h4>STAY CONNECTED</h4>
              <p>
                Subscribe to receive updates about our activities and
                opportunities.
              </p>

              <form className="sk-newsletter" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                />
                <button type="submit" aria-label="Subscribe">
                  →
                </button>
              </form>

              {subscribed && (
                <div className="sk-success">Thank you for your interest!</div>
              )}
            </div>
          </div>

          <div className="sk-footer-bottom">
            <span>
              © {year ?? "2026"} Swiss Kazakh Center. All rights reserved.
            </span>
            <span>Switzerland · Kazakhstan</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
