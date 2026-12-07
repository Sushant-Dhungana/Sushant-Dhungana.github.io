import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiAward } from "react-icons/fi";
import "./App.css";
import photo from "./profile.jpg";
import { profile, stats, skills, experience, projects, education, award } from "./data";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI(i + 1);
      return;
    }
    const t = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);
  return text;
}

const sections = ["about", "skills", "experience", "projects", "contact"];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <a href="#top" className="logo">
        <span className="accent">&lt;</span>SD<span className="accent">/&gt;</span>
      </a>
      <nav>
        {sections.map((s, i) => (
          <a key={s} href={`#${s}`}>
            <span className="accent mono">0{i + 1}.</span> {s}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Terminal() {
  const lines = [
    ["$", "deploy --env prod swasthya-ai"],
    [">", "s3 upload → textract ocr ✓"],
    [">", "sqs → python worker ✓"],
    [">", "medgemma (quantized) inference ✓"],
    [">", "opensearch rag retrieval ✓"],
    ["✔", "pipeline healthy · 0 failed jobs"],
  ];
  return (
    <motion.div
      className="terminal"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="terminal__bar">
        <span /> <span /> <span />
        <em>~/himal-ai-labs</em>
      </div>
      <div className="terminal__body mono">
        {lines.map(([p, l], idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + idx * 0.45 }}
          >
            <span className={p === "✔" ? "ok" : "accent"}>{p}</span> {l}
          </motion.div>
        ))}
        <span className="caret">▋</span>
      </div>
    </motion.div>
  );
}

function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <motion.p className="mono accent" {...reveal}>Hi, my name is</motion.p>
        <motion.h1 {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
          {profile.name}.
        </motion.h1>
        <motion.h2 {...reveal} transition={{ ...reveal.transition, delay: 0.2 }}>
          I'm a <span className="gradient">{typed}</span>
          <span className="cursor">|</span>
        </motion.h2>
        <motion.p className="lead" {...reveal} transition={{ ...reveal.transition, delay: 0.3 }}>
          {profile.summary}
        </motion.p>
        <motion.div className="hero__cta" {...reveal} transition={{ ...reveal.transition, delay: 0.4 }}>
          <a className="btn btn--primary" href="#projects">View my work</a>
          <a className="btn" href="#contact">Get in touch</a>
        </motion.div>
        <motion.div className="socials" {...reveal} transition={{ ...reveal.transition, delay: 0.5 }}>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
          <span className="loc"><FiMapPin /> {profile.location}</span>
        </motion.div>
      </div>
      <Terminal />
    </section>
  );
}

function Title({ n, children }) {
  return (
    <motion.h3 className="title" {...reveal}>
      <span className="mono accent">0{n}.</span> {children}
    </motion.h3>
  );
}

function About() {
  return (
    <section id="about">
      <Title n={1}>About me</Title>
      <div className="about">
      <motion.div className="photo" {...reveal}>
        <img src={photo} alt={profile.name} />
      </motion.div>
      <div className="stats">
        {stats.map((s, i) => (
          <motion.div className="card stat" key={s.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
            <strong className="gradient">{s.value}</strong>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <Title n={2}>Tech stack</Title>
      <div className="grid">
        {skills.map((g, i) => (
          <motion.div className="card" key={g.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
            <h4>{g.title}</h4>
            <div className="chips">
              {g.items.map((s) => <span className="chip" key={s}>{s}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [active, setActive] = useState(0);
  const job = experience[active];
  return (
    <section id="experience">
      <Title n={3}>Where I've worked</Title>
      <motion.div className="tabs" {...reveal}>
        <div className="tabs__list" role="tablist">
          {experience.map((e, i) => (
            <button
              key={e.company}
              role="tab"
              aria-selected={i === active}
              className={i === active ? "active" : ""}
              onClick={() => setActive(i)}
            >
              {e.company}
            </button>
          ))}
        </div>
        <motion.div className="tabs__panel" key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h4>
            {job.role} <span className="accent">@ {job.company}</span>
          </h4>
          <p className="mono muted">{job.period} · {job.place}</p>
          <ul>
            {job.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Projects() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <section id="projects">
      <Title n={4}>Things I've built</Title>
      <div className="grid">
        {projects.map((p, i) => (
          <motion.article
            className="card project"
            key={p.name}
            onMouseMove={onMove}
            whileHover={{ y: -8 }}
            {...reveal}
            transition={{ ...reveal.transition, delay: (i % 3) * 0.1 }}
          >
            <p className="mono accent small">{p.tag}</p>
            <h4>{p.name}</h4>
            <p className="muted">{p.desc}</p>
            <div className="chips">
              {p.stack.map((s) => <span className="chip chip--ghost" key={s}>{s}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
      <motion.div className="edu" {...reveal}>
        {education.map((e) => (
          <div className="card" key={e.degree}>
            <h4>{e.degree}</h4>
            <p className="muted">{e.school}</p>
            <p className="mono small accent">{e.period}</p>
          </div>
        ))}
        <div className="card award">
          <FiAward className="accent" size={28} />
          <p>{award}</p>
        </div>
      </motion.div>
    </section>
  );
}

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");
  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending…");
    emailjs.sendForm("service_xhnqr2w", "template_1rx274q", form.current, "ruxkwPmCSCd0vfHQy").then(
      () => {
        setStatus("Thanks! I'll get back to you soon.");
        form.current.reset();
      },
      () => setStatus(`Something went wrong. Please email me at ${profile.email}.`)
    );
  };
  return (
    <section id="contact" className="contact">
      <Title n={5}>Get in touch</Title>
      <motion.p className="lead center" {...reveal}>
        Open to engineering roles, AI collaborations and interesting problems. My inbox is always open.
      </motion.p>
      <motion.form ref={form} onSubmit={sendEmail} className="card form" {...reveal}>
        <input name="user_name" placeholder="Name" aria-label="Name" required />
        <input name="user_email" type="email" placeholder="Email" aria-label="Email" required />
        <textarea name="message" rows={5} placeholder="Message" aria-label="Message" required />
        <button className="btn btn--primary" type="submit">Send message</button>
        {status && <p className="muted" role="status">{status}</p>}
      </motion.form>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="blob blob--1" />
        <div className="blob blob--2" />
        <div className="spotlight" />
      </div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="mono muted small">
        Designed & built by {profile.name} · {new Date().getFullYear()}
      </footer>
    </>
  );
}
