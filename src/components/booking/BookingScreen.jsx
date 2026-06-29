import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { Btn, Input, Spinner } from '../layout/UI.jsx';

export default function BookingScreen() {
  const { lang, bookData, goHome, showToast, user } = useApp();
  const [step,  setStep]  = useState('form'); // form | minting | done
  const [name,  setName]  = useState(user?.name  || '');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const nftId = `0.0.${Math.floor(4800000 + Math.random() * 99999)}`;

  if (!bookData) { goHome(); return null; }
  const { exp, guests, date, total } = bookData;

  async function confirm() {
    if (!name.trim()) { setError('Please enter your name.'); return; }
    if (!email.includes('@')) { setError('Please enter a valid email.'); return; }
    setError('');
    setStep('minting');
    await new Promise(r => setTimeout(r, 2400));
    setStep('done');
    showToast('🎉 ' + t(lang, 'booking_confirmed'));
  }

  if (step === 'minting') return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F9FAFB', padding: 32, textAlign: 'center' }}>
      <div style={{ fontSize: 56, marginBottom: 20, animation: 'bounce 1s ease-in-out infinite' }}>⛓️</div>
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700, color: '#1E1B4B', marginBottom: 8 }}>Minting your NFT ticket…</div>
      <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 28 }}>Confirming on Hedera Hashgraph</div>
      <Spinner size={48} color="#4338CA" />
      {['Verifying booking', 'Creating smart contract', 'Minting HTS token', 'Finalising…'].map((s, i) => (
        <div key={i} style={{ fontSize: 12, color: '#9CA3AF', marginTop: i === 0 ? 24 : 4, animation: `fadeIn .4s ${i * .5}s both` }}>
          ✓ {s}
        </div>
      ))}
    </div>
  );

  if (step === 'done') return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB', padding: '32px 16px', textAlign: 'center' }}>
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 38 }}>✅</div>
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 24, fontWeight: 700, color: '#111827', marginBottom: 6 }}>{t(lang, 'booking_confirmed')}</div>
      <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 28 }}>Your NFT ticket is minted and in your wallet</div>

      {/* NFT Card */}
      <div style={{ background: 'linear-gradient(135deg, #1E1B4B, #312E81)', borderRadius: 22, padding: '26px 20px', marginBottom: 20, textAlign: 'left', color: '#fff', maxWidth: 400, margin: '0 auto 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{exp.emoji}</div>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{exp.title}</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginBottom: 18 }}>
          {exp.city} · {date || 'Date TBD'} · {guests} guest{guests > 1 ? 's' : ''}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.15)', paddingTop: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,.45)', letterSpacing: '.08em', marginBottom: 4 }}>NFT TOKEN ID</div>
          <div style={{ fontSize: 13, fontFamily: 'monospace', color: '#6EE7B7' }}>#{nftId}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,.15)' }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.55)' }}>{t(lang, 'total')}</span>
          <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700 }}>${total}</span>
        </div>
      </div>

      <div style={{ background: '#ECFDF5', borderRadius: 12, padding: '14px', marginBottom: 24, maxWidth: 400, margin: '0 auto 24px', fontSize: 14, color: '#065F46' }}>
        🪙 +{Math.floor(total * 0.5)} RoamTokens earned and credited to your wallet
      </div>

      <Btn variant="dark" onClick={goHome} style={{ padding: '13px 36px' }}>
        {t(lang, 'explore')} more
      </Btn>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB', padding: '24px 16px 60px' }}>
      <button onClick={goHome} style={{ background: 'none', border: 'none', fontSize: 14, color: '#6B7280', cursor: 'pointer', marginBottom: 20, fontFamily: 'inherit' }}>
        {t(lang, 'back')}
      </button>
      <div style={{ maxWidth: 440, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Complete your booking</div>
        <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>Review details and confirm</div>

        {/* Summary card */}
        <div style={{ background: '#F3F4F6', borderRadius: 16, padding: '16px', marginBottom: 24, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ fontSize: 40 }}>{exp.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', lineHeight: 1.3 }}>{exp.title}</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>{exp.city} · {guests} guest{guests > 1 ? 's' : ''} · {date || 'Date TBD'}</div>
          </div>
          <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#1E1B4B' }}>${total}</div>
        </div>

        {/* Form */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '20px', border: '1px solid #E5E7EB', marginBottom: 20 }}>
          <Input label={t(lang, 'full_name')} value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
          <Input label={t(lang, 'email')} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
        </div>

        {/* NFT info */}
        <div style={{ background: '#EEF2FF', borderRadius: 14, padding: '16px', marginBottom: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#4338CA', marginBottom: 6 }}>⛓️ Hedera NFT Ticket</div>
          <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6 }}>
            Your booking is minted as a unique NFT on Hedera Hashgraph. It's transferable, resellable on our marketplace, and fraud-proof.
          </div>
        </div>

        {error && (
          <div style={{ background: '#FFF1F2', color: '#9F1239', borderRadius: 10, padding: '12px 14px', fontSize: 13, marginBottom: 16 }}>⚠️ {error}</div>
        )}

        <Btn fullWidth variant="emerald" onClick={confirm} style={{ padding: '14px', fontSize: 15, borderRadius: 12 }}>
          {t(lang, 'confirm_book')} · ${total}
        </Btn>
      </div>
    </div>
  );
}
