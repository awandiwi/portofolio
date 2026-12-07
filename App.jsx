import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Instagram, Linkedin,
  Mail, Menu, X, Code2, Award, FolderKanban, GraduationCap, ExternalLink
} from "lucide-react";
import { profile, education, experience, projects, certificates, awards, skills } from "./data";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Portfolio", "portfolio"], ["Contact", "contact"],
];

function Nav({ active, setActive }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Bagas Prasetiyo home">
        <span className="wordmark-mark">BP.</span>
        <span className="wordmark-name">BAGAS PRASETIYO</span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>
      <nav className={`nav-pill ${open ? "nav-open" : ""}`} aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a key={id} className={active === id ? "active" : ""} href={`#${id}`}
            onClick={() => { setActive(id); setOpen(false); }}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
    </header>
  );
}

function SectionLabel({ index, children, light = false }) {
  return <div className={`section-label ${light ? "label-light" : ""}`}>
    <span>{index}</span><span className="label-line" /><span>{children}</span>
  </div>;
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-topline">
        <span>PERSONAL PORTFOLIO</span><span>EST. 2026 / INDONESIA</span>
      </div>
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR LEARNING & COLLABORATION</p>
        <h1>Curiosity<br /><em>builds</em> the future.</h1>
        <div className="hero-bottom">
          <p>Halo, saya <strong>{profile.name}</strong>.<br />Pelajar, penjelajah teknologi, dan pembelajar seumur hidup.</p>
          <a className="round-link" href="#about" aria-label="Scroll to about"><ArrowDown size={20} /></a>
        </div>
      </div>
      <div className="hero-caption"><span>01 / 04</span><span>SCROLL TO EXPLORE</span></div>
    </section>
  );
}

function ProfilePhoto() {
  return (
    <div className="profile-photo">
      <img src="/profile.jpg" alt="Foto profil Bagas Prasetiyo"
        onError={(e) => { e.currentTarget.style.display = "none"; }} />
      <div className="profile-fallback"><span>BP</span><small>YOUR PHOTO<br />GOES HERE</small></div>
      <span className="photo-index">FIG. 01 — PROFILE</span>
    </div>
  );
}

function Timeline({ items, icon: Icon }) {
  return <div className="timeline">
    {items.map((item, i) => (
      <article className="timeline-item" key={`${item.title}-${i}`}>
        <span className="timeline-index">{String(i + 1).padStart(2, "0")}</span>
        <div className="timeline-copy">
          <span className="mono timeline-period">{item.period}</span>
          <h3>{item.title}</h3>
          <p className="timeline-place"><Icon size={14} /> {item.place}</p>
          <p className="timeline-detail">{item.detail}</p>
        </div>
      </article>
    ))}
  </div>;
}

