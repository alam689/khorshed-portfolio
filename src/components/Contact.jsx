import { useState } from 'react';
import { profile } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

// Frontend-only: the form opens the visitor's email client with the message prefilled.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Portfolio enquiry from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s talk transformation"
      intro={`Open to ${profile.seeking} conversations, advisory work and ERP or digital transformation programs.`}
    >
      <div className="contact">
        <div className="contact__info reveal">
          <a className="contact__item" href={`mailto:${profile.email}`}>
            <span className="contact__icon"><Icon name="mail" /></span>
            <span><span className="muted small">Email</span>{profile.email}</span>
          </a>
          <a className="contact__item" href={profile.phoneHref}>
            <span className="contact__icon"><Icon name="phone" /></span>
            <span><span className="muted small">Phone</span>{profile.phone}</span>
          </a>
          <a className="contact__item" href={profile.cvFile} download>
            <span className="contact__icon"><Icon name="download" /></span>
            <span><span className="muted small">Résumé</span>Download CV</span>
          </a>
          {profile.linkedin && (
            <a className="contact__item" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="contact__icon"><Icon name="linkedin" /></span>
              <span><span className="muted small">LinkedIn</span>Connect with me</span>
            </a>
          )}
          <div className="contact__item">
            <span className="contact__icon"><Icon name="pin" /></span>
            <span><span className="muted small">Location</span>{profile.location}</span>
          </div>
        </div>

        <form className="contact__form reveal" onSubmit={submit}>
          <div className="field-row">
            <label>
              Name
              <input name="name" value={form.name} onChange={update} required autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={update} />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
          </label>
          <button className="btn btn--primary" type="submit">
            Send message <Icon name="arrow" size={18} />
          </button>
          {sent && <p className="muted small" role="status">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </Section>
  );
}
