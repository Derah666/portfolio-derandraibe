import { useState } from 'react';
import { personalInfo } from '../data';
import Reveal from './Reveal';
import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from './Icons';

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (values.name.length < 2) errs.name = 'Name is too short.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Invalid email.';
    if (values.message.length < 10) errs.message = 'Message is too short.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const subject = encodeURIComponent(`Contact Portfolio — ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-sub">Let's work together. I'm open to new opportunities.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <ul className="contact-info">
              <li><MailIcon /><div><small>Email</small><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></div></li>
              <li><PhoneIcon /><div><small>Phone</small><a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a></div></li>
              <li><PinIcon /><div><small>Location</small><span>{personalInfo.location}</span></div></li>
              <li><a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-pro btn-whatsapp"><WhatsappIcon /> WhatsApp</a></li>
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label>Name</label>
                <input type="text" value={values.name} onChange={e => setValues({...values, name: e.target.value})} />
                {errors.name && <span className="error">{errors.name}</span>}
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" value={values.email} onChange={e => setValues({...values, email: e.target.value})} />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className="field">
                <label>Message</label>
                <textarea rows="5" value={values.message} onChange={e => setValues({...values, message: e.target.value})} />
                {errors.message && <span className="error">{errors.message}</span>}
              </div>
              <button type="submit" className="btn-pro btn-primary">Send Message</button>
              {status === 'success' && <p className="form-status">✅ Ready to send!</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}