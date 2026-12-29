import { skills } from '../data';
import Reveal from './Reveal';
import { useReveal } from '../hooks/useReveal';

function SkillCard({ group }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`skill-card ${visible ? 'is-visible' : ''}`}>
      <h3>{group.title}</h3>
      <ul className="skill-list">
        {group.items.map(s => (
          <li key={s.name}>
            <div className="skill-row"><span>{s.name}</span><span className="skill-pct">{s.level}%</span></div>
            <div className="bar"><div className="bar-fill" style={{ '--level': `${s.level}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-sub">The technologies and tools I use daily.</p>
        </Reveal>
        <div className="skills-grid">
          {skills.map(g => <SkillCard key={g.title} group={g} />)}
        </div>
      </div>
    </section>
  );
}