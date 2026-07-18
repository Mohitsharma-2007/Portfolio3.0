"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, CodeXml, Menu, X } from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShaderCanvas from "./ShaderCanvas";
import { achievements, projects, socials } from "../data/portfolio";

const asciiPortrait = String.raw`
        .........::::::----====++++****####%%%%@@
      .......:::::----====++++****####%%%%@@@@@@
    ......::::----===++++***####%%%@@@@@@%%%##**
   .....:::---===+++***###%%%@@@@@%%##**++==---:
  ....:::---==+++**##%%%@@@@%%##**++==--:::....
  ...:::--==++**##%%@@@%%##**++==--:::.....    
  ...::--==+**##%%%%%##**++==--::.....         
  ..::--=++*##%%%##**++==--::....              
  ..::--=+**####**++==--::....      [ M / S ]  
  ..::--=++*****++==--::....                    
  ...::--==++++==--:::.....                     
   ...:::-------:::......                       
    .....::::::.......                          
      ...........                               `;

function ScrambleLink({ label, href }: { label: string; href: string }) {
  const [text, setText] = useState(label);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramble = () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let iteration = 0;
    if (interval.current) clearInterval(interval.current);
    interval.current = setInterval(() => {
      setText(label.split("").map((letter, index) => {
        if (index < iteration || letter === " ") return letter;
        return characters[Math.floor(Math.random() * characters.length)];
      }).join(""));
      iteration += 0.45;
      if (iteration >= label.length) {
        if (interval.current) clearInterval(interval.current);
        setText(label);
      }
    }, 28);
  };

  useEffect(() => () => {
    if (interval.current) clearInterval(interval.current);
  }, []);

  return <a href={href} target="_blank" rel="noreferrer" onMouseEnter={scramble} onFocus={scramble}>{text}</a>;
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const heroProgress = useRef(0);
  const scrollVelocity = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: reduceMotion ? 0 : 1.05, smoothWheel: !reduceMotion });
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", (event) => {
      scrollVelocity.current = event.velocity;
      ScrollTrigger.update();
    });

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .from(".nav-shell", { y: -24, opacity: 0, duration: 0.8 })
        .from(".hero-label", { y: 22, opacity: 0, duration: 0.7 }, "-=.35")
        .from(".hero-word", { yPercent: 120, stagger: 0.08, duration: 1.1 }, "-=.45")
        .from(".hero-summary, .scroll-cue", { y: 20, opacity: 0, stagger: 0.08, duration: 0.7 }, "-=.6")
        .from(".hero-ascii", { opacity: 0, duration: 1 }, "-=.8");

      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => { heroProgress.current = self.progress; },
      });
      gsap.to(".page-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.1 },
      });
      gsap.to(".hero-content", {
        yPercent: -18,
        opacity: 0.08,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "35% top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-ascii", {
        yPercent: -30,
        xPercent: 8,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>(".reveal-line").forEach((line) => {
        gsap.from(line, {
          y: reduceMotion ? 0 : 54,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: line, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-row").forEach((row) => {
        const media = row.querySelector(".project-media");
        const image = row.querySelector(".project-image");
        gsap.from(row.querySelectorAll(".project-reveal"), {
          y: reduceMotion ? 0 : 38,
          opacity: 0,
          stagger: 0.06,
          duration: 0.8,
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
        if (media && image && !reduceMotion) {
          gsap.fromTo(media, { clipPath: "inset(0 0 100% 0)" }, {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.05,
            ease: "power4.inOut",
            scrollTrigger: { trigger: row, start: "top 76%" },
          });
          gsap.fromTo(image, { scale: 1.12, yPercent: -5 }, {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });

      gsap.from(".about-word", {
        opacity: 0.13,
        stagger: 0.025,
        scrollTrigger: { trigger: ".about-copy", start: "top 80%", end: "bottom 55%", scrub: true },
      });
    }, root);

    ScrollTrigger.refresh();
    return () => {
      context.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const about = "I build autonomous AI systems and full-stack products that turn complex workflows into practical tools. My work spans agentic orchestration, machine learning, security, financial intelligence, and product engineering.";

  return (
    <div ref={root} className="portfolio-shell">
      <div className="page-progress" aria-hidden="true" />
      <header className="nav-shell">
        <a className="wordmark" href="#top">Horrid Henry<sup>26</sup></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="resume-link" href="https://www.horridhenry.dev/resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <main>
        <section id="top" className="hero">
          <div className="hero-sticky">
            <ShaderCanvas progress={heroProgress} velocity={scrollVelocity} />
            <div className="hero-grid" aria-hidden="true" />
            <pre className="hero-ascii" aria-hidden="true">{asciiPortrait}</pre>
            <div className="hero-content">
              <div className="hero-label"><span>AI / Full-Stack Developer</span><span>ML Engineer</span></div>
              <h1 aria-label="Mohit Sharma">
                <span className="word-mask"><span className="hero-word">Mohit</span></span>
                <span className="word-mask hero-name-indent"><span className="hero-word">Sharma</span></span>
              </h1>
              <div className="hero-bottom">
                <p className="hero-summary">Architecting intelligent systems that move from experiment to real-world use.</p>
                <a className="scroll-cue" href="#work"><span>Explore work</span><ArrowDown /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section">
          <p className="section-id reveal-line">01 / Practice</p>
          <h2 className="reveal-line">Enterprise power.<br />Individual scale.</h2>
          <p className="intro-copy reveal-line">I engineer autonomous workflows, real-time intelligence, and production-grade AI ecosystems designed to work locally, securely, and without unnecessary overhead.</p>
        </section>

        <section id="work" className="work-section">
          <header className="section-header reveal-line">
            <p className="section-id">02 / Selected systems</p>
            <h2>Projects <sup>{projects.length.toString().padStart(2, "0")}</sup></h2>
          </header>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <div className="project-number project-reveal">{String(index + 1).padStart(2, "0")}</div>
                <div className="project-copy">
                  <p className="project-subtitle project-reveal">{project.subtitle}</p>
                  <h3 className="project-reveal">{project.title}</h3>
                  <p className="project-description project-reveal">{project.description}</p>
                  <ul className="project-tech project-reveal">
                    {project.tech.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="project-links project-reveal">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer"><CodeXml /> Source</a>
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit live <ArrowUpRight /></a>}
                  </div>
                </div>
                <a className="project-media" href={project.liveUrl ?? project.githubUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                  <Image className="project-image" src={project.image} alt={`${project.title} interface`} fill sizes="(max-width: 780px) 100vw, 42vw" />
                  <span className="dither-screen" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-heading">
            <p className="section-id reveal-line">03 / About</p>
            <h2 className="reveal-line">Architecting<br />intelligence.</h2>
          </div>
          <p className="about-copy" aria-label={about}>
            {about.split(" ").map((word, index) => <span className="about-word" key={`${word}-${index}`}>{word} </span>)}
          </p>
          <div className="about-details">
            <div className="role-block reveal-line">
              <p>Currently</p>
              <h3>Computer Science student at Amity University and Vice President of the Aegis Tech Club.</h3>
            </div>
            <div className="achievement-list">
              {achievements.map((achievement, index) => <div className="reveal-line" key={achievement}><span>{String(index + 1).padStart(2, "0")}</span><p>{achievement}</p></div>)}
            </div>
          </div>
          <div className="stack-line" aria-label="Core technology stack">
            <span>Python</span><span>FastAPI</span><span>LangGraph</span><span>React</span><span>Next.js</span><span>Node.js</span><span>ML</span>
          </div>
        </section>

        <section id="contact" className="contact-section" onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--pointer-x", `${(event.clientX - bounds.left) / bounds.width}`);
          event.currentTarget.style.setProperty("--pointer-y", `${(event.clientY - bounds.top) / bounds.height}`);
        }}>
          <div className="contact-noise" aria-hidden="true" />
          <div className="contact-top">
            <p className="section-id">04 / Contact</p><span>Open to meaningful collaborations</span>
          </div>
          <div className="contact-main">
            <p>Have a system worth building?</p>
            <a href="mailto:hello@mohitsharma.dev">
              <span>Let&apos;s talk</span><ArrowUpRight />
            </a>
          </div>
          <footer>
            <div className="footer-brand"><strong>Mohit Sharma</strong><span>AI / Full-Stack Developer</span></div>
            <div className="footer-socials">{socials.map(([label, href]) => <ScrambleLink label={label} href={href} key={label} />)}</div>
            <a className="back-top" href="#top">Back to top <ArrowUpRight /></a>
            <p className="copyright">Copyright 2026 / Built with intent.</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
