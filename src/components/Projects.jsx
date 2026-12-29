import { useMemo, useState } from 'react';
import { projects } from '../data';
import Reveal from './Reveal';
import { GithubIcon, ExternalIcon } from './Icons';

function ProjectImage({ src, alt, featured }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="project-image">
      {ok && src ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
      ) : (
        <div className="image-fallback">{alt.slice(0, 2).toUpperCase()}</div>
      )}
      {featured && <span className="badge-featured">★ VEDETTE</span>}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map(p => p.category))], []);
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <Reveal>
          <h2 className="section-title">My Projects</h2>
          <p className="section-sub">A selection of my recent work and applications.</p>
        </Reveal>
        <div className="filters">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={filter === cat ? 'active' : ''}>{cat}</button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map(p => (
            <article key={p.id} className="project-card">
              <ProjectImage src={p.image} alt={p.name} featured={p.featured} />
              <div className="project-body">
                <div className="project-header">
                  <h3>{p.name}</h3>
                  <span className="category-badge">{p.category}</span>
                </div>
                <div className="role">{p.role}</div>
                <div className="case-study">
                  <b>Problem</b><p>{p.problem}</p>
                  <b>Solution</b><p>{p.solution}</p>
                  <b>Result</b><p>{p.result}</p>
                </div>
                <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
                {(p.demo || p.code) && (
                  <div className="project-links">
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalIcon /> Demo</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer"><GithubIcon /> Code</a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}