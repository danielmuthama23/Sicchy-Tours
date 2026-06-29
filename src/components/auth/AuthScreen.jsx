import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t, LANGUAGES } from '../../data/i18n.js';
import { Btn, Input, Divider } from '../layout/UI.jsx';

function SocialBtn({ icon, label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        padding: '11px 16px', border: '1px solid #D1D5DB', borderRadius: 10,
        background: hov ? '#F9FAFB' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 500,
        fontFamily: 'inherit', transition: 'background .15s', color: '#374151',
      }}>
      <span style={{ fontSize: 18 }}>{icon}</span> {label}
    </button>
  );
}

export default function AuthScreen() {
  const { lang, setLang, authMode, setAuthMode, login, showToast } = useApp();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const isSignup = authMode === 'signup';
  const curLang  = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  function validate() {
    if (isSignup && !name.trim()) return 'Please enter your name.';
    if (!email.includes('@')) return 'Please enter a valid email.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    return '';
  }

  async function handleSubmit() {
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    // Simulate auth (replace with real backend)
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    login({
      name: name || email.split('@')[0],
      email,
      avatar: null,
      roamTokens: 1240,
      nfts: 2,
    });
    showToast(isSignup ? '🎉 Welcome to Sicchy Tours!' : '👋 Welcome back!');
  }

  function handleSocial(provider) {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login({ name: `${provider} User`, email: `user@${provider.toLowerCase()}.com`, avatar: null, roamTokens: 1240, nfts: 2 });
      showToast(`✅ Signed in with ${provider}`);
    }, 1200);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: '#1E1B4B', padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: '-.02em' }}>
          🌍 {t(lang, 'brand')}
        </div>
        {/* Language selector */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowLangMenu(v => !v)}
            style={{ background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 8, padding: '7px 12px', color: '#fff', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>{curLang.flag}</span> <span>{curLang.code.toUpperCase()}</span> <span style={{ fontSize: 10 }}>▼</span>
          </button>
          {showLangMenu && (
            <div style={{ position: 'absolute', right: 0, top: '110%', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,.15)', zIndex: 200, minWidth: 170, maxHeight: 320, overflowY: 'auto' }}>
              {LANGUAGES.map(l => (
                <div key={l.code} onClick={() => { setLang(l.code); setShowLangMenu(false); }}
                  style={{ padding: '10px 14px', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 10, background: lang === l.code ? '#EEF2FF' : 'transparent', color: lang === l.code ? '#4338CA' : '#374151', fontWeight: lang === l.code ? 600 : 400 }}>
                  <span style={{ fontSize: 18 }}>{l.flag}</span> {l.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Form card */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px' }}>
        <div style={{ width: '100%', maxWidth: 400, background: '#fff', borderRadius: 20, border: '1px solid #E5E7EB', padding: '32px 28px', boxShadow: '0 4px 24px rgba(0,0,0,.07)', animation: 'slideUp .3s ease' }}>
          {/* Brand mark */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🌍</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 800, color: '#1E1B4B' }}>{t(lang, 'brand')}</div>
            <div style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>{t(lang, 'tagline')}</div>
          </div>

          {/* Tab toggle */}
          <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', border: '1px solid #E5E7EB', marginBottom: 24 }}>
            {['signin', 'signup'].map(mode => (
              <div key={mode} onClick={() => { setAuthMode(mode); setError(''); }}
                style={{ flex: 1, textAlign: 'center', padding: '10px', cursor: 'pointer', fontSize: 14, fontWeight: 500, background: authMode === mode ? '#1E1B4B' : '#fff', color: authMode === mode ? '#fff' : '#6B7280', transition: 'all .15s' }}>
                {t(lang, mode === 'signin' ? 'sign_in' : 'sign_up')}
              </div>
            ))}
          </div>

          {/* Social buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 4 }}>
            <SocialBtn icon="🇬" label={t(lang, 'google')}   onClick={() => handleSocial('Google')} />
            <SocialBtn icon="📘" label={t(lang, 'facebook')} onClick={() => handleSocial('Facebook')} />
            <SocialBtn icon="🍎" label={t(lang, 'apple')}    onClick={() => handleSocial('Apple')} />
          </div>

          <Divider label={t(lang, 'or')} />

          {/* Fields */}
          {isSignup && (
            <Input label={t(lang, 'full_name')} value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" />
          )}
          <Input label={t(lang, 'email')} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
          <Input label={t(lang, 'password')} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />

          {!isSignup && (
            <div style={{ textAlign: 'right', marginTop: -8, marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: '#4338CA', cursor: 'pointer' }}>{t(lang, 'forgot_password')}</span>
            </div>
          )}

          {error && (
            <div style={{ background: '#FFF1F2', color: '#9F1239', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 14 }}>
              ⚠️ {error}
            </div>
          )}

          <Btn fullWidth variant="dark" onClick={handleSubmit} disabled={loading} style={{ marginBottom: 14, padding: '13px' }}>
            {loading ? '⏳ ' + t(lang, 'loading') : t(lang, isSignup ? 'sign_up' : 'sign_in')}
          </Btn>

          <div style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginBottom: 16 }}>
            {t(lang, 'terms')}
          </div>

          <div style={{ textAlign: 'center', fontSize: 13, color: '#6B7280' }}>
            {t(lang, isSignup ? 'have_account' : 'no_account')}{' '}
            <span onClick={() => { setAuthMode(isSignup ? 'signin' : 'signup'); setError(''); }}
              style={{ color: '#4338CA', fontWeight: 600, cursor: 'pointer' }}>
              {t(lang, isSignup ? 'sign_in' : 'sign_up')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
