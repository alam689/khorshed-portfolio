import { profile, roleValue, stats } from '../data.js';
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
          <p className="eyebrow">
            <span className="dot" /> {profile.currentRole}
          </p>
          <h1>
            {profile.name}
            <span className="hero__title">{profile.title}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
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
            <li><Icon name="briefcase" size={16} /> Open to {profile.seeking} roles</li>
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
          <div className="hero__value">
            <p className="hero__value-title">What I bring to the role</p>
            {roleValue.map((r) => (
              <div className="hero__value-row" key={r.role}>
                <span className="hero__value-role">{r.role}</span>
                <div className="hero__pillars">
                  {r.items.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </div>
              </div>
            ))}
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
