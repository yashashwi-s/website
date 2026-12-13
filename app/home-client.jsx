"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Menu, Pause, Play, Plus, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import ArrasFilm from "@/components/portfolio/arras-film";
import Arena from "@/components/portfolio/arena";
import { Riverfront, SoundSwitch } from "@/components/portfolio/riverfront";
import { arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer } from "@/lib/arras-installation.mjs";
import "./portfolio.css";

const store = getArrasAppStoreOffer(arrasProduct);
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

function VaranasiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="ys-time">
      <svg width="14" height="18" viewBox="0 0 11 14" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M3 0h5v1h2v2h1v5h-1v1H9v1H8v1H7v1H6v2H5v-2H4v-1H3v-1H2V9H1V8H0V3h1V1h2ZM4 3v1H3v3h1v1h3V7h1V4H7V3Z" />
      </svg>
      Varanasi, IN <span>/</span> {time || "--:--"} IST
    </span>
  );
}

function Wordmark() {
  return (
    <a className="ys-mark" href="#top" aria-label="Yashashwi Singhania, home">
      <svg width="64" height="32" viewBox="0 0 23 11" aria-hidden="true" fill="currentColor">
        <path d="M0 0h3v3h1v1h1V3h1V0h3v4H8v1H7v1H6v5H3V6H2V5H1V4H0ZM11 0h8v2h-6v2h5v1h1v5h-1v1h-8V9h6V7h-5V6h-1V1h1Z" />
        <path d="M20 8h3v3h-3Z" fill="var(--sunset)" />
      </svg>
    </a>
  );
}

function Navigation({ resume, night, setNight }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="ys-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector(".ys-menu").focus();
      }
    }}>
      <Wordmark />
      <button className="ys-menu" type="button" aria-expanded={open} aria-controls="navigation"
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" aria-label="Main navigation" data-open={open} onClick={() => setOpen(false)}>
        <a href="#work">Work</a>
        <a href={arrasProduct.canonicalUrl}>Arras</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a className="ys-resume" href={resume} target="_blank" rel="noreferrer">
          Résumé <ArrowUpRight size={17} />
        </a>
      </nav>
      <button
        type="button"
        className="ys-theme"
        aria-label={night ? "Switch to sunset" : "Switch to night"}
        onClick={() => setNight(!night)}
      >
        <svg width="24" height="24" viewBox="0 0 17 17" fill="currentColor" aria-hidden="true">
          {night ? (
            <path d="M8 0h1v3H8zM8 14h1v3H8zM0 8h3v1H0zM14 8h3v1h-3zM6 4h5v1h1v1h1v5h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1zM2 2h2v2H2zM13 2h2v2h-2zM2 13h2v2H2zM13 13h2v2h-2z" />
          ) : (
            <path d="M6 1h3v1H7v2H6v4h1v2h2v1h5v-1h2v2h-1v1h-1v1h-2v1h-2v1H6v-1H4v-1H3v-1H2v-2H1V6h1V4h1V3h1V2h2Zm7 0h1v2h2v1h-2v2h-1V4h-2V3h2Z" />
          )}
        </svg>
      </button>
    </header>
  );
}

function Hero({ personal, paused, setPaused, night, setNight }) {
  return (
    <section className="ys-hero" aria-label="Introduction">
      <Navigation resume={personal.resume} night={night} setNight={setNight} />
      <div className="ys-intro" id="main-content">
        <h1>Yashashwi<br />Singhania<span>.</span></h1>
        <p>I build Mac apps and teach machines to play.<br />I’m a student at IIT (BHU), Varanasi.</p>
        <div className="ys-actions">
          <a className="ys-primary" href="#work">View work <ArrowDown size={19} /></a>
          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon size={24} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={22} />
          </a>
        </div>
      </div>
      <Riverfront night={night} paused={paused} />
      <div className="ys-controls">
        <SoundSwitch />
        <button type="button" className="ys-pause" aria-label={paused ? "Play scene" : "Pause scene"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
        <VaranasiTime />
      </div>
    </section>
  );
}

function ProjectLinks({ project, children }) {
  return (
    <div className="ys-links">
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Visit {project.title} <ArrowUpRight /></a>}
      <a href={project.github} target="_blank" rel="noreferrer">{project.title === arrasProduct.name ? "Star Arras on GitHub" : "GitHub"} <ArrowUpRight /></a>
      {children}
    </div>
  );
}

function Archive({ projects }) {
  const [all, setAll] = useState(false);
  return (
    <div className="ys-archive" id="ys-project-archive">
      <h3>More projects</h3>
      <div id="project-list">
        {projects.slice(0, all ? projects.length : 3).map((project) => (
          <details key={project.title}>
            <summary>
              <span>{project.title}{project.archived && <small className="ys-label">Archived</small>}</span>
              <span className="ys-tags">{project.tags.slice(0, 2).join(" / ")}</span>
              <Plus strokeWidth={1.5} />
            </summary>
            <p>{project.description}</p>
            <ProjectLinks project={project} />
          </details>
        ))}
      </div>
      <button type="button" className="ys-more" aria-controls="project-list" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? "Show fewer" : `Show all ${projects.length} projects`} {all ? <ArrowUp /> : <ArrowDown />}
      </button>
    </div>
  );
}

