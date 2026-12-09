
"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Code2,
  Download, Github, Globe, Mail, MapPin, Menu, Moon,
  Send, Sun, X, Linkedin, Phone
} from "lucide-react";

const technologies = [
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "React Native", icon: "react" },
  { name: "Redux", icon: "redux" },
  { name: "HTML", icon: "html5" },
  { name: "CSS", icon: "css3" },
];

const projects = [
  {
    number: "01",
    title: "Dashboard Analytics",
    description: "Une interface de tableau de bord conçue pour présenter et organiser des données de manière claire.",
    tags: ["React", "TypeScript"],
    href: "/projects/dashboard",
    visual: "dashboard",
  },
  {
    number: "02",
    title: "E-Commerce",
    description: "Une expérience de boutique en ligne avec une interface moderne et une présentation claire des produits.",
    tags: ["Next.js", "React"],
    href: "/projects/ecommerce",
    visual: "shop",
  },
  {
    number: "03",
    title: "Gestionnaire de tâches",
    description: "Une interface dédiée à l'organisation des tâches et au suivi des activités quotidiennes.",
    tags: ["React", "JavaScript"],
    href: "/projects/task-manager",
    visual: "tasks",
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/tbasdev57", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tayyib-basbunar/", Icon: Linkedin },
  { label: "WhatsApp", href: "https://wa.me/33783072540", Icon: Phone },
  { label: "Email", href: "mailto:basbunartayyib@gmail.com", Icon: Mail },
];

