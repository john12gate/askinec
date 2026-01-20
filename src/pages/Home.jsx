import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from "../assets/logo.png";




const QUICK_CHIPS = [
  {
    label: 'PVC status',
    value: 'How do I check my PVC status?',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M7 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M7 16h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    label: 'Polling unit',
    value: 'How do I locate my polling unit with my details?',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    label: 'Guidelines',
    value: 'INEC voting guidelines',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 3h6l4 4v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M14 3v5h5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 12h6M9 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    label: 'Election date',
    value: 'When is the next election?',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M7 3v4M17 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    )
  }
];

const POPULAR = [
  { label: 'PVC', query: 'How do I transfer my PVC to another state/LGA?', icon: 'card' },
  { label: 'Polling Unit', query: 'How do I locate my polling unit with my details?', icon: 'pin' },
  { label: 'Voting', query: 'What time does voting start and end on election day?', icon: 'docCheck' },
  { label: 'BVAS', query: 'How does BVAS accreditation work?', icon: 'user' },
  { label: 'Safety', query: 'How do I report electoral malpractice or violence?', icon: 'shield' },
  { label: 'Collection', query: 'What documents do I need to collect my PVC?', icon: 'briefcase' }
];

function PopularIcon({ name }) {
  switch (name) {
    case 'card':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M4 10h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'docCheck':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M7 4h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case 'user':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 11a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="2" />
          <path d="M4 21a8 8 0 0116 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l8 4v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V7l8-4z" stroke="currentColor" strokeWidth="2" />
          <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16v14H4V7z" stroke="currentColor" strokeWidth="2" />
          <path d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Home() {
  const navigate = useNavigate();
  const textareaRef = useRef(null);
  const [prompt, setPrompt] = useState('');

  const canSearch = useMemo(() => prompt.trim().length > 0, [prompt]);

  const autosize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  };

  useEffect(() => {
    autosize();
  }, [prompt]);

  const setQuery = (text) => {
    setPrompt(text);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    });
  };

  const doSearch = () => {
    const q = prompt.trim();
    if (!q) return;
    navigate(`/chat?q=${encodeURIComponent(q)}`);
  };

  return (
    
    <div className="homePage">
      <div className="homeWrap">
        <div className="" aria-label="ASKINEC branding">
          {/* <img className="brandLogo" src={logo} alt="INEC logo" /> */}
          {/* <div className="dot" aria-hidden="true" /> */}
        </div>
        <div className="brand" aria-label="ASKINEC branding">
          <div className="dot" aria-hidden="true" />
          <span>ASKINEC · Official Electoral Assistant</span>
        </div>

        <h1 className="homeTitle">What do you want to know today?</h1>
        <p className="homeSub">
          Ask about PVCs, polling units, voting procedures, election dates, and official guidelines — in one place.
        </p>

        <section className="composer" aria-label="ASKINEC prompt composer">
          <div className="inputRow">
            <label className="sr-only" htmlFor="homePrompt">Ask anything</label>
            <textarea
              id="homePrompt"
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything…"
              autoComplete="off"
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                if (e.shiftKey) return;
                e.preventDefault();
                if (canSearch) doSearch();
              }}
            />
          </div>

          <div className="footerRow">
            <div className="chips" aria-label="Quick actions">
              {QUICK_CHIPS.map((c) => (
                <button key={c.label} className="chip" type="button" onClick={() => setQuery(c.value)}>
                  {c.icon}
                  {c.label}
                </button>
              ))}
            </div>

            <button className="chip chipPrimary" type="button" onClick={doSearch} disabled={!canSearch}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <line x1="16.65" y1="16.65" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Search
            </button>
          </div>
        </section>

        <section className="popular" aria-label="Popular searches">
          <div className="popularHeader">
            <div className="popularTitle">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M8.2 8.2l-2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M18.6 18.6l-2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M15.8 8.2l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M5.4 18.6l2.8-2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Popular searches
            </div>
            <div className="popularHint">Click to autofill the box</div>
          </div>

          <div className="popularGrid">
            {POPULAR.map((p) => (
              <button key={p.query} className="popularItem" type="button" onClick={() => setQuery(p.query)}>
                <div className="popularTop">
                  <div className="popularLabel">{p.label}</div>
                  <div className="popularIcon" aria-hidden="true">
                    <PopularIcon name={p.icon} />
                  </div>
                </div>
                <div className="popularQuery">{p.query}</div>
              </button>
            ))}
          </div>
        </section>

        <p className="legal">
          By using ASKINEC, you agree to our <a href="#" onClick={(e) => e.preventDefault()}>Terms</a> and have read our{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
