import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { Card, Tag, Btn, Spinner } from '../layout/UI.jsx';
import { callClaude } from '../../utils/api.js';

const BOOKINGS = [
  { emoji: '⛩️', title: 'Private Fushimi Inari Sunrise Tour', city: 'Kyoto', date: 'Jun 30, 2026', guests: 2, total: 178, nft: '0.0.4891234', status: 'confirmed', transferable: false },
  { emoji: '🏨', title: 'Hotel Granvia Kyoto', city: 'Kyoto', date: 'Jun 30 – Jul 5', guests: 1, total: 640, nft: '0.0.4891235', status: 'active', transferable: true },
  { emoji: '🎭', title: 'Gion Matsuri VIP Pass', city: 'Kyoto', date: 'Jul 1, 2026', guests: 2, total: 170, nft: '0.0.4891236', status: 'upcoming', transferable: true },
  { emoji: '🚄', title: 'Shinkansen Kyoto → Osaka', city: 'Kyoto', date: 'Jul 4, 2026', guests: 2, total: 90, nft: '0.0.4891237', status: 'upcoming', transferable: true },
];

const STATUS_COLOR = { confirmed: 'green', active: 'indigo', upcoming: 'sky', completed: 'gray' };

export default function MyTripsScreen() {
  const { lang, user, setScreen, setAuthMode } = useApp();
  const [insight, setInsight] = useState(null);
  const [insightLoading, setInsightLoading] = useState(false);

  if (!user) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎫</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Sign in to see your trips</div>
        <div style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>Your bookings and NFT tickets will appear here</div>
        <Btn variant="dark" onClick={() => { setAuthMode('signin'); setScreen('auth'); }}>
          {t(lang, 'sign_in')}
        </Btn>
      </div>
    );
  }

  async function fetchInsight() {
    setInsightLoading(true);
    const text = await callClaude(
      [{ role: 'user', content: 'I have 4 upcoming bookings in Kyoto, Japan. Total spent: $1,078. Trip: Jun 30 – Jul 5. Give me 2 sentences of smart travel advice for maximising this itinerary.' }],
      'You are Sicchy Tours AI trip advisor. Be concise, warm, and specific.',
    );
    setInsight(text);
    setInsightLoading(false);
  }

  const totalSpent = BOOKINGS.reduce((s, b) => s + b.total, 0);

  return (
    <div style={{ padding: '20px 16px 100px' }}>
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 4 }}>🎫 {t(lang, 'my_trips')}</div>
      <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 22 }}>All your bookings & NFT tickets</div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 22 }}>
        {[
          { label: 'Bookings', value: BOOKINGS.length, icon: '🎫' },
          { label: 'NFT tickets', value: BOOKINGS.length, icon: '⛓️' },
          { label: 'Total spent', value: `$${totalSpent}`, icon: '💰' },
        ].map(s => (
          <Card key={s.label} style={{ padding: '14px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: '#1E1B4B' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* AI Trip insight */}
      <Card style={{ marginBottom: 22, background: 'linear-gradient(135deg, #EEF2FF, #ECFDF5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: insight ? 10 : 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#1E1B4B' }}>🤖 Trip AI insight</div>
          {!insight && (
            <Btn onClick={fetchInsight} disabled={insightLoading} style={{ padding: '6px 14px', fontSize: 12, borderRadius: 8 }}>
              {insightLoading ? <Spinner size={13} color="#fff" /> : 'Get advice'}
            </Btn>
          )}
        </div>
        {insight && <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.7 }}>{insight}</div>}
      </Card>

      {/* Bookings list */}
      <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 14 }}>Your bookings</div>
      {BOOKINGS.map((b, i) => (
        <Card key={i} style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>
              {b.emoji}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 3, lineHeight: 1.3 }}>{b.title}</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>📅 {b.date} · {b.guests} guest{b.guests > 1 ? 's' : ''}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <Tag color={STATUS_COLOR[b.status]}>{b.status}</Tag>
                {b.transferable && <Tag color="amber">Transferable NFT</Tag>}
              </div>
              <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#9CA3AF', marginTop: 6 }}>#{b.nft}</div>
            </div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 16, fontWeight: 700, color: '#1E1B4B', flexShrink: 0 }}>${b.total}</div>
          </div>
          {b.transferable && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #F3F4F6', display: 'flex', gap: 8 }}>
              <Btn variant="ghost" style={{ flex: 1, padding: '8px', fontSize: 12, borderRadius: 8 }}>Transfer</Btn>
              <Btn variant="outline" style={{ flex: 1, padding: '8px', fontSize: 12, borderRadius: 8 }}>Sell on marketplace</Btn>
            </div>
          )}
        </Card>
      ))}

      {/* RoamTokens */}
      <div style={{ background: 'linear-gradient(135deg, #1E1B4B, #312E81)', borderRadius: 16, padding: '20px', marginTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', letterSpacing: '.08em', marginBottom: 4 }}>ROAMTOKENS BALANCE</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 28, fontWeight: 700, color: '#fff' }}>
              {(user.roamTokens || 1240).toLocaleString()} <span style={{ fontSize: 14, opacity: .55 }}>RTK</span>
            </div>
          </div>
          <div style={{ fontSize: 40 }}>🪙</div>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', marginBottom: 14 }}>≈ ${Math.round((user.roamTokens || 1240) * 0.1)} USD · Hedera HTS</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn style={{ flex: 1, padding: '9px', fontSize: 12, borderRadius: 8, background: 'rgba(255,255,255,.15)', color: '#fff' }}>Transfer</Btn>
          <Btn style={{ flex: 1, padding: '9px', fontSize: 12, borderRadius: 8, background: '#059669', color: '#fff', border: 'none' }}>Redeem</Btn>
        </div>
      </div>
    </div>
  );
}
