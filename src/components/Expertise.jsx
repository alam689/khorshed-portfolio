import { competencies } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function Expertise() {
  return (
    <Section
      id="expertise"
      alt
      eyebrow="Leadership & Core Competencies"
      title="Where I add value"
      intro="Leadership range from boardroom governance down to database performance."
    >
      <div className="cards">
        {competencies.map((c, i) => (
          <article key={c.title} className="card reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
            <div className="card__icon"><Icon name={c.icon} /></div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
