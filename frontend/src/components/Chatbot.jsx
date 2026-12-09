import { useEffect, useRef, useState } from 'react';

const suggestions = ['Where are you located?', 'What are your hours?', 'Do you offer home delivery?'];
const welcome = { role: 'assistant', text: "Hi! I’m Buttler, the K.K. Restaurant customer support assistant. What can I help you with?" };
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcome]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [panelPosition, setPanelPosition] = useState(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    if (open) {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [messages, open]);

  async function sendMessage(value = draft) {
    const message = value.trim();
    if (!message || sending) return;
    setDraft('');
    setMessages((current) => [...current, { role: 'user', text: message }]);
    setSending(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: messages.filter((_, index) => index > 0).slice(-8).map(({ role, text }) => ({ role, text })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || `Chat server returned an error (${response.status}).`);
      setMessages((current) => [...current, { role: 'assistant', text: result.answer }]);
    } catch (error) {
      console.error('Buttler chat request failed:', error);
      const text = error instanceof TypeError
        ? 'I can’t reach the chat server right now. Please try again later or call K.K. Restaurant at 9876543210.'
        : `${error.message} Please try again or call K.K. Restaurant at 9876543210.`;
      setMessages((current) => [...current, { role: 'assistant', text }]);
    } finally {
      setSending(false);
    }
  }

  function startPanelDrag(event) {
    if (event.target.closest('button')) return;
    const rect = event.currentTarget.closest('.buttler-panel').getBoundingClientRect();
    dragRef.current = { pointerX: event.clientX, pointerY: event.clientY, left: rect.left, top: rect.top };
    setPanelPosition({ left: rect.left, top: rect.top });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function movePanel(event) {
    if (!dragRef.current) return;
    const drag = dragRef.current;
    const panel = event.currentTarget.closest('.buttler-panel');
    const rect = panel.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - rect.width - 8, drag.left + event.clientX - drag.pointerX));
    const navBottom = document.querySelector('.navbar')?.getBoundingClientRect().bottom || 0;
    const top = Math.max(navBottom + 8, Math.min(window.innerHeight - rect.height - 8, drag.top + event.clientY - drag.pointerY));
    setPanelPosition({ left, top });
  }

  return (
    <div className="buttler">
      {open && (
        <section className={`buttler-panel ${panelPosition ? 'is-moved' : ''}`} style={panelPosition ? { left: panelPosition.left, top: panelPosition.top } : undefined} aria-label="Buttler customer support chat">
          <header className="buttler-header" onPointerDown={startPanelDrag} onPointerMove={movePanel} onPointerUp={() => { dragRef.current = null; }} onPointerCancel={() => { dragRef.current = null; }} title="Drag to move chat">
            <div className="buttler-avatar" aria-hidden="true">B</div>
            <div><strong>Buttler</strong><span>K.K. Restaurant support</span></div>
            <button className="buttler-close" type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div className="buttler-messages" ref={listRef} role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <div className={`buttler-message ${message.role}`} key={`${index}-${message.role}`}>
                {message.text}
              </div>
            ))}
            {sending && <div className="buttler-message assistant buttler-typing" aria-label="Buttler is typing">•••</div>}
            {messages.length === 1 && (
              <div className="buttler-suggestions">
                {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)}>{suggestion}</button>)}
              </div>
            )}
          </div>
          <form className="buttler-form" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
            <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="Ask about our restaurant…" aria-label="Your message" />
            <button type="submit" disabled={!draft.trim() || sending} aria-label="Send message">↑</button>
          </form>
          <p className="buttler-note">Buttler shares information from our restaurant guide.</p>
        </section>
      )}
      <button className={`buttler-launcher ${open ? 'is-open' : ''}`} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close Buttler chat' : 'Chat with Buttler'}>
        {open ? <span aria-hidden="true">×</span> : <><span className="buttler-launcher-icon" aria-hidden="true">✦</span><span>Chat with Buttler</span></>}
      </button>
    </div>
  );
}
