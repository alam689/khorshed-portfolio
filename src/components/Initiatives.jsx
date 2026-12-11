import { initiatives } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function Initiatives() {
  return (
    <Section
      id="initiatives"
      alt
      eyebrow="Key Initiatives"
      title="Transformation in practice"
      intro="Selected programs led as Head of IT at Premier Cement Mills Limited, and why each one matters to the business."
    >
      <div className="initiatives">
        {initiatives.map((it, i) => (
          <article key={it.title} className="initiative reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <span className="initiative__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div className="initiative__top">
              <span className="initiative__icon"><Icon name={it.icon} size={20} /></span>
              <ul className="initiative__roles" aria-label="Relevant roles">
                {it.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <p className="initiative__kicker">{it.kicker}</p>
            <h3>{it.title}</h3>
            <p className="initiative__text">{it.text}</p>
            <div className="initiative__why">
              <span>Why it matters</span>
              <p>{it.why}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
