import { useState } from 'react';
import { personalInfo, stats } from '../data';
import { useTyping } from '../hooks/useTyping';
import { GithubIcon, LinkedinIcon, WhatsappIcon, DownloadIcon } from './Icons';

export default function Hero() {
  const typed = useTyping(personalInfo.roles);
  const [imgOk, setImgOk] = useState(true);
  const initials = `${personalInfo.firstName[0]}${personalInfo.lastName[0]}`;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-hello">Hi — I'm</p>
          <h1 className="hero-title">
            <span className="firstname">{personalInfo.firstName}</span>
            <span className="lastname">{personalInfo.lastName}</span>
          </h1>
          <p className="hero-headline" aria-label={personalInfo.title}>
            <span className="hl typing">{typed}</span>
            <span className="cursor" aria-hidden="true">|</span>
          </p>
          <p className="description">{personalInfo.bio}</p>
          <div className="hero-cta">
            <a href="#contact" className="btn-pro btn-primary">Contact Me</a>
            <a href={personalInfo.cv} download className="btn-pro btn-outline"><DownloadIcon /> CV</a>
          </div>
          <div className="socials">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsappIcon /></a>
          </div>
        </div>
        <div className="hero-image">
          <div className="console-panel">
            <div className="console-titlebar">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
              <span className="console-title">~/portfolio</span>
            </div>
            <div className="console-body">
              {imgOk ? (
                <img src="/profil.jpg" alt="Profile" className="profile-img" width="130" height="130" onError={() => setImgOk(false)} />
              ) : (
                <div className="profile-img profile-fallback">{initials}</div>
              )}
              <h3>{personalInfo.lastName}</h3>
              <p className="console-role">{personalInfo.location}</p>
              {personalInfo.available && (
                <div className="status"><span className="pulse" /> Available for new projects</div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <ul className="stats">
          {stats.map(s => (
            <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}