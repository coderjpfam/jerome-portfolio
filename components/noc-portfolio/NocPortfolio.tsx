"use client";

import { useEffect, useState } from "react";
import portfolioData from "@/data/portfolio.json";
import { Reveal } from "./Reveal";
import "./noc-portfolio.css";

const NAV_LINKS = [
  { href: "#about", label: "About", mobile: true },
  { href: "#experience", label: "Experience", mobile: false },
  { href: "#skills", label: "Skills", mobile: false },
  { href: "#projects", label: "Projects", mobile: false },
  { href: "#contact", label: "Contact", mobile: false },
] as const;

const SKILL_GROUPS = [
  {
    label: "// Networking",
    cls: "a",
    key: "networking" as const,
    type: "pills" as const,
  },
  {
    label: "// NOC Tools",
    cls: "c",
    key: "tools" as const,
    type: "pills" as const,
  },
  {
    label: "// Hardware",
    cls: "g",
    key: "hardware" as const,
    type: "pills" as const,
  },
  {
    label: "// Programming",
    cls: "r",
    key: "programming" as const,
    type: "pills" as const,
  },
  {
    label: "// OS & Process",
    cls: "t",
    key: "osOther" as const,
    type: "pills" as const,
  },
  {
    label: "// Attributes",
    cls: "a",
    key: "strengths" as const,
    type: "attrs" as const,
  },
];

const STATUS_ROWS: { key: string; html: string }[] = [
  { key: "UPTIME", html: '<span class="sc-v g">99.9%</span>' },
  { key: "ALERTS", html: '<span class="sc-v c">MANAGED</span>' },
  { key: "SLA", html: '<span class="sc-v g">COMPLIANT</span>' },
  { key: "EXPERIENCE", html: '<span class="sc-v">2 YRS</span>' },
  {
    key: "LOCATION",
    html: "", // filled from data
  },
  {
    key: "STATUS",
    html:
      '<span class="sc-v g" style="display:flex;align-items:center;gap:6px"><span class="dot-live"></span>ACTIVE</span>',
  },
];

