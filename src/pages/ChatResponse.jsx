import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../assets/logo2.png';

function useQueryParam(name) {
  const { search } = useLocation();
  return useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get(name) || '';
  }, [search, name]);
}

const QUICK_CHIPS = [
  { label: 'PVC status', value: 'How do I check my PVC status?', icon: 'card' },
  { label: 'Polling unit', value: 'How do I locate my polling unit with my details?', icon: 'pin' },
  { label: 'Guidelines', value: 'INEC voting guidelines', icon: 'file' },
  { label: 'Election date', value: 'When is the next election?', icon: 'calendar' }
];

const DEFAULT_SOURCES = [
  {
    title: '[1] INEC Voting Guidelines (placeholder)',
    description: 'Replace with actual document title, section/page anchor, and a verifiable link/reference ID.'
  },
  {
    title: '[2] INEC Election Timetable (placeholder)',
    description: 'Replace with the official timetable entry relevant to the election date and jurisdiction.'
  }
];

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function Icon({ name }) {
  switch (name) {
    case 'link':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6.2 9.8 9.8 6.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M6.5 5.5 5.1 6.9a2.5 2.5 0 1 0 3.5 3.5l1.4-1.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 10.5l1.4-1.4a2.5 2.5 0 1 0-3.5-3.5L6 7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'copy':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M5.2 5.2h6.6v8.1H5.2V5.2Z" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M4 10.8H3.6A1.6 1.6 0 0 1 2 9.2V3.6A1.6 1.6 0 0 1 3.6 2h5.6A1.6 1.6 0 0 1 10.8 3.6V4"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'up':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M6.4 7.1V4.9c0-.9.6-1.8 1.4-2.3l.2-.1c.3-.2.7 0 .8.3l.5 2.1h3c.9 0 1.6.8 1.4 1.7l-.7 3.6c-.1.6-.7 1.1-1.4 1.1H6.2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M2.6 7.1h2.6v6.2H2.6V7.1Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'down':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M6.4 8.9v2.2c0 .9.6 1.8 1.4 2.3l.2.1c.3.2.7 0 .8-.3l.5-2.1h3c.9 0 1.6-.8 1.4-1.7l-.7-3.6c-.1-.6-.7-1.1-1.4-1.1H6.2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M2.6 2.7h2.6v6.2H2.6V2.7Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'regen':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M13 8a5 5 0 1 1-1.3-3.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path
            d="M12.8 1.9v2.9H9.9"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M7 12.5A5.5 5.5 0 1 1 7 1.5a5.5 5.5 0 0 1 0 11Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11.3 11.3 14.5 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'card':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2.3 4.2h11.4c.6 0 1 .4 1 1v5.6c0 .6-.4 1-1 1H2.3c-.6 0-1-.4-1-1V5.2c0-.6.4-1 1-1Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1.3 6h13.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M3.2 9.6h3.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 15s5-3.2 5-8A5 5 0 1 0 3 7c0 4.8 5 8 5 8Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M8 8.4A1.6 1.6 0 1 1 8 5.2a1.6 1.6 0 0 1 0 3.2Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'file':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4 1.8h5l3 3v9.4c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1V2.8c0-.6.4-1 1-1Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M9 1.8v3h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M5 7.2h5M5 9.4h5M5 11.6h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 2.8h10c.6 0 1 .4 1 1v9.4c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1V3.8c0-.6.4-1 1-1Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M5 1.5v2M11 1.5v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M2 5h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M5.2 7.3h2.2v2.2H5.2V7.3Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    default:
      return null;
  }
}

function Message({ role, tag, children }) {
  const isMe = role === 'me';
  const name = isMe ? 'You' : role === 'answer' ? 'Response' : 'ASKINEC';

  return (
    <div className={`msg ${isMe ? 'me' : 'bot'}`}>
      <div style={{ maxWidth: 680 }}>
        <div className="meta" style={isMe ? { justifyContent: 'flex-end' } : undefined}>
          <span className="name">{name}</span>
          <span>•</span>
          <span>{tag}</span>
        </div>
        <div className="bubble">{children}</div>
      </div>
    </div>
  );
}

