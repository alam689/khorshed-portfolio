import { initiatives } from '../data.js';
import Section from './Section.jsx';

export default function Initiatives() {
  return (
    <Section
      id="initiatives"
      alt
      eyebrow="Key Initiatives"
      title="Transformation in practice"
      intro="Selected programs led as Head of IT at Premier Cement Mills Limited."
    >
      <div className="initiatives">
        {initiatives.map((it, i) => (
          <article key={it.title} className="initiative reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <span className="initiative__num">{String(i + 1).padStart(2, '0')}</span>
            <p className="initiative__kicker">{it.kicker}</p>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
