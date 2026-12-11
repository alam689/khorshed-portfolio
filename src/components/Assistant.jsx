import { useEffect, useRef, useState } from 'react';
import { answer, greeting, suggestions } from '../assistant.js';

const SparkIcon = (props) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    <path d="M12 8.5v.01M9.5 11.5l2.5-1 2.5 1-1 2.5-1.5 1-1.5-1z" />
  </svg>
);

// Floating profile assistant: answers questions from the site's own content.
export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: greeting, chips: true }]);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  const ask = (q) => {
    const question = q.trim();
    if (!question) return;
    const reply = answer(question);
    setMessages((m) => [
      ...m,
      { from: 'user', text: question },
      { from: 'bot', text: reply.text, action: reply.action, chips: reply.fallback },
    ]);
    setInput('');
  };

  const follow = (action) => {
    if (action.href.startsWith('#')) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={`assist-fab ${open ? 'assist-fab--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        aria-label={open ? 'Close profile assistant' : 'Open profile assistant'}
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        ) : (
          <SparkIcon />
        )}
        {!open && <span className="assist-fab__label">Ask me</span>}
      </button>

      {open && (
        <div className="assist" id="assistant-panel" role="dialog" aria-label="Profile assistant">
          <header className="assist__head">
            <span className="assist__avatar"><SparkIcon width="18" height="18" /></span>
            <div>
              <p className="assist__title">Profile assistant</p>
              <p className="assist__sub">Answers from this site</p>
            </div>
          </header>

          <div className="assist__log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`assist__msg assist__msg--${m.from}`}>
                <p>{m.text}</p>
                {m.action && (
                  <a
                    className="assist__action"
                    href={m.action.href}
                    {...(m.action.download ? { download: true } : {})}
                    onClick={() => follow(m.action)}
                  >
                    {m.action.label} →
                  </a>
                )}
                {m.chips && (
                  <div className="assist__chips">
                    {suggestions.map((s) => (
                      <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form className="assist__form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experience, skills…"
              aria-label="Your question"
              maxLength={200}
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
