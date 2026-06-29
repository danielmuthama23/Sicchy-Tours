import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';

export default function BottomNav() {
  const { lang, navTab, setNavTab, setScreen } = useApp();

  const items = [
    { id: 'explore',  icon: '🧭', labelKey: 'explore'  },
    { id: 'wishlist', icon: '🤍', labelKey: 'wishlist' },
    { id: 'mytrips',  icon: '🎫', labelKey: 'my_trips' },
    { id: 'profile',  icon: '👤', labelKey: 'profile'  },
  ];

  function handleNav(id) {
    setNavTab(id);
    setScreen(id === 'explore' ? 'home' : id);
  }

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 680, background: '#fff', borderTop: '1px solid #E5E7EB',
      display: 'flex', padding: '8px 0 16px', zIndex: 50,
    }}>
      {items.map(n => {
        const active = navTab === n.id;
        return (
          <div key={n.id} onClick={() => handleNav(n.id)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer', padding: '4px 0' }}>
            <div style={{ fontSize: 22, lineHeight: 1 }}>{n.icon}</div>
            <div style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? '#1E1B4B' : '#9CA3AF' }}>
              {t(lang, n.labelKey)}
            </div>
            {active && <div style={{ width: 4, height: 4, borderRadius: 2, background: '#1E1B4B' }} />}
          </div>
        );
      })}
    </div>
  );
}