function About() {
  return (
    <section className="about-section topo-section" id="about">
      <div className="section-wrap">
        <SectionLabel index="01">ABOUT ME</SectionLabel>
        <div className="about-intro">
          <div className="about-heading">
            <p className="eyebrow blue-eyebrow">A LITTLE INTRODUCTION</p>
            <h2>Learning today.<br /><span>Creating tomorrow.</span></h2>
          </div>
          <ProfilePhoto />
          <div className="about-bio">
            <span className="mono small-kicker">WHO I AM — 2026</span>
            <p>{profile.bio}</p>
            <p className="bio-en">{profile.bioEn}</p>
            <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="about-meta">
          <div><span className="mono">BASED IN</span><strong>{profile.location}</strong></div>
          <div><span className="mono">CURRENT ROLE</span><strong>{profile.role}</strong></div>
          <div><span className="mono">FOCUS</span><strong>Technology / Web</strong></div>
        </div>
        <div className="timeline-grid">
          <div>
            <div className="timeline-heading"><GraduationCap size={19} /><h3>Education</h3></div>
            <Timeline items={education} icon={GraduationCap} />
          </div>
          <div>
            <div className="timeline-heading"><Code2 size={19} /><h3>Experience & Activities</h3></div>
            <Timeline items={experience} icon={Code2} />
          </div>
        </div>
        <div className="skills-row">
          <span className="mono skills-title">TOOLS & INTERESTS</span>
          <div className="skill-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [tab, setTab] = useState("Projects");
  const tabs = [
    { label: "Projects", icon: <FolderKanban size={16} /> },
    { label: "Certificates", icon: <Award size={16} /> },
    { label: "Awards", icon: <Award size={16} /> },
  ];
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="section-wrap">
        <SectionLabel index="02">SELECTED WORK</SectionLabel>
        <div className="portfolio-head">
          <div><p className="eyebrow blue-eyebrow">A COLLECTION OF MY WORK</p><h2>Things I've<br /><em>worked on.</em></h2></div>
          <p className="portfolio-description">Ruang untuk mendokumentasikan proses, eksperimen, dan hal-hal yang telah saya pelajari.</p>
        </div>
        <div className="portfolio-tabs" role="tablist" aria-label="Portfolio categories">
          {tabs.map(t => <button key={t.label} role="tab" aria-selected={tab === t.label}
            className={tab === t.label ? "selected" : ""} onClick={() => setTab(t.label)}>
            {t.icon}{t.label}
          </button>)}
        </div>
        {tab === "Projects" && <div className="project-grid">
          {projects.map((project) => <article className="project-card" key={project.number}>
            <div className={`project-art ${project.tone}`}>
              <span className="project-art-index">{project.number} / 03</span>
              <div className="art-symbol">{project.number === "01" ? <Code2 /> : project.number === "02" ? <FolderKanban /> : <ArrowDownRight />}</div>
              <span className="art-word">{project.category}</span>
            </div>
            <div className="project-info">
              <div><span className="mono project-year">{project.year} — {project.category}</span><h3>{project.title}</h3></div>
              <a href={project.link} aria-label={`Open ${project.title}`}><ArrowUpRight size={18} /></a>
            </div>
            <p className="project-description">{project.description}</p>
          </article>)}
        </div>}
        {tab === "Certificates" && <div className="credential-grid">
          {certificates.map((item, i) => <article className="credential-card" key={i}>
            <div className="credential-preview">
              {item.image ? <img src={item.image} alt={item.title} /> : <div className="certificate-placeholder"><Award size={28} /><span>CERTIFICATE<br />PREVIEW</span></div>}
            </div>
            <span className="mono">{item.year} / {item.issuer}</span><h3>{item.title}</h3>
          </article>)}
        </div>}
        {tab === "Awards" && <div className="awards-list">
          {awards.map((item, i) => <article className="award-row" key={i}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.issuer}</p></div><span className="mono">{item.year}</span><Award size={19} />
          </article>)}
        </div>}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <section className="contact-section topo-section" id="contact">
      <div className="section-wrap">
        <SectionLabel index="03">CONTACT</SectionLabel>
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow blue-eyebrow">HAVE A PROJECT OR AN IDEA?</p>
            <h2>Let's make<br /><em>something</em><br />meaningful.</h2>
            <p className="contact-note">Terbuka untuk bertukar ide, belajar bersama, dan kolaborasi yang positif.</p>
            <a className="email-link" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={15} /></a>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={update("name")} placeholder="Nama kamu" /></label>
            <label>Email address<input required type="email" value={form.email} onChange={update("email")} placeholder="nama@email.com" /></label>
            <label>Message<textarea required rows="4" value={form.message} onChange={update("message")} placeholder="Ceritakan ide atau pesanmu..." /></label>
            <button className="submit-button" type="submit">Send message <ArrowUpRight size={17} /></button>
            {sent && <p className="form-note">Aplikasi email akan terbuka untuk mengirim pesan.</p>}
          </form>
        </div>
        <footer className="footer">
          <a className="footer-brand" href="#home">BP.</a>
          <span className="mono">DESIGNED & BUILT WITH CURIOSITY · 2026</span>
          <div className="social-links">
            <a href={profile.github} aria-label="GitHub"><Github size={17} /></a>
            <a href={profile.instagram} aria-label="Instagram"><Instagram size={17} /></a>
            <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  return <>
    <Nav active={active} setActive={setActive} />
    <main><Hero /><About /><Portfolio /><Contact /></main>
  </>;
}