export default function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Message depuis le portfolio",
    message: "",
    website: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("tayyib-theme");
    if (saved === "light") setTheme("light");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("tayyib-theme", theme);
  }, [theme]);

  const navItems = [
    ["Accueil", "#home"],
    ["À propos", "#about"],
    ["Compétences", "#skills"],
    ["Projets", "#projects"],
    ["Expériences", "#experience"],
    ["Contact", "#contact"],
  ];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }

      setFeedback("Votre message a bien été envoyé. Merci !");
      setForm({
        name: "",
        email: "",
        subject: "Message depuis le portfolio",
        message: "",
        website: "",
      });
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer le message. Veuillez réessayer."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Accueil Tayyib BASBUNAR">
          <span className="brand-mark">TB</span>
          <span className="brand-name">Tayyib <b>BASBUNAR</b></span>
        </a>

        <nav className={`desktop-nav ${menuOpen ? "nav-open" : ""}`}>
          {navItems.map(([label, href], index) => (
            <a
              key={href}
              href={href}
              className={index === 0 ? "nav-link active" : "nav-link"}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Changer de thème"
            title={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
          >
            <Sun size={17} />
            <span className="theme-switch">
              {theme === "dark" ? <Moon size={13} /> : <Sun size={13} />}
            </span>
            <Moon size={17} />
          </button>

          <a className="cv-button" href="/Tayyib-Basbunar-CV.pdf" download>
            Télécharger mon CV <Download size={14} />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <div className="page-shell">
        <section className="hero section-anchor" id="home">
          <div className="hero-copy">
            <div className="hello-pill"><span>✦</span> Bonjour, je suis 👋</div>
            <p className="eyebrow">PORTFOLIO PERSONNEL</p>
            <h1>Tayyib <span>BASBUNAR</span></h1>
            <h2><i /> Développeur Front-End Junior</h2>
            <p className="hero-description">
              Passionné par le développement web et mobile, je crée des
              applications modernes, performantes et centrées sur l’utilisateur.
            </p>

            <div className="hero-buttons">
              <a className="button-primary" href="#projects">
                <Send size={16} /> Découvrir mon travail <ArrowRight size={17} />
              </a>
              <a className="button-outline" href="#contact">
                <Mail size={17} /> Me contacter
              </a>
            </div>

            <div className="social-row">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration de développement informatique">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <span className="floating-tech tech-react">⚛</span>
            <span className="floating-tech tech-ts">TS</span>
            <span className="floating-tech tech-js">JS</span>
            <span className="floating-tech tech-next">N</span>
            <span className="floating-tech tech-code"><Code2 size={42} /></span>
            <div className="laptop">
              <div className="laptop-screen">
                <div className="screen-top"><i /><i /><i /></div>
                <Code2 size={78} strokeWidth={1.6} />
                <span>BUILD · CREATE · INNOVATE</span>
              </div>
              <div className="laptop-base" />
            </div>
            <div className="hero-slogan">Coder.<br />Créer.<br /><b>Innover.</b></div>
          </div>
        </section>

        <section className="skills-panel section-anchor" id="skills">
          <div className="skills-intro">
            <span className="section-bar" />
            <div>
              <h3>Mes<br />Compétences</h3>
              <p>Des technologies modernes<br />pour donner vie à vos idées.</p>
              <a href="#projects" className="small-outline">Voir mes projets <ArrowRight size={13} /></a>
            </div>
          </div>
          <div className="skills-list">
            {technologies.map((tech) => (
              <div className="skill-item" key={tech.name}>
                <div className="skill-icon">
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`}
                    alt=""
                    loading="lazy"
                  />
                </div>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="projects-section section-anchor" id="projects">
          <div className="section-heading">
            <div className="section-heading-copy">
              <span className="section-bar" />
              <div>
                <h2>Mes Projets</h2>
                <p>Découvrez quelques-uns<br />de mes projets réalisés.</p>
                <a href="https://github.com/tbasdev57" target="_blank" rel="noreferrer" className="small-outline">
                  Voir GitHub <ArrowRight size={13} />
                </a>
              </div>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <a href={project.href} className={`project-preview ${project.visual}`}>
                    <div className="mock-window">
                      <div className="mock-sidebar"><span /><span /><span /><span /></div>
                      <div className="mock-content">
                        <div className="mock-toolbar" />
                        <div className="mock-stats"><i /><i /><i /></div>
                        <div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div>
                        <div className="mock-bottom"><i /><i /></div>
                      </div>
                    </div>
                    <span className="preview-number">{project.number}</span>
                  </a>
                  <div className="project-info">
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <a href={project.href} aria-label={`Voir ${project.title}`}><ArrowUpRight size={17} /></a>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      <a href="https://github.com/tbasdev57" target="_blank" rel="noreferrer">
                        <Github size={13} /> GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-experience">
          <article className="content-panel about-panel section-anchor" id="about">
            <div className="panel-heading"><span className="section-bar" /><h2>À propos de moi</h2></div>
            <p>
              Je suis un développeur Front-End Junior passionné par les
              technologies web. J’aime apprendre, créer et relever de nouveaux
              défis. Mon objectif est de continuer à évoluer dans le développement
              et de contribuer à des projets innovants.
            </p>
            <a href="#contact" className="button-primary compact">En savoir plus <ArrowRight size={15} /></a>
            <div className="about-decoration"><Code2 size={82} /></div>
          </article>

          <article className="content-panel journey-panel section-anchor" id="experience">
            <div className="panel-heading"><span className="section-bar" /><h2>Mon Parcours</h2></div>
            <div className="timeline">
              <div className="timeline-item">
                <span />
                <div><b>Développeur Front-End Junior</b><p>Passionné par le développement web et mobile.</p></div>
              </div>
              <div className="timeline-item">
                <span />
                <div><b>Projets personnels</b><p>Création d’applications web et mobiles.</p></div>
              </div>
              <div className="timeline-item">
                <span />
                <div><b>Formation & auto-formation</b><p>Montée en compétences sur les technologies modernes.</p></div>
              </div>
            </div>
            <div className="stack-decoration"><span /><span /><span /></div>
          </article>
        </section>

        <section className="contact-panel section-anchor" id="contact">
          <div className="contact-details">
            <div className="panel-heading"><span className="section-bar" /><h2>Me Contacter</h2></div>
            <p>Une question, une opportunité ou un projet ? N’hésitez pas à me contacter, je vous répondrai avec plaisir.</p>
            <a href="mailto:basbunartayyib@gmail.com"><Mail size={16} /> basbunartayyib@gmail.com</a>
            <span><MapPin size={16} /> Paris, France</span>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                required
                aria-label="Nom complet"
                placeholder="Nom complet *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                required
                type="email"
                aria-label="E-mail"
                placeholder="E-mail *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <input
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <textarea
              required
              aria-label="Votre message"
              placeholder="Votre message *"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button className="button-primary send-button" type="submit" disabled={sending}>
              <Send size={16} /> {sending ? "Envoi en cours..." : "Envoyer le message"}
            </button>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>

          <div className="contact-socials">
            <h3>Suivez-moi</h3>
            <p>Retrouvez-moi sur mes réseaux :</p>
            <div className="social-row">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <div className="availability"><CheckCircle2 size={14} /> Disponible pour de nouvelles opportunités</div>
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-mark">TB</span>
          <span className="brand-name">Tayyib <b>BASBUNAR</b></span>
        </a>
        <p>Merci de visiter mon portfolio ! <span>✦</span></p>
        <div className="footer-links">
          <a href="#contact">Contact</a>
          <a href="https://github.com/tbasdev57" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/tayyib-basbunar/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://wa.me/33783072540" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <a href="#home" className="back-top" aria-label="Retour en haut"><ArrowDown size={18} /></a>
      </footer>
    </main>
  );
}