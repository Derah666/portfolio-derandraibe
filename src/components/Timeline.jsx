import { timeline } from '../data';
import Reveal from './Reveal';

export default function Timeline() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-sub">My education and professional background.</p>
        </Reveal>
        <ol className="timeline">
          {timeline.map((item, index) => (
            <li key={item.title} className="timeline-item">
              <span className="timeline-dot" />
              <Reveal delay={index * 80}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}