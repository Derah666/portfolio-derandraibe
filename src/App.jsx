import { useEffect, useMemo, useState } from "react";
import { personalInfo, services, skills, projects, phases, process, experiences, education, learning, projectFilters } from "./data";
import "./App.css";

const navItems = [
  ["about", "À propos"], ["services", "Services"], ["skills", "Compétences"],
  ["projects", "Projets"], ["experience", "Expériences"], ["education", "Formation"], ["contact", "Contact"]
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Stepper({ phase }) {
  if (!phase) return <div className="stepper stepper-soon"><span className="stepper-label">À venir</span></div>;
  return (
    <div className="stepper" aria-label={`Avancement : ${phases[phase - 1]}`}>
      <div className="stepper-bars">{phases.map((p, i) => <i key={p} className={i < phase ? "on" : ""} />)}</div>
      <span className="stepper-label">{phase === 4 ? "Livré" : `Phase : ${phases[phase - 1]}`}</span>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        {project.image && <img src={project.image} alt={`Capture du projet ${project.name}`} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
        <span className="project-symbol">{project.name.slice(0, 2).toUpperCase()}</span>
        <span className={`status status-${project.group}`}>{project.status}</span>
      </div>
      <div className="project-content">
        <div className="project-meta"><span>{project.type}</span><span>{project.category}</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
        <Stepper phase={project.phase} />
        <button className="text-button" onClick={() => onOpen(project)}>Voir l'étude de cas <span>↗</span></button>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [project, onClose]);
  if (!project) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Fermer">×</button>
        <span className="eyebrow">Étude de cas · {project.status}</span>
        <h2 id="modal-title">{project.name}</h2>
        <p className="modal-lead">{project.description}</p>
        <div className="case-grid">
          <div><h3>Problème</h3><p>{project.problem}</p></div>
          <div><h3>Solution</h3><p>{project.solution}</p></div>
          {project.features?.length > 0 && <div className="case-wide"><h3>Fonctionnalités</h3><ul className="feature-list">{project.features.map(f => <li key={f}>{f}</li>)}</ul></div>}
          <div><h3>Mon rôle</h3><p>{project.role}</p></div>
          <div><h3>Avancement</h3><Stepper phase={project.phase} /></div>
          <div><h3>Technologies</h3><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div></div>
        </div>
        <div className="modal-links">
          {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Voir la démo ↗</a>}
          {project.code && <a className="button button-secondary" href={project.code} target="_blank" rel="noreferrer">Code source ↗</a>}
          {!project.demo && !project.code && <span className="muted small">Démo et dépôt bientôt disponibles.</span>}
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [filter, setFilter] = useState("tous");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeRole, setActiveRole] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const roles = ["Développeur Full Stack", "Développeur web", "Spécialiste e-commerce"];
    const timer = setInterval(() => setActiveRole(v => (v + 1) % roles.length), 2600);
    return () => clearInterval(timer);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === "tous") return projects;
    return projects.filter(p => p.group === filter);
  }, [filter]);

  const handleContact = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setFormError("Vérifiez votre nom, votre adresse e-mail et rédigez un message d'au moins 10 caractères.");
      return;
    }
    setFormError("");
    const subject = encodeURIComponent(form.subject || `Contact portfolio — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nNom : ${form.name}\nE-mail : ${form.email}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav container" aria-label="Navigation principale">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}><span className="brand-mark">D</span><span>DERANDRAIBE<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" aria-label="Ouvrir le menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✕" : "☰"}</button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Me contacter <span>↗</span></a>
          </div>
          <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Changer le thème">{theme === "dark" ? "☀" : "☾"}</button>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> {personalInfo.availability}</div>
            <p className="hero-kicker">BONJOUR, JE SUIS</p>
            <h1>{personalInfo.name.split(" ")[0]}<br /><span>{personalInfo.name.split(" ").slice(1).join(" ")}</span></h1>
            <div className="role-line"><span className="role-prefix">Je suis</span><strong key={activeRole}>{["Développeur Full Stack", "Développeur web", "Spécialiste e-commerce"][activeRole]}</strong></div>
            <p className="hero-description">{personalInfo.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Voir mes réalisations <span>↘</span></a>
              <a className="button button-secondary" href={personalInfo.cv}>Télécharger mon CV <span>↓</span></a>
            </div>
            <div className="hero-stats">
              <div><strong>{projects.filter(p => p.group === "realise").length}</strong><span>projets réalisés</span></div>
              <div><strong>{projects.filter(p => p.group === "encours").length}</strong><span>en développement</span></div>
              <div><strong>{projects.filter(p => p.group === "planifie").length}</strong><span>planifiés</span></div>
            </div>
            <div className="social-row">
              <a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={`mailto:${personalInfo.email}`}>E-mail ↗</a>
              <span>{personalInfo.location}</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-top"><span /><span /><span /><small>developer.profile</small></div>
              <img className="avatar" src="/profil.jpg" alt="Portrait de Derandraibe" />
              <div className="code-lines">
                <p><i>01</i><span className="code-purple">const</span> developer = {"{"}</p>
                <p><i>02</i>&nbsp; name: <b>'Derandraibe'</b>,</p>
                <p><i>03</i>&nbsp; role: <b>'Software Engineer'</b>,</p>
                <p><i>04</i>&nbsp; focus: [</p>
                <p><i>05</i>&nbsp;&nbsp; <b>'Web applications'</b>,</p>
                <p><i>06</i>&nbsp;&nbsp; <b>'Data solutions'</b></p>
                <p><i>07</i>&nbsp; ]</p>
                <p><i>08</i>{"}"}</p>
                <p className="code-comment"><i>09</i>// Building useful digital products.</p>
              </div>
              <div className="profile-bottom"><span className="pulse-dot" /> Available for meaningful projects</div>
            </div>
            <div className="floating-chip chip-top">{"</>"} React · PHP</div>
            <div className="floating-chip chip-bottom">▦ Data & BI</div>
          </div>
          <a className="scroll-hint" href="#about">DÉFILER <span>↓</span></a>
        </section>

        <section className="section about-section" id="about"><div className="container">
          <SectionHeading eyebrow="01 / À PROPOS" title="Un profil à la croisée du logiciel et de la donnée." text="Comprendre les besoins, concevoir des outils utiles et transformer les données en informations exploitables." />
          <div className="about-layout">
            <div className="about-copy">{personalInfo.about.map((p, i) => <p key={i}>{p}</p>)}
              <a className="inline-link" href="#contact">Discutons de votre projet <span>↗</span></a>
            </div>
            <div className="about-highlight"><span className="highlight-icon">✳</span><h3>Une approche orientée solution</h3><p>Relier les besoins métiers, la logique informatique et l'analyse pour construire des solutions claires, pratiques et évolutives.</p><div className="highlight-line"><span>Logiciel</span><span>Données</span><span>Impact</span></div></div>
          </div>
        </div></section>

        <section className="section" id="services"><div className="container">
          <SectionHeading eyebrow="02 / SERVICES" title="Ce que je peux construire." text="Des compétences complémentaires pour accompagner la digitalisation et la prise de décision." />
          <div className="services-grid">{services.map((s, i) => <article className="service-card" key={s.title}><span className="service-icon">{s.icon}</span><span className="service-index">0{i + 1}</span><h3>{s.title}</h3><p>{s.description}</p></article>)}</div>
        </div></section>

        <section className="section skills-section" id="skills"><div className="container">
          <SectionHeading eyebrow="03 / COMPÉTENCES" title="Technologies & outils." text="Les technologies et outils que j'utilise ou que j'approfondis dans mes projets." />
          <div className="skills-grid">{skills.map((s, i) => <article className="skill-card" key={s.group}><div className="skill-card-head"><span>0{i + 1}</span><h3>{s.group}</h3></div><div className="skill-tags">{s.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
          <div className="process"><h3>Ma démarche de génie logiciel</h3><ol>{process.map((x, i) => <li key={x.title}><span>0{i + 1}</span><strong>{x.title}</strong><p>{x.text}</p></li>)}</ol></div>
          <p className="skills-note">Les technologies indiquées reflètent mon parcours et mes pratiques actuelles. Le niveau de maîtrise varie selon l'outil et le contexte du projet.</p>
        </div></section>

        <section className="section projects-section" id="projects"><div className="container">
          <SectionHeading eyebrow="04 / PROJETS" title="Des idées transformées en solutions." text="Projets réalisés, projets en cours de développement et idées planifiées. Chaque carte indique clairement son niveau d'avancement." />
          <div className="project-filters" role="group" aria-label="Filtrer les projets">{projectFilters.map(f => <button key={f.id} className={filter === f.id ? "active" : ""} onClick={() => setFilter(f.id)}>{f.label} <small>{f.id === "tous" ? projects.length : projects.filter(p => p.group === f.id).length}</small></button>)}</div>
          <div className="projects-grid">{filteredProjects.map(p => <ProjectCard key={p.id} project={p} onOpen={setSelectedProject} />)}</div>
        </div></section>

        <section className="section" id="experience"><div className="container">
          <SectionHeading eyebrow="05 / EXPÉRIENCES" title="Expériences & pratique." text="Stage et missions de terrain en collecte et traitement de données, qui nourrissent mes projets de systèmes d'information." />
          <div className="timeline">{experiences.map((x, i) => <article className="timeline-item" key={`${x.title}-${i}`}><div className="timeline-marker" /><div className="timeline-card"><div className="timeline-meta"><span>{x.period}</span><span>{x.kind}</span></div><h3>{x.title}</h3><h4>{x.organization} · {x.location}</h4><p>{x.description}</p></div></article>)}</div>
          <div className="other-experience"><div><span className="eyebrow">DISPONIBILITÉ</span><h3>Un projet web à réaliser ?</h3><p>Je peux étudier vos besoins en création de site web, boutique e-commerce ou application de gestion.</p></div><a className="inline-link" href="#contact">Proposer une collaboration ↗</a></div>
        </div></section>

        <section className="section education-section" id="education"><div className="container">
          <SectionHeading eyebrow="06 / FORMATION" title="Parcours académique & apprentissage." text="Formation universitaire et apprentissage continu." />
          <div className="education-grid">{education.map((e, i) => <article className="education-card" key={e.title}><span className="education-number">0{i + 1}</span><span className="eyebrow">{e.period}</span><h3>{e.title}</h3><h4>{e.organization}</h4><p>{e.description}</p></article>)}</div>
          <div className="learning-block"><h3>Formations & ateliers</h3>{learning.map(item => <div className="learning-row" key={item.title}><span className="learning-icon">✦</span><div><strong>{item.title}</strong><p>{item.organization} · {item.date}</p><small>{item.note}</small></div></div>)}
            <p className="small muted">Les certifications seront ajoutées au fur et à mesure.</p>
          </div>
        </div></section>

        <section className="section contact-section" id="contact"><div className="container">
          <SectionHeading eyebrow="07 / CONTACT" title="Parlons de votre projet." text="Vous avez besoin d’un site web, d’une boutique en ligne ou d’une application de gestion ? Parlons de votre besoin." />
          <div className="contact-layout">
            <div className="contact-panel"><span className="contact-symbol">↗</span><h3>Entrons en contact.</h3><p>Décrivez votre projet ou votre besoin. Je vous répondrai par e-mail pour discuter des prochaines étapes.</p><a href={`mailto:${personalInfo.email}`} className="contact-email">{personalInfo.email}</a><div className="contact-links"><a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>{personalInfo.phone}</a><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub ↗</a>{personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}</div></div>
            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-row"><label>Nom<input required minLength="2" value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Votre nom" /></label><label>E-mail<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="nom@exemple.com" /></label></div>
              <label>Objet<input value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} placeholder="Objet du message" /></label>
              <label>Message<textarea required minLength="10" rows="5" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Décrivez votre demande..." /></label>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <button className="button button-primary" type="submit">Envoyer une demande par e-mail <span>↗</span></button>
              <small className="muted">Le bouton ouvre votre application e-mail. Aucun message n'est stocké sur ce site.</small>
            </form>
          </div>
        </div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">D</span><span>DERANDRAIBE<span className="brand-dot">.</span></span></a><p>© {new Date().getFullYear()} RATSIRAVAINA Derandraibe. Tous droits réservés.</p><a href="#home">Retour en haut ↑</a></div></footer>
      <button className="back-top" onClick={() => window.scrollTo({top:0, behavior:"smooth"})} aria-label="Retour en haut">↑</button>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
