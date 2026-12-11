import { profile, languages, principles, atAGlance } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function About() {
  const [lead, ...rest] = profile.summary;
  return (
    <Section id="about" eyebrow="Executive Profile" title="Business first, then technology">
      <div className="about">
        <div className="about__main">
          <div className="about__text reveal">
            <p className="about__lead">{lead}</p>
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h3 className="about__subhead reveal">How I lead</h3>
          <div className="principles">
            {principles.map((p, i) => (
              <article key={p.title} className="principle reveal" style={{ transitionDelay: `${(i % 2) * 70}ms` }}>
                <span className="principle__icon"><Icon name={p.icon} size={20} /></span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="about__side reveal">
          <div className="callout">
            <p className="callout__label">Now seeking</p>
            <p className="callout__value">{profile.seeking}</p>
            <p className="callout__text">
              Roles where I can lead technology-enabled business transformation.
            </p>
          </div>
          <div className="mini-card">
            <p className="mini-card__title"><Icon name="briefcase" size={18} /> At a glance</p>
            <dl className="glance">
              {atAGlance.map((f) => (
                <div key={f.label} className="glance__row">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div className="glance__row">
                <dt>Languages</dt>
                <dd>{languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(', ')}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </Section>
  );
}
