import { useState } from 'react';
import { education, certifications } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

// Headline credentials first, then the remaining qualifications and certifications.
const headline = [
  ...education.filter((e) => e.key).map((e) => ({ label: e.key, icon: e.icon, title: e.degree, org: e.school, year: e.year })),
  ...certifications.filter((c) => c.key).map((c) => ({ label: c.key, icon: c.icon, title: c.name, org: c.issuer, year: c.year })),
];
const degrees = education.filter((e) => !e.key && !e.schoolLevel);
const schooling = education.filter((e) => e.schoolLevel);
const otherCerts = certifications.filter((c) => !c.key);

export default function Education() {
  const [showSchool, setShowSchool] = useState(false);

  return (
    <Section
      id="education"
      alt
      eyebrow="Education & Certifications"
      title="Credentials behind the leadership"
      intro="A postgraduate IT degree, professional-level Oracle certification and formal project management training, built on a foundation in mathematics."
    >
      <div className="creds">
        {headline.map((c, i) => (
          <article key={c.title} className="cred reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="cred__top">
              <span className="cred__icon"><Icon name={c.icon} size={22} /></span>
              <span className="cred__year">{c.year}</span>
            </div>
            <p className="cred__label">{c.label}</p>
            <h3>{c.title}</h3>
            <p className="cred__org">{c.org}</p>
          </article>
        ))}
      </div>

      <div className="edu">
        <div className="reveal">
          <h3 className="edu__heading"><Icon name="cap" /> Further qualifications</h3>
          <ul className="edu__list">
            {[...degrees, ...(showSchool ? schooling : [])].map((e) => (
              <li key={e.degree}>
                <span className="edu__year">{e.year}</span>
                <div>
                  <p className="edu__title">{e.degree}</p>
                  <p className="muted">{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
          {schooling.length > 0 && (
            <button className="link-btn" onClick={() => setShowSchool((s) => !s)} aria-expanded={showSchool}>
              {showSchool ? 'Hide school certificates' : 'Show school certificates'}
            </button>
          )}
        </div>
        <div className="reveal">
          <h3 className="edu__heading"><Icon name="award" /> Further certifications & training</h3>
          <ul className="edu__list">
            {otherCerts.map((c) => (
              <li key={c.name}>
                <span className="edu__year">{c.year.split('–')[0]}</span>
                <div>
                  <p className="edu__title">{c.name}</p>
                  <p className="muted">{c.issuer}{c.year.includes('–') ? ` · ${c.year}` : ''}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
