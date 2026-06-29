import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t, LANGUAGES } from '../../data/i18n.js';
import { Avatar } from './UI.jsx';

export default function TopBar({ onOpenChat }) {
  const { lang, setLang, user, logout, wishlist, setScreen, setAuthMode } = useApp();
  const [showLang, setShowLang] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const curLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  return (
    <div style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0 16px', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0 10px' }}>
        {/* Brand */}
        <div onClick={() => setScreen('home')} style={{ cursor: 'pointer' }}>
          <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 800, color: '#1E1B4B', letterSpacing: '-.02em' }}>
            🌍 {t(lang, 'brand')}
          </div>
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Wishlist */}
          <button onClick={() => setScreen('wishlist')} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', position: 'relative', padding: 4 }}>
            🤍
            {wishlist.length > 0 && (
              <span style={{ position: 'absolute', top: 0, right: 0, background: '#E11D48', color: '#fff', borderRadius: '50%', width: 16, height: 16, fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {wishlist.length}
              </span>
            )}
          </button>

          {/* AI Chat */}
          <button onClick={onOpenChat} style={{ background: '#EEF2FF', border: 'none', borderRadius: 10, padding: '7px 12px', fontSize: 13, fontWeight: 500, color: '#4338CA', cursor: 'pointer', fontFamily: 'inherit' }}>
            🤖 AI
          </button>

          {/* Language picker */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => { setShowLang(v => !v); setShowProfile(false); }}
              style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, padding: '7px 10px', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 5, color: '#374151' }}>
              {curLang.flag} {curLang.code.toUpperCase()} <span style={{ fontSize: 9 }}>▼</span>
            </button>
            {showLang && (
              <>
                <div onClick={() => setShowLang(false)} style={{ position: 'fixed', inset: 0, zIndex: 98 }} />
                <div style={{ position: 'absolute', right: 0, top: '110%', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,.15)', zIndex: 99, minWidth: 180, maxHeight: 320, overflowY: 'auto' }}>
                  {LANGUAGES.map(l => (
                    <div key={l.code} onClick={() => { setLang(l.code); setShowLang(false); }}
                      style={{ padding: '10px 14px', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 10, background: lang === l.code ? '#EEF2FF' : 'transparent', color: lang === l.code ? '#4338CA' : '#374151', fontWeight: lang === l.code ? 600 : 400, borderRadius: 6 }}>
                      <span style={{ fontSize: 18 }}>{l.flag}</span> {l.name}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* User avatar / sign-in */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <div onClick={() => { setShowProfile(v => !v); setShowLang(false); }} style={{ cursor: 'pointer' }}>
                <Avatar name={user.name} size={34} />
              </div>
              {showProfile && (
                <>
                  <div onClick={() => setShowProfile(false)} style={{ position: 'fixed', inset: 0, zIndex: 98 }} />
                  <div style={{ position: 'absolute', right: 0, top: '110%', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,.15)', zIndex: 99, minWidth: 200, padding: '8px 0' }}>
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid #F3F4F6' }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{user.name}</div>
                      <div style={{ fontSize: 12, color: '#6B7280' }}>{user.email}</div>
                      <div style={{ fontSize: 12, color: '#059669', marginTop: 4 }}>🪙 {user.roamTokens?.toLocaleString()} tokens</div>
                    </div>
                    {[{ label: '🎫 My Trips', action: () => { setScreen('mytrips'); setShowProfile(false); } },
                      { label: '👤 Profile',  action: () => { setScreen('profile'); setShowProfile(false); } },
                      { label: '🚪 Sign out', action: () => { logout(); setShowProfile(false); }, danger: true }
                    ].map(item => (
                      <div key={item.label} onClick={item.action}
                        style={{ padding: '10px 16px', cursor: 'pointer', fontSize: 14, color: item.danger ? '#E11D48' : '#374151', fontWeight: item.danger ? 500 : 400 }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        {item.label}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <button onClick={() => { setAuthMode('signin'); setScreen('auth'); }}
              style={{ background: '#1E1B4B', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
              {t(lang, 'sign_in')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
