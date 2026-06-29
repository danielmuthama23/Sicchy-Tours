import { useState, useEffect, useRef } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { Spinner, Avatar } from '../layout/UI.jsx';
import { getAIConciergeReply } from '../../utils/api.js';

export default function ChatOverlay({ onClose }) {
  const { lang, user } = useApp();
  const [msgs, setMsgs] = useState([
    { role: 'assistant', content: `Hi${user ? ' ' + user.name.split(' ')[0] : ''}! 👋 I'm your Sicchy Tours AI concierge. I can help you find experiences, plan trips, or answer questions about any destination. What are you looking for?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const QUICK = [
    'Best experiences in Kyoto?',
    'Plan a week in Bali',
    'Hidden gems in Rome',
    'Budget tips for Japan',
    'Best time to visit Santorini',
  ];

  async function send(text) {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    const next = [...msgs, { role: 'user', content: msg }];
    setMsgs(next);
    setLoading(true);
    const reply = await getAIConciergeReply(next.map(m => ({ role: m.role, content: m.content })), lang);
    setMsgs(m => [...m, { role: 'assistant', content: reply }]);
    setLoading(false);
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', flexDirection: 'column', background: '#fff', maxWidth: 680, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1E1B4B, #312E81)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🤖</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>Sicchy AI Concierge</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.55)' }}>Online · Powered by Claude</div>
        </div>
        <button onClick={onClose} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', width: 34, height: 34, borderRadius: '50%', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, background: '#F9FAFB' }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 8, animation: 'fadeIn .2s ease' }}>
            {m.role === 'assistant' && (
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>🤖</div>
            )}
            <div style={{
              maxWidth: '78%', padding: '12px 15px',
              borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '4px 18px 18px 18px',
              background: m.role === 'user' ? '#4338CA' : '#fff',
              border: m.role === 'user' ? 'none' : '1px solid #E5E7EB',
              color: m.role === 'user' ? '#fff' : '#111827',
              fontSize: 14, lineHeight: 1.65,
              boxShadow: '0 1px 4px rgba(0,0,0,.06)',
            }}>{m.content}</div>
            {m.role === 'user' && user && <Avatar name={user.name} size={30} />}
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🤖</div>
            <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '4px 18px 18px 18px', padding: '14px 16px', display: 'flex', gap: 5, alignItems: 'center' }}>
              {[0,1,2].map(i => (
                <span key={i} style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#818CF8', animation: `bounce .9s ${i * .2}s ease-in-out infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {msgs.length <= 2 && (
        <div style={{ padding: '8px 14px 0', display: 'flex', gap: 7, overflowX: 'auto', scrollbarWidth: 'none', background: '#F9FAFB' }}>
          {QUICK.map(q => (
            <div key={q} onClick={() => send(q)} style={{ flexShrink: 0, background: '#EEF2FF', color: '#4338CA', border: '1px solid #C7D2FE', borderRadius: 20, padding: '6px 13px', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>{q}</div>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '12px 14px 20px', display: 'flex', gap: 8, background: '#fff', borderTop: '1px solid #E5E7EB' }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !loading && send()}
          placeholder={t(lang, 'ask_anything')}
          style={{ flex: 1, border: '1px solid #D1D5DB', borderRadius: 12, padding: '11px 14px', fontSize: 14, fontFamily: 'inherit', outline: 'none' }}
          onFocus={e => e.target.style.borderColor = '#4338CA'}
          onBlur={e => e.target.style.borderColor = '#D1D5DB'} />
        <button onClick={() => send()} disabled={loading || !input.trim()}
          style={{ background: input.trim() && !loading ? '#4338CA' : '#E5E7EB', color: input.trim() && !loading ? '#fff' : '#9CA3AF', border: 'none', borderRadius: 12, padding: '11px 16px', fontSize: 18, cursor: input.trim() && !loading ? 'pointer' : 'default', transition: 'background .15s' }}>
          ↗
        </button>
      </div>
    </div>
  );
}
