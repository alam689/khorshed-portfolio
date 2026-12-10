import { education, certifications } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function Education() {
  return (
    <Section id="education" alt eyebrow="Education & Certifications" title="Learning that underpins the work">
      <div className="edu">
        <div className="reveal">
          <h3 className="edu__heading"><Icon name="cap" /> Education</h3>
          <ul className="edu__list">
            {education.map((e) => (
              <li key={e.degree}>
                <span className="edu__year">{e.year}</span>
                <div>
                  <p className="edu__title">{e.degree}</p>
                  <p className="muted">{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h3 className="edu__heading"><Icon name="award" /> Certifications & Training</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name} className="cert">
                <p className="edu__title">{c.name}</p>
                <p className="muted">
                  {c.issuer} · {c.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
