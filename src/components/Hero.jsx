import { profile, heroMandate, leadershipGroups, sectorsLed, stats } from '../data.js';
import { useCountUp } from '../hooks.js';
import Icon from './Icon.jsx';

function Stat({ value, suffix, label }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {n}
        <span>{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__status">
            <span className="hero__pulse" aria-hidden="true" /> Open to {profile.seeking} roles
          </p>
          <p className="eyebrow">{profile.currentRole}</p>
          <h1>
            {profile.name}
            <span className="hero__title">{profile.title}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <ul className="mandate">
            {heroMandate.map((m) => (
              <li key={m.title}>
                <span className="mandate__icon"><Icon name={m.icon} size={18} /></span>
                <span>
                  <strong>{m.title}</strong>
                  <small>{m.text}</small>
                </span>
              </li>
            ))}
          </ul>
          <div className="hero__cta">
            <a href="#contact" className="btn btn--primary">
              Get in touch <Icon name="arrow" size={18} />
            </a>
            <a href="#experience" className="btn btn--ghost">
              View experience
            </a>
            <a href={profile.cvFile} download className="btn btn--ghost">
              <Icon name="download" size={18} /> Download CV
            </a>
          </div>
          <ul className="hero__meta">
            <li><Icon name="pin" size={16} /> {profile.location}</li>
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hero__link">
                  <Icon name="linkedin" size={16} /> LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>

        <aside className="hero__card">
          <div className="avatar">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="180" height="180" />
          </div>
          <div className="hero__card-name">{profile.name}</div>
          <div className="hero__card-role">{profile.currentRole}</div>
          <div className="hero__sectors" aria-label="Businesses led">
            {sectorsLed.map((s) => <span key={s}>{s}</span>)}
          </div>
          <div className="hero__value">
            <p className="hero__value-title">CXO-level IT leadership</p>
            <dl className="hero__groups">
              {leadershipGroups.map((g) => (
                <div key={g.tier} className="hero__group">
                  <dt>{g.tier}</dt>
                  <dd className="hero__pillars">
                    {g.items.map((p) => <span key={p}>{p}</span>)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <div className="container">
        <div className="stats">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
