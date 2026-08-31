import { useEffect, useState } from "react";

const projects = [
  {
    title: "FinFlow Dashboard",
    type: "Web",
    description: "A clean analytics dashboard for tracking budgets, spending, and financial goals.",
    tags: ["React", "CSS", "Charts"],
    accent: "violet",
  },
  {
    title: "Taskly",
    type: "Web",
    description: "A focused task manager with quick actions, filters, and a distraction-free workflow.",
    tags: ["React", "Local Storage", "UI"],
    accent: "cyan",
  },
  {
    title: "Wander",
    type: "Design",
    description: "A travel discovery concept designed around destinations, itineraries, and visual storytelling.",
    tags: ["Figma", "UX", "Prototype"],
    accent: "orange",
  },
  {
    title: "Pulse",
    type: "Mobile",
    description: "A mobile-first habit experience that turns small daily actions into consistent routines.",
    tags: ["Mobile", "UX", "Prototype"],
    accent: "pink",
  },
  {
    title: "NoteSpace",
    type: "Web",
    description: "A minimal notes workspace with search, categories, and a fast editing experience.",
    tags: ["React", "JavaScript", "UX"],
    accent: "green",
  },
  {
    title: "Studio Landing",
    type: "Design",
    description: "A high-conversion landing page concept for a modern creative studio.",
    tags: ["UI", "Responsive", "Figma"],
    accent: "blue",
  },
];

const filters = ["All", "Web", "Design", "Mobile"];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
    </svg>
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.type === filter);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
            <span className="brand-mark">AM</span>
            <span>Dhruv Sapliga</span>
          </button>

          <div className="nav-links">
            <button onClick={() => scrollTo("about")}>About</button>
            <button onClick={() => scrollTo("projects")}>Projects</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
            title={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
            <h1>
              I build digital
              <span> experiences that feel simple.</span>
            </h1>
            <p className="hero-text">
              Frontend developer focused on thoughtful interfaces, responsive experiences,
              and turning ideas into products people enjoy using.
            </p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo("projects")}>
                View my work <ArrowUpRight />
              </button>
              <button className="button secondary" onClick={() => scrollTo("contact")}>
                Let&apos;s talk
              </button>
            </div>
            <div className="social-row" aria-label="Social links">
              <a href="https://github.com/TheDumbBear" target="_blank" rel="noreferrer">GitHub</a>
              <span>/</span>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
              <span>/</span>
              <a href="mailto:dhruv.sapliga@iitg.ac.in">Email</a>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative portfolio graphic">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="code-card">
              <div className="code-top"><span /><span /><span /></div>
              <div className="code-lines">
                <i className="long" /><i className="medium" /><i className="short" />
                <i className="medium" /><i className="long" /><i className="short" />
                <i className="long" /><i className="medium" />
              </div>
              <div className="floating-card">
                <span className="mini-label">CURRENT FOCUS</span>
                <strong>Design × Code</strong>
                <div className="mini-bar"><span /></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section container reveal">
          <div className="section-heading">
            <p className="eyebrow">01 / About</p>
            <h2>A developer who cares about the details.</h2>
          </div>
          <div className="about-grid">
            <p className="large-copy">
              I&apos;m Dhruv, a frontend developer who enjoys taking complex ideas and turning
              them into interfaces that are clear, fast, and enjoyable to use.
            </p>
            <div className="about-text">
              <p>
                My approach combines clean React architecture with intentional visual design.
                I care about accessibility, responsive behavior, and the small interactions
                that make a product feel polished.
              </p>
              <div className="stats">
                <div><strong>12+</strong><span>Projects built</span></div>
                <div><strong>3</strong><span>Core specialties</span></div>
                <div><strong>100%</strong><span>Curiosity</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section container reveal">
          <div className="projects-head">
            <div className="section-heading">
              <p className="eyebrow">02 / Selected work</p>
              <h2>A few things I&apos;ve made.</h2>
            </div>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  key={item}
                  className={filter === item ? "active" : ""}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.title}>
                <div className="project-visual">
                  <span className="visual-label">{project.type}</span>
                  <div className="mock-window">
                    <div className="mock-bar"><span /><span /><span /></div>
                    <div className="mock-content">
                      <div className="mock-title" />
                      <div className="mock-row"><i /><i /><i /></div>
                      <div className="mock-chart"><b /><b /><b /><b /><b /></div>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="tag-row">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section container reveal">
          <div className="contact-card">
            <p className="eyebrow">03 / Contact</p>
            <h2>Have an idea? Let&apos;s make it real.</h2>
            <p>
              I&apos;m always open to interesting projects, collaborations, and conversations
              about building for the web.
            </p>
            <a className="button primary" href="mailto:dhruv.sapliga@iitg.ac.in">
              dhruv.sapliga@iitg.ac.in <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <span>© 2026 Dhruv Sapliga</span>
        <span>Built with React + Vite</span>
      </footer>
    </div>
  );
}

export default App;