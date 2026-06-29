import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t, LANGUAGES } from '../../data/i18n.js';
import { Avatar, Card, Btn, Spinner } from '../layout/UI.jsx';
import { getAIItinerary } from '../../utils/api.js';

export default function ProfileScreen() {
  const { lang, setLang, user, logout, setScreen, setAuthMode } = useApp();

  // Planner state
  const [dest,    setDest]    = useState('Tokyo');
  const [days,    setDays]    = useState('5');
  const [budget,  setBudget]  = useState('moderate');
  const [plan,    setPlan]    = useState(null);
  const [planLoad,setPlanLoad]= useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const [planError, setPlanError] = useState('');

  if (!user) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>👤</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Sign in to view your profile</div>
        <div style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>Access your preferences, saved places, and AI trip planner</div>
        <Btn variant="dark" onClick={() => { setAuthMode('signin'); setScreen('auth'); }}>{t(lang, 'sign_in')}</Btn>
      </div>
    );
  }

  async function generatePlan() {
    setPlanLoad(true); setPlanError(''); setPlan(null);
    const raw = await getAIItinerary(dest, days, budget, lang);
    try {
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setPlan(parsed); setActiveDay(0);
    } catch {
      setPlanError('Could not parse the itinerary. Please try again.');
    }
    setPlanLoad(false);
  }

  const SLOTS = [
    { key: 'morning',   emoji: '🌅', label: 'Morning'   },
    { key: 'afternoon', emoji: '☀️', label: 'Afternoon' },
    { key: 'evening',   emoji: '🌙', label: 'Evening'   },
  ];

  return (
    <div style={{ padding: '20px 16px 100px' }}>
      {/* Profile header */}
      <Card style={{ marginBottom: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
        <Avatar name={user.name} size={56} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#111827' }}>{user.name}</div>
          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>{user.email}</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B' }}>{user.roamTokens?.toLocaleString() || '1,240'}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF' }}>TOKENS</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B' }}>{user.nfts || 4}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF' }}>NFTs</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B' }}>12</div>
              <div style={{ fontSize: 10, color: '#9CA3AF' }}>TRIPS</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Language preference */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 12 }}>🌐 Language preference</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8 }}>
          {LANGUAGES.map(l => (
            <div key={l.code} onClick={() => setLang(l.code)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 10, cursor: 'pointer', border: `1.5px solid ${lang === l.code ? '#4338CA' : '#E5E7EB'}`, background: lang === l.code ? '#EEF2FF' : '#fff', transition: 'all .15s' }}>
              <span style={{ fontSize: 18 }}>{l.flag}</span>
              <span style={{ fontSize: 12, fontWeight: lang === l.code ? 600 : 400, color: lang === l.code ? '#4338CA' : '#374151' }}>{l.name}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* AI Trip Planner */}
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 14 }}>🗺️ AI Trip Planner</div>
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: 10, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Destination</div>
            <input value={dest} onChange={e => setDest(e.target.value)}
              style={{ width: '100%', border: '1px solid #D1D5DB', borderRadius: 9, padding: '10px 12px', fontSize: 14, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = '#4338CA'}
              onBlur={e => e.target.style.borderColor = '#D1D5DB'} />
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Days</div>
            <input type="number" min="1" max="14" value={days} onChange={e => setDays(e.target.value)}
              style={{ width: '100%', border: '1px solid #D1D5DB', borderRadius: 9, padding: '10px 12px', fontSize: 14, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = '#4338CA'}
              onBlur={e => e.target.style.borderColor = '#D1D5DB'} />
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 7 }}>Budget style</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['budget', 'moderate', 'luxury'].map(b => (
              <div key={b} onClick={() => setBudget(b)}
                style={{ flex: 1, textAlign: 'center', padding: '9px 4px', borderRadius: 9, cursor: 'pointer', fontSize: 13, border: `1.5px solid ${budget === b ? '#4338CA' : '#E5E7EB'}`, background: budget === b ? '#EEF2FF' : '#F9FAFB', color: budget === b ? '#4338CA' : '#6B7280', fontWeight: budget === b ? 600 : 400, transition: 'all .15s' }}>
                {b.charAt(0).toUpperCase() + b.slice(1)}
              </div>
            ))}
          </div>
        </div>
        <Btn fullWidth variant="dark" onClick={generatePlan} disabled={planLoad}>
          {planLoad ? <><Spinner size={15} color="#fff" /> &nbsp;Planning your trip…</> : '✨ Generate AI itinerary'}
        </Btn>
        {planError && <div style={{ color: '#E11D48', fontSize: 13, marginTop: 10 }}>{planError}</div>}
      </Card>

      {/* Plan output */}
      {plan && (
        <div style={{ animation: 'fadeIn .3s ease' }}>
          <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 4 }}>{plan.destination}</div>
          <div style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6, marginBottom: 16 }}>{plan.summary}</div>

          {/* Day tabs */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 16, scrollbarWidth: 'none' }}>
            {plan.days?.map((d, i) => (
              <div key={i} onClick={() => setActiveDay(i)}
                style={{ flexShrink: 0, padding: '8px 16px', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 500, background: activeDay === i ? '#1E1B4B' : '#fff', color: activeDay === i ? '#fff' : '#6B7280', border: `1px solid ${activeDay === i ? '#1E1B4B' : '#E5E7EB'}`, transition: 'all .15s' }}>
                Day {d.day}
              </div>
            ))}
          </div>

          {plan.days?.[activeDay] && (() => {
            const d = plan.days[activeDay];
            return (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>{d.theme}</div>
                  <div style={{ background: '#ECFDF5', color: '#065F46', fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 20 }}>~{d.budget_est}</div>
                </div>
                {SLOTS.map(slot => {
                  const s = d[slot.key];
                  return s ? (
                    <Card key={slot.key} style={{ marginBottom: 12 }}>
                      <div style={{ display: 'flex', gap: 12 }}>
                        <div style={{ fontSize: 24, marginTop: 2 }}>{slot.emoji}</div>
                        <div>
                          <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, letterSpacing: '.05em', marginBottom: 3 }}>{slot.label.toUpperCase()}</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 3 }}>{s.activity}</div>
                          <div style={{ fontSize: 13, color: '#4338CA', marginBottom: 5 }}>📍 {s.location}</div>
                          <div style={{ fontSize: 13, color: '#6B7280' }}>💡 {s.tip}</div>
                        </div>
                      </div>
                    </Card>
                  ) : null;
                })}
                {d.meals?.length > 0 && (
                  <Card style={{ background: '#F9FAFB' }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#6B7280', marginBottom: 8 }}>🍽️ RECOMMENDED MEALS</div>
                    {d.meals.map((m, i) => <div key={i} style={{ fontSize: 13, color: '#374151', padding: '2px 0' }}>• {m}</div>)}
                  </Card>
                )}
              </>
            );
          })()}
        </div>
      )}

      {/* Sign out */}
      <Card style={{ marginTop: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 14 }}>Account</div>
        {[
          { icon: '🔔', label: 'Notifications', action: () => {} },
          { icon: '🔒', label: 'Privacy & security', action: () => {} },
          { icon: '💳', label: 'Payment methods', action: () => {} },
          { icon: '❓', label: 'Help & support', action: () => {} },
        ].map(item => (
          <div key={item.label} onClick={item.action}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #F3F4F6', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ flex: 1, fontSize: 14, color: '#374151' }}>{item.label}</span>
            <span style={{ fontSize: 14, color: '#9CA3AF' }}>›</span>
          </div>
        ))}
        <div onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', cursor: 'pointer' }}>
          <span style={{ fontSize: 18 }}>🚪</span>
          <span style={{ fontSize: 14, color: '#E11D48', fontWeight: 500 }}>Sign out</span>
        </div>
      </Card>
    </div>
  );
}