function Work({ projects, night }) {
  const arras = projects.find((project) => project.title === arrasProduct.name);
  const sonokeep = projects.find((project) => project.title === "SonoKeep");
  const arena = projects.find((project) => project.title === "FFA-Pacman");
  const rest = projects.filter((project) => ![arras, sonokeep, arena].includes(project));
  return (
    <section className="ys-section" id="work">
      <h2>Selected work<span>.</span></h2>
      <article className="ys-feature">
        <ArrasFilm paused={false} />
        <div className="ys-story">
          <p className="ys-label">01 / macOS · SwiftUI</p>
          <h3><a href={arras.live} aria-label="Arras desktop photo widgets">{arras.title}</a></h3>
          <p>I wanted photos on my desktop without cropping them to fit a widget. Arras keeps each photo’s proportions, even in a collage or a slideshow.</p>
          <p>3,000+ downloads, 500+ users and 30+ early supporters. Open source{store?.free && <>, <a href={store.url}>free on the Mac App Store</a> with optional Arras Pro</>}.</p>
          {store?.pro && <p className="ys-note">Paid for Arras before it became free? You get Pro with Reference for life, including iPhone and iPad.</p>}
          <ProjectLinks project={arras}>
            {store && <a href={store.url} target="_blank" rel="noreferrer">App Store <ArrowUpRight /></a>}
          </ProjectLinks>
        </div>
      </article>
      <article className="ys-feature">
        <a className="ys-sonokeep" href={sonokeep.live} target="_blank" rel="noreferrer">
          <Image
            src={night ? "/portfolio/sonokeep-dark.webp" : "/portfolio/sonokeep-light.webp"}
            alt="SonoKeep’s album library and playback queue on macOS"
            width={2000}
            height={1248}
            unoptimized
          />
        </a>
        <div className="ys-story">
          <p className="ys-label">02 / macOS · Core Audio</p>
          <h3>{sonokeep.title}</h3>
          <p>{sonokeep.description}</p>
          <p>Bring over playlists, ratings and play counts from Apple Music or MusicBee. Browse by cover art or switch to a song list and filter by genre, artist and album.</p>
          <ProjectLinks project={sonokeep}>
            <a href={`${sonokeep.live}changelog`} target="_blank" rel="noreferrer">Changelog <ArrowUpRight /></a>
          </ProjectLinks>
        </div>
      </article>
      <article className="ys-feature">
        <Arena />
        <div className="ys-story">
          <p className="ys-label">03 / Python · Reinforcement learning</p>
          <h3>{arena.title}</h3>
          <p>I built a multiplayer environment in PettingZoo and trained agents with deep Q-learning. They have to decide when to collect energy and when to get away from a rival.</p>
          <p>Pick a star to see who can reach it first. This little demo uses shortest paths, not the trained agents.</p>
          <ProjectLinks project={arena} />
        </div>
      </article>
      <Archive projects={rest} />
    </section>
  );
}

function About({ personal, skills, experience, achievements }) {
  return (
    <section className="ys-section ys-about" id="about">
      <h2>About me<span>.</span></h2>
      <div className="ys-profile">
        <div>
          <p>I’m Yashashwi, a dual-degree student in biochemical engineering at IIT (BHU) in Varanasi.</p>
          <p>My coursework has me modelling bioprocesses. Outside class, I’ve built a multi-agent game environment, worked on a chess engine, and spent a lot of time getting little details right in my Mac apps.</p>
          <p>I also compete on Codeforces as <a href={personal.codeforces} target="_blank" rel="noreferrer">{personal.codeforcesHandle} ↗</a>.</p>
          <a className="ys-more" href={personal.resume} target="_blank" rel="noreferrer">Full résumé <ArrowUpRight /></a>
        </div>
        <div>
          {experience.map((job) => (
            <details key={job.company}>
              <summary>
                <span><small>{job.period}</small>{job.role} · {job.company}</span>
                <Plus />
              </summary>
              {job.bullets.map((bullet) => <p key={bullet}>{bullet}</p>)}
            </details>
          ))}
          <details id="proof">
            <summary>Competitions &amp; awards <Plus /></summary>
            {achievements.flatMap(({ items }) => items).map((item) => (
              <p key={item.label}><strong>{item.stat}</strong> · {item.label}</p>
            ))}
          </details>
          <details>
            <summary>Languages &amp; tools <Plus /></summary>
            {skills.map(({ category, items }) => (
              <p key={category}><strong>{category}</strong><br />{items.join(", ")}</p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}

function Contact({ personal }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually");
    }
  }

  return (
    <footer className="ys-section ys-contact" id="contact">
      <h2>Say hello<span>.</span></h2>
      <div className="ys-email">
        <a href={`mailto:${personal.email}`}>{personal.email}</a>
        <button type="button" aria-label="Copy email address" onClick={copy}>
          {status === "Copied" ? <Check /> : <Copy />}
        </button>
        <span role="status">{status}</span>
      </div>
      <div className="ys-links">
        <a href={personal.github}>GitHub <ArrowUpRight /></a>
        <a href={personal.linkedin}>LinkedIn <ArrowUpRight /></a>
        <a href={personal.codeforces}>Codeforces <ArrowUpRight /></a>
        <a href={arrasProduct.canonicalUrl}>Arras</a>
        <a href="#top">Back to top <ArrowUp /></a>
      </div>
    </footer>
  );
}

export default function HomeClient({ personal, projects, experience, achievements, skills, fontClass }) {
  const [night, setNight] = useState(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <div className={`ys-site ${fontClass}`} id="top" data-night={night} data-paused={paused}>
      <a className="ys-skip" href="#main-content">Skip to content</a>
      <main>
        <Hero personal={personal} night={night} setNight={setNight} paused={paused} setPaused={setPaused} />
        <Work projects={projects} night={night} />
        <About personal={personal} experience={experience} achievements={achievements} skills={skills} />
      </main>
      <Contact personal={personal} />
    </div>
  );
}
