import { profile, languages } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function About() {
  return (
    <Section id="about" eyebrow="Executive Profile" title="Business first, then technology">
      <div className="about">
        <div className="about__text reveal">
          {profile.summary.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="about__side reveal">
          <div className="callout">
            <p className="callout__label">Now seeking</p>
            <p className="callout__value">{profile.seeking}</p>
            <p className="callout__text">
              Roles where I can lead technology-enabled business transformation.
            </p>
          </div>
          <div className="mini-card">
            <p className="mini-card__title"><Icon name="globe" size={18} /> Languages</p>
            {languages.map((l) => (
              <div key={l.name} className="mini-card__row">
                <span>{l.name}</span>
                <span className="muted">{l.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
