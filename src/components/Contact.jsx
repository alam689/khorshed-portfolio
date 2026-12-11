import { useState } from 'react';
import { profile } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

const EMPTY = { name: '', email: '', subject: '', message: '' };

// Messages are sent through Web3Forms, which emails them to profile.email's inbox.
// Without a key the form falls back to opening the visitor's email app.
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | mailto
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const subject = form.subject || `Portfolio enquiry from ${form.name}`;

    if (!profile.web3formsKey) {
      const body = `${form.message}\n\n${form.name}\n${form.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          from_name: 'Portfolio website',
          subject: `[Portfolio] ${subject}`,
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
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
          {/* Hidden from people; spam bots that tick it are rejected by Web3Forms. */}
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: 'none' }}
          />
          <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrow" size={18} />
          </button>
          <p className="muted small" role="status" aria-live="polite">
            {status === 'sent' && 'Thanks, your message has been sent. I’ll get back to you soon.'}
            {status === 'error' && (
              <>
                Sorry, the message could not be sent. Please email me at{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </>
            )}
            {status === 'mailto' && 'Your email app should open with the message ready to send.'}
          </p>
        </form>
      </div>
    </Section>
  );
}
