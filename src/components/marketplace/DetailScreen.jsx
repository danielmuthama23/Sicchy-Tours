import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { SAMPLE_REVIEWS } from '../../data/experiences.js';
import { Stars, Tag, Btn, Avatar, Spinner } from '../layout/UI.jsx';
import { getAITips, getAIReviewSummary } from '../../utils/api.js';

const BADGE_COLOR = { bestseller: 'amber', top_rated: 'green', most_popular: 'green', exclusive: 'indigo', luxury: 'indigo' };
const BADGE_KEY   = { bestseller: 'bestseller', top_rated: 'top_rated', most_popular: 'most_popular', exclusive: 'exclusive', luxury: 'luxury' };

function RatingBars({ rating }) {
  const bars = [5,4,3,2,1];
  const pcts  = { 5:78, 4:16, 3:4, 2:1, 1:1 };
  return (
    <div style={{ flex: 1 }}>
      {bars.map(n => (
        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
          <span style={{ fontSize: 11, color: '#6B7280', width: 8 }}>{n}</span>
          <div style={{ flex: 1, height: 6, background: '#E5E7EB', borderRadius: 3 }}>
            <div style={{ width: `${pcts[n]}%`, height: '100%', background: '#F59E0B', borderRadius: 3 }} />
          </div>
          <span style={{ fontSize: 11, color: '#9CA3AF', width: 28 }}>{pcts[n]}%</span>
        </div>
      ))}
    </div>
  );
}