export function NocPortfolio() {
  const DATA = portfolioData;
  const [light, setLight] = useState(false);
  const [clock, setClock] = useState("");

  const nameParts = DATA.basics.name.split(" ");
  const firstName = nameParts.slice(0, -1).join(" ");
  const lastName = nameParts[nameParts.length - 1] ?? "";

  const locationShort = DATA.basics.location
    .split(",")
    .slice(-2)
    .join(",")
    .trim();

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString("en-US", { hour12: false }),
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const telHref = `tel:${DATA.basics.phone.replace(/\s/g, "")}`;

  return (
    <div className={`noc-portfolio-root${light ? " light" : ""}`}>
      <nav className="nav-enter">
        <div className="nav-brand nav-brand-enter">
          <div className="dot-live" />
          <span className="nav-status">NOC_ONLINE</span>
        </div>
        <div className="nav-right nav-right-enter">
          {NAV_LINKS.map(({ href, label, mobile }) => (
            <a key={href} href={href} className={mobile ? "m" : undefined}>
              {label}
            </a>
          ))}
          <button
            type="button"
            className="theme-btn"
            onClick={() => setLight((v) => !v)}
          >
            ◑ MODE
          </button>
        </div>
      </nav>

      <div id="app">
        <div className="wrap">
          <section className="hero" id="about">
            <Reveal className="hero-grid">
              <div className="hero-copy">
                <p className="hero-tag">[ Personnel File // Active Record ]</p>
                <h1 className="name">
                  {firstName}
                  <br />
                  <span>{lastName}</span>
                </h1>
                <p className="role-line">▶ {DATA.basics.title}</p>
                <p
                  className="summary"
                  dangerouslySetInnerHTML={{ __html: DATA.basics.summary }}
                />
                <div className="btns">
                  <a className="btn-p" href={`mailto:${DATA.basics.email}`}>
                    ✉ Contact Me
                  </a>
                  <a className="btn-s" href="#experience">
                    ↓ View Record
                  </a>
                </div>
              </div>
              <div className="status-card status-card-enter">
                <p className="sc-title">// System Status</p>
                {STATUS_ROWS.map((row) => {
                  const valueHtml =
                    row.key === "LOCATION"
                      ? `<span class="sc-v">${locationShort}</span>`
                      : row.html;
                  return (
                    <div
                      key={row.key}
                      className="sc-row"
                      dangerouslySetInnerHTML={{
                        __html: `<span class="sc-k">${row.key}</span>${valueHtml}`,
                      }}
                    />
                  );
                })}
              </div>
            </Reveal>
          </section>
        </div>

        <div className="wrap">
          <section id="experience">
            <Reveal>
              <p className="sh">Experience Log</p>
            </Reveal>
            <div className="exp-wrap">
              {DATA.experience.map((job, i) => (
                <Reveal
                  key={job.role + job.duration}
                  className="exp-reveal"
                  delayMs={i * 85}
                >
                  <div className="exp-item">
                  <div className={job.current ? "exp-dot" : "exp-dot old"}>
                    <span />
                  </div>
                  <div className={job.current ? "card" : "card dim"}>
                    <div className="exp-header">
                      <div>
                        <p
                          className={
                            job.current ? "exp-role" : "exp-role dim"
                          }
                        >
                          {job.role}
                        </p>
                        <p
                          className="exp-co"
                          dangerouslySetInnerHTML={{
                            __html: `${job.company} &nbsp;|&nbsp; ${job.client}`,
                          }}
                        />
                        <p className="exp-proj">
                          Project: {job.project}
                        </p>
                      </div>
                      <span
                        className={job.current ? "badge" : "badge old"}
                      >
                        {job.duration}
                      </span>
                    </div>
                    <ul className="resp">
                      {job.responsibilities.map((r, i) => (
                        <li
                          key={i}
                          dangerouslySetInnerHTML={{ __html: r }}
                        />
                      ))}
                    </ul>
                  </div>
                </div>
                </Reveal>
              ))}
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="skills">
            <Reveal>
              <p className="sh">Capability Matrix</p>
            </Reveal>
            <div className="skills-grid">
              {SKILL_GROUPS.map((group, i) => {
                const items =
                  group.key === "osOther"
                    ? [...DATA.skills.os, ...DATA.skills.other]
                    : group.key === "strengths"
                      ? DATA.strengths
                      : DATA.skills[group.key];

                return (
                  <Reveal
                    key={group.label}
                    className="skills-reveal-cell"
                    delayMs={i * 70}
                  >
                    <div className="sk-card">
                    <p className={`sk-cat ${group.cls}`}>{group.label}</p>
                    {group.type === "pills" ? (
                      <div className="pills">
                        {items.map((t) => (
                          <span key={t} className="pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="attr-list">
                        {items.map((s) => (
                          <div key={s} className="attr-item">
                            {s}
                          </div>
                        ))}
                      </div>
                    )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="projects">
            <Reveal>
              <p className="sh">Project Logs</p>
            </Reveal>
            <div className="proj-grid">
              {DATA.projects.map((proj, i) => (
                <Reveal
                  key={proj.name}
                  className="proj-reveal-cell"
                  delayMs={i * 100}
                >
                  <div className="proj-card">
                  <span className="proj-num">
                    [0{i + 1}]
                  </span>
                  <h3 className="proj-title">{proj.name}</h3>
                  <p className="proj-desc">{proj.description}</p>
                  <div className="pills">
                    {proj.tech.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                </Reveal>
              ))}
            </div>
          </section>
        </div>

        <div className="wrap">
          <section>
            <Reveal>
              <p className="sh">Education & Certifications</p>
            </Reveal>
            <div className="two-col">
              <Reveal delayMs={0}>
                <div className="card">
                <p className="edu-deg">{DATA.education.degree}</p>
                <p className="edu-sub">{DATA.education.university}</p>
                <p className="edu-sub">{DATA.education.college}</p>
                <div className="prog-row">
                  <div className="prog-label">
                    <span>Academic Score</span>
                    <span>{DATA.education.score}</span>
                  </div>
                  <div className="prog-bar">
                    <div
                      className="prog-fill"
                      style={{
                        width: `${DATA.education.scoreNum}%`,
                      }}
                    />
                  </div>
                  <p className="edu-grad">
                    Graduated {DATA.education.year}
                  </p>
                </div>
                </div>
              </Reveal>
              <Reveal delayMs={100}>
                <div className="card">
                {DATA.certifications.map((cert) => (
                  <div key={cert} className="cert-item">
                    <span className="cert-check">✓</span>
                    <span>{cert}</span>
                  </div>
                ))}
                </div>
              </Reveal>
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="contact">
            <Reveal>
              <p className="sh">Communication Channel</p>
            </Reveal>
            <Reveal>
              <div className="contact-card">
              <div className="c-row">
                <span className="c-key">EMAIL</span>
                <span className="c-val">
                  <a href={`mailto:${DATA.basics.email}`}>
                    {DATA.basics.email}
                  </a>
                </span>
              </div>
              <div className="c-row">
                <span className="c-key">PHONE</span>
                <span className="c-val">
                  <a href={telHref}>{DATA.basics.phone}</a>
                </span>
              </div>
              <div className="c-row">
                <span className="c-key">LOCATION</span>
                <span className="c-val">{DATA.basics.location}</span>
              </div>
              </div>
            </Reveal>
          </section>
        </div>
      </div>

      <footer>
        <Reveal className="footer-reveal">
          © {new Date().getFullYear()} {DATA.basics.name} &nbsp;·&nbsp;{" "}
          {DATA.basics.title} &nbsp;·&nbsp; <span className="footer-clock">{clock}</span>
        </Reveal>
      </footer>
    </div>
  );
}
