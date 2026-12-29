import { personalInfo, services } from '../data';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">About Me</h2>
          <p className="section-sub">Who I am and what I can do for you.</p>
        </Reveal>

        <Reveal>
          <div className="about-text">
            {personalInfo.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="service-card">
                <span className="service-icon" aria-hidden="true">
                  {s.icon}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}