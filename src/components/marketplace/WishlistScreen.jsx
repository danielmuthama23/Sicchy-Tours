import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { EXPERIENCES } from '../../data/experiences.js';
import ExpCard from '../marketplace/ExpCard.jsx';
import { Btn } from '../layout/UI.jsx';

export default function WishlistScreen() {
  const { lang, wishlist, goHome } = useApp();
  const items = EXPERIENCES.filter(e => wishlist.includes(e.id));

  return (
    <div style={{ padding: '20px 16px 100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 22, fontWeight: 700, color: '#111827' }}>
          🤍 {t(lang, 'wishlist')}
        </div>
        <span style={{ fontSize: 13, color: '#6B7280' }}>{items.length} saved</span>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 20px' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🤍</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Nothing saved yet</div>
          <div style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>
            Tap the heart on any experience to save it here
          </div>
          <Btn variant="dark" onClick={goHome}>Start exploring</Btn>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {items.map(e => <ExpCard key={e.id} exp={e} />)}
        </div>
      )}
    </div>
  );
}
