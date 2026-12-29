import { useEffect, useState } from 'react';
import { personalInfo } from '../data';
import { useScrollSpy } from '../hooks/useScrollSpy';

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
];
const sectionIds = ['home', ...links.map((l) => l.id), 'contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <nav className="container navbar-content" aria-label="Navigation principale">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          {personalInfo.lastName}<span className="logo-dot">.</span>
        </a>
        <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open} type="button">
          <span /><span /><span />
        </button>
        <ul id="nav-menu" className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.id}><a href={`#${l.id}`} onClick={() => setOpen(false)} className={active === l.id ? 'active' : ''}>{l.label}</a></li>
          ))}
          <li><a href="#contact" className="btn-nav" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}