export default function ChatResponse() {
  const initialQ = useQueryParam('q');

  const promptRef = useRef(null);
  const askDockRef = useRef(null);
  const sourcesDetailsRef = useRef(null);
  const sourcesWrapRef = useRef(null);
  const bottomRef = useRef(null);

  const [prompt, setPrompt] = useState('');
  const [sources, setSources] = useState(DEFAULT_SOURCES);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [lastAnswerText, setLastAnswerText] = useState('');
  const [messages, setMessages] = useState([]);

  const srcCount = sources.length;
  const isSearchDisabled = prompt.trim().length === 0;

  function autosize() {
    const el = promptRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }

  function setQuery(text) {
    setPrompt(text);
    requestAnimationFrame(() => {
      autosize();
      promptRef.current?.focus();
      const el = promptRef.current;
      if (el) el.setSelectionRange(el.value.length, el.value.length);
    });
  }

  function isNearBottom() {
    const gap = 260;
    const doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - gap;
  }

  function maybeScrollToBottom() {
    if (!isNearBottom()) return;
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  function openSources() {
    setSourcesOpen(true);
    requestAnimationFrame(() => {
      sourcesDetailsRef.current?.setAttribute('open', '');
      sourcesWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  async function copyLastAnswer() {
    if (!lastAnswerText) return;
    try {
      await navigator.clipboard?.writeText(lastAnswerText);
    } catch {
      // ignore
    }
  }

  function thumb(which) {
    console.log('feedback:', which);
  }

  function regenerate() {
    console.log('regenerate');
  }

  function appendMessage(next) {
    setMessages((prev) => [...prev, next]);
    requestAnimationFrame(() => requestAnimationFrame(maybeScrollToBottom));
  }

  function replaceMessage(id, patch) {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
    requestAnimationFrame(() => requestAnimationFrame(maybeScrollToBottom));
  }

  function send(textOverride) {
    const q = (textOverride ?? prompt).trim();
    if (!q) return;

    appendMessage({ id: uid(), role: 'me', tag: 'just now', kind: 'text', text: q });

    setPrompt('');
    requestAnimationFrame(autosize);

    const loadingId = uid();
    appendMessage({
      id: loadingId,
      role: 'bot',
      tag: 'working',
      kind: 'loading',
      text: 'Searching official INEC sources…'
    });

    // Demo response (replace with your real backend call)
    window.setTimeout(() => {
      const answer =
        'This is where your real grounded answer will be rendered from your backend (with citations).';
      setLastAnswerText(answer);

      // (optional) update sources when backend returns citations
      setSources(DEFAULT_SOURCES);

      replaceMessage(loadingId, {
        role: 'answer',
        tag: 'answer',
        kind: 'answer',
        text: answer
      });
    }, 550);
  }

  useEffect(() => {
    autosize();
  }, [prompt]);

  useEffect(() => {
    if (!sourcesOpen) return;
    sourcesDetailsRef.current?.setAttribute('open', '');
  }, [sourcesOpen]);

  // measure dock height and set CSS var --dockH
  useEffect(() => {
    const dock = askDockRef.current;
    if (!dock) return;

    const setDockH = () => {
      const h = Math.ceil(dock.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--dockH', `${h}px`);
    };

    setDockH();

    let ro;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(setDockH);
      ro.observe(dock);
    }

    window.addEventListener('resize', setDockH);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setDockH).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', setDockH);
      if (ro) ro.disconnect();
    };
  }, []);

  // prefill from Home (?q=...) and auto-send once
  useEffect(() => {
    if (!initialQ) return;
    setPrompt(initialQ);
    const t = window.setTimeout(() => send(initialQ), 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="chatPage">
      <div className="chatWrap">
        <div className="topbar">
          {/* <div className="inecMark" aria-label="INEC">
            <div className="inecLogo" title="INEC">
              <img src={logo} alt="INEC logo" />
            </div>
          </div> */}
          <div className="topbar" aria-label="INEC header">
  <img className="inecBanner" src={logo} alt="Independent National Electoral Commission (INEC)" />
</div>
        </div>

        <section className="chat" aria-label="Chat response page">
          <div className="thread">
            <div className="threadInner">
              {messages.map((m) => {
                if (m.kind === 'answer') {
                  return (
                    <Message key={m.id} role="answer" tag={m.tag}>
                      {m.text}

                      <div className="answerActions" aria-label="Answer actions">
                        <button className="pill" type="button" onClick={openSources} aria-label="Open sources">
                          <Icon name="link" />
                          Sources
                          <span className="pillCount">{srcCount}</span>
                        </button>

                        <button className="pill" type="button" onClick={copyLastAnswer} aria-label="Copy answer">
                          <Icon name="copy" />
                          Copy
                        </button>

                        <button className="pill" type="button" onClick={() => thumb('up')} aria-label="Mark helpful">
                          <Icon name="up" />
                          Helpful
                        </button>

                        <button className="pill" type="button" onClick={() => thumb('down')} aria-label="Mark not helpful">
                          <Icon name="down" />
                          Not helpful
                        </button>

                        <button className="pill" type="button" onClick={regenerate} aria-label="Regenerate answer">
                          <Icon name="regen" />
                          Regenerate
                        </button>
                      </div>
                    </Message>
                  );
                }

                return (
                  <Message key={m.id} role={m.role === 'me' ? 'me' : 'bot'} tag={m.tag}>
                    {String(m.text || '')}
                  </Message>
                );
              })}

              <div ref={bottomRef} />
            </div>
          </div>

          <div className="sources" ref={sourcesWrapRef}>
            <details ref={sourcesDetailsRef} open={sourcesOpen}>
              <summary>
                <span className="sumLeft">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 2.5h7.5c1 0 1.5.5 1.5 1.5v9c0 1-.5 1.5-1.5 1.5H3.8c-.9 0-1.3-.4-1.3-1.3V3.8C2.5 3 2.9 2.5 3 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M5 5h5M5 7.2h5M5 9.4h4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Sources & citations
                </span>
                <span className="sumRight">
                  <span>
                    {srcCount} source{srcCount === 1 ? '' : 's'}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 10l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </summary>

              <div className="srcList" aria-label="Source list">
                {sources.map((s) => (
                  <div key={s.title} className="srcItem">
                    <strong>{s.title}</strong>
                    <span>{s.description}</span>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </section>
      </div>

      <div className="askDock" ref={askDockRef}>
        <section className="composer" aria-label="Ask anything">
          <div className="inputRow">
            <label className="sr-only" htmlFor="prompt">
              Ask anything
            </label>
            <textarea
              id="prompt"
              ref={promptRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything…"
              autoComplete="off"
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return;
                if (e.shiftKey) return;
                e.preventDefault();
                send();
              }}
            />
          </div>

          <div className="footerRow">
            <div className="chips" aria-label="Quick actions">
              {QUICK_CHIPS.map((c) => (
                <button key={c.label} className="chip" type="button" onClick={() => setQuery(c.value)}>
                  <Icon name={c.icon} />
                  {c.label}
                </button>
              ))}
            </div>

            <button
              className="chip chipPrimary"
              type="button"
              onClick={() => send()}
              disabled={isSearchDisabled}
              aria-disabled={isSearchDisabled}
            >
              <Icon name="search" />
              <span>Search</span>
            </button>
          </div>
        </section>

        <div className="fine">Luminar is still training models. Please help us improve the results.</div>
      </div>
    </div>
  );
}