export default function DetailScreen() {
  const { lang, selected: exp, wishlist, toggleWishlist, showToast, goHome, goBook, user, setScreen, setAuthMode } = useApp();
  const [tab,       setTab]       = useState('overview');
  const [guests,    setGuests]    = useState(2);
  const [date,      setDate]      = useState('');
  const [aiTip,     setAiTip]     = useState(null);
  const [tipLoad,   setTipLoad]   = useState(false);
  const [aiReview,  setAiReview]  = useState(null);
  const [revLoad,   setRevLoad]   = useState(false);

  if (!exp) return null;
  const wished = wishlist.includes(exp.id);
  const total  = exp.price * guests;

  async function fetchTips() {
    setTipLoad(true);
    setAiTip(await getAITips(exp.title, exp.city));
    setTipLoad(false);
  }

  async function fetchReview() {
    setRevLoad(true);
    setAiReview(await getAIReviewSummary(exp.title, exp.highlights));
    setRevLoad(false);
  }

  function handleReserve() {
    if (!user) { setAuthMode('signin'); setScreen('auth'); return; }
    goBook(exp, guests, date, total);
  }

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ position: 'relative', background: 'linear-gradient(160deg, #1E1B4B 0%, #312E81 60%, #065F46 100%)', height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100 }}>
        <span style={{ filter: 'drop-shadow(0 8px 28px rgba(0,0,0,.4))' }}>{exp.emoji}</span>
        <button onClick={goHome} style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(255,255,255,.15)', border: 'none', borderRadius: 10, padding: '8px 14px', color: '#fff', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', backdropFilter: 'blur(8px)' }}>
          {t(lang, 'back')}
        </button>
        <button onClick={() => { toggleWishlist(exp.id); showToast(t(lang, !wished ? 'added_wishlist' : 'removed_wishlist')); }}
          style={{ position: 'absolute', top: 14, right: 16, width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,.15)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 20, backdropFilter: 'blur(8px)' }}>
          {wished ? '❤️' : '🤍'}
        </button>
        {exp.badge && <div style={{ position: 'absolute', bottom: 14, left: 16 }}><Tag color={BADGE_COLOR[exp.badge]}>{t(lang, BADGE_KEY[exp.badge])}</Tag></div>}
        <div style={{ position: 'absolute', bottom: 14, right: 16, background: 'rgba(255,255,255,.15)', borderRadius: 8, padding: '5px 10px', backdropFilter: 'blur(8px)' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,.85)' }}>📍 {exp.city}, {exp.country}</span>
        </div>
      </div>

      <div style={{ padding: '20px 16px 140px' }}>
        {/* Title */}
        <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 5 }}>{exp.category} · {exp.duration}</div>
        <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700, color: '#111827', lineHeight: 1.3, margin: '0 0 10px' }}>{exp.title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <Stars rating={exp.rating} size={14} />
          <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{exp.rating}</span>
          <span style={{ fontSize: 13, color: '#9CA3AF' }}>({exp.reviews.toLocaleString()} {t(lang, 'reviews').toLowerCase()})</span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', marginBottom: 22 }}>
          {[['overview', t(lang, 'overview')], ['highlights', t(lang, 'highlights')], ['reviews', t(lang, 'reviews')]].map(([id, label]) => (
            <div key={id} onClick={() => setTab(id)}
              style={{ padding: '10px 18px', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: tab === id ? '#1E1B4B' : '#6B7280', borderBottom: tab === id ? '2px solid #1E1B4B' : '2px solid transparent', marginBottom: -1, transition: 'color .15s' }}>
              {label}
            </div>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <>
            <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.75, marginBottom: 22 }}>{exp.description}</p>
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 12 }}>{t(lang, 'includes')}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {exp.includes.map(inc => (
                  <div key={inc} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#374151' }}>
                    <span style={{ color: '#059669', fontWeight: 700, fontSize: 15 }}>✓</span> {inc}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '14px 16px', marginBottom: 18, display: 'flex', gap: 12 }}>
              <span style={{ fontSize: 20 }}>🚫</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 2 }}>{t(lang, 'free_cancel')}</div>
                <div style={{ fontSize: 13, color: '#6B7280' }}>{exp.cancellation}</div>
              </div>
            </div>
            {/* AI Tips */}
            <div style={{ background: 'linear-gradient(135deg, #EEF2FF, #ECFDF5)', borderRadius: 16, padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: aiTip ? 12 : 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1E1B4B' }}>🤖 {t(lang, 'ai_tips')}</div>
                {!aiTip && <Btn onClick={fetchTips} disabled={tipLoad} style={{ padding: '7px 14px', fontSize: 12, borderRadius: 8 }}>
                  {tipLoad ? <Spinner size={14} color="#fff" /> : t(lang, 'get_tips')}
                </Btn>}
              </div>
              {aiTip && <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.75, whiteSpace: 'pre-line' }}>{aiTip}</div>}
            </div>
          </>
        )}

        {/* Highlights */}
        {tab === 'highlights' && (
          <div>
            {exp.highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: i < exp.highlights.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#4338CA', flexShrink: 0 }}>{i + 1}</div>
                <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.65, paddingTop: 6 }}>{h}</div>
              </div>
            ))}
          </div>
        )}

        {/* Reviews */}
        {tab === 'reviews' && (
          <div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 20, padding: 16, background: '#F9FAFB', borderRadius: 14 }}>
              <div style={{ textAlign: 'center', minWidth: 70 }}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 38, fontWeight: 800, color: '#1E1B4B' }}>{exp.rating}</div>
                <Stars rating={exp.rating} size={14} />
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>{exp.reviews.toLocaleString()}</div>
              </div>
              <RatingBars rating={exp.rating} />
            </div>

            {!aiReview && (
              <Btn fullWidth variant="ghost" onClick={fetchReview} disabled={revLoad} style={{ marginBottom: 16 }}>
                {revLoad ? <><Spinner size={14} color="#4338CA" /> &nbsp;Summarising…</> : `🤖 ${t(lang, 'ai_summary')}`}
              </Btn>
            )}
            {aiReview && (
              <div style={{ background: '#EEF2FF', borderRadius: 12, padding: '14px 16px', marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#4338CA', letterSpacing: '.06em', marginBottom: 6 }}>🤖 AI SUMMARY</div>
                <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.7 }}>{aiReview}</div>
              </div>
            )}

            {SAMPLE_REVIEWS.map((r, i) => (
              <div key={i} style={{ padding: '16px 0', borderBottom: i < SAMPLE_REVIEWS.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Avatar name={r.name} size={36} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{r.name} {r.country}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>{r.date}</div>
                  </div>
                  <Stars rating={r.rating} size={12} />
                </div>
                <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.65, margin: 0 }}>{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking bar */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 680, background: '#fff', borderTop: '1px solid #E5E7EB', padding: '14px 16px 20px', zIndex: 40 }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 5 }}>{t(lang, 'date')}</div>
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              style={{ width: '100%', border: '1px solid #D1D5DB', borderRadius: 8, padding: '9px 10px', fontSize: 13, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div style={{ width: 96 }}>
            <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 5 }}>{t(lang, 'guests')}</div>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #D1D5DB', borderRadius: 8, overflow: 'hidden' }}>
              <button onClick={() => setGuests(g => Math.max(1, g - 1))} style={{ width: 32, border: 'none', background: '#F3F4F6', fontSize: 18, cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit' }}>−</button>
              <span style={{ flex: 1, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>{guests}</span>
              <button onClick={() => setGuests(g => Math.min(20, g + 1))} style={{ width: 32, border: 'none', background: '#F3F4F6', fontSize: 18, cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit' }}>+</button>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700, color: '#1E1B4B' }}>${total}</span>
            <span style={{ fontSize: 12, color: '#9CA3AF', marginLeft: 5 }}>{t(lang, 'per_person').replace('/', '')} {guests} {t(lang, 'guests').toLowerCase()}</span>
          </div>
          <Btn variant="emerald" onClick={handleReserve} style={{ padding: '13px 28px', fontSize: 15, borderRadius: 12 }}>
            {t(lang, 'reserve')}
          </Btn>
        </div>
      </div>
    </div>
  );
}
