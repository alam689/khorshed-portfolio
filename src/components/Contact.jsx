import { useRef, useState } from 'react';
import { profile, engagements } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

const EMPTY = { topic: '', name: '', email: '', organization: '', subject: '', message: '' };

// Messages are sent through Web3Forms, which emails them to profile.email's inbox.
// Without a key the form falls back to opening the visitor's email app.
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | mailto
  const nameRef = useRef(null);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pick = (topic) => {
    setForm((f) => ({ ...f, topic }));
    nameRef.current?.focus({ preventScroll: true });
    nameRef.current?.closest('form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const submit = async (e) => {
    e.preventDefault();
    const base = form.subject || `Enquiry from ${form.name}${form.organization ? `, ${form.organization}` : ''}`;
    const subject = form.topic ? `${form.topic}: ${base}` : base;

    if (!profile.web3formsKey) {
      const body = `${form.message}\n\n${form.name}${form.organization ? `\n${form.organization}` : ''}\n${form.email}`;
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
          enquiry_type: form.topic || 'General',
          name: form.name,
          email: form.email,
          organization: form.organization,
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
      <div className="engage">
        {engagements.map((g, i) => (
          <button
            key={g.topic}
            type="button"
            className={`engage__card reveal ${form.topic === g.topic ? 'engage__card--active' : ''}`}
            style={{ transitionDelay: `${i * 70}ms` }}
            onClick={() => pick(g.topic)}
            aria-pressed={form.topic === g.topic}
          >
            <span className="engage__icon"><Icon name={g.icon} size={22} /></span>
            <span className="engage__title">{g.topic}</span>
            <span className="engage__text">{g.text}</span>
            <span className="engage__cta">Start this conversation →</span>
          </button>
        ))}
      </div>

      <div className="contact">
        <aside className="contact__card reveal">
          <div className="contact__who">
            <img src={profile.photo} alt="" width="64" height="64" />
            <div>
              <p className="contact__name">{profile.name}</p>
              <p className="contact__role">{profile.currentRole}</p>
            </div>
          </div>
          <p className="contact__badge"><span className="dot" /> Open to {profile.seeking}</p>

          <ul className="contact__rows">
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            {profile.linkedin && (
              <li>
                <Icon name="linkedin" size={18} />
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a>
              </li>
            )}
            <li>
              <Icon name="pin" size={18} />
              <span>{profile.location}</span>
            </li>
          </ul>

          <a className="btn btn--primary contact__cv" href={profile.cvFile} download>
            <Icon name="download" size={18} /> Download CV
          </a>
        </aside>

        <form className="contact__form reveal" onSubmit={submit}>
          <label>
            Enquiry type
            <select name="topic" value={form.topic} onChange={update}>
              <option value="">General enquiry</option>
              {engagements.map((g) => (
                <option key={g.topic} value={g.topic}>{g.topic}</option>
              ))}
            </select>
          </label>
          <div className="field-row">
            <label>
              Name
              <input ref={nameRef} name="name" value={form.name} onChange={update} required autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" />
            </label>
          </div>
          <div className="field-row">
            <label>
              <span>Organization <span className="optional">(optional)</span></span>
              <input name="organization" value={form.organization} onChange={update} autoComplete="organization" />
            </label>
            <label>
              <span>Subject <span className="optional">(optional)</span></span>
              <input name="subject" value={form.subject} onChange={update} />
            </label>
          </div>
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
