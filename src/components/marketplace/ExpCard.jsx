import { useState } from 'react';
import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { Stars, Tag } from '../layout/UI.jsx';

const BADGE_COLOR = { bestseller: 'amber', top_rated: 'green', most_popular: 'green', exclusive: 'indigo', luxury: 'indigo' };
const BADGE_KEY   = { bestseller: 'bestseller', top_rated: 'top_rated', most_popular: 'most_popular', exclusive: 'exclusive', luxury: 'luxury' };

export default function ExpCard({ exp }) {
  const { lang, wishlist, toggleWishlist, goDetail, showToast } = useApp();
  const [hovered, setHovered] = useState(false);
  const wished = wishlist.includes(exp.id);

  function handleWish(e) {
    e.stopPropagation();
    toggleWishlist(exp.id);
    showToast(t(lang, !wished ? 'added_wishlist' : 'removed_wishlist'));
  }

  return (
    <div onClick={() => goDetail(exp)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden',
        cursor: 'pointer', display: 'flex', flexDirection: 'column',
        boxShadow: hovered ? '0 8px 28px rgba(0,0,0,.12)' : '0 1px 4px rgba(0,0,0,.05)',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'box-shadow .2s, transform .2s',
      }}>
      {/* Image */}
      <div style={{ position: 'relative', background: 'linear-gradient(135deg, #1E1B4B, #312E81)', height: 185, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>
        <span style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.35))', userSelect: 'none' }}>{exp.emoji}</span>

        {exp.badge && (
          <div style={{ position: 'absolute', top: 12, left: 12 }}>
            <Tag color={BADGE_COLOR[exp.badge]}>{t(lang, BADGE_KEY[exp.badge])}</Tag>
          </div>
        )}

        <button onClick={handleWish} style={{ position: 'absolute', top: 10, right: 10, width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.18)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, backdropFilter: 'blur(4px)' }}>
          {wished ? '❤️' : '🤍'}
        </button>

        <div style={{ position: 'absolute', bottom: 10, left: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {exp.tags.slice(0, 2).map(tag => (
            <span key={tag} style={{ background: 'rgba(255,255,255,.18)', color: '#fff', fontSize: 10, fontWeight: 500, padding: '3px 8px', borderRadius: 20, backdropFilter: 'blur(4px)' }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '15px 16px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 4 }}>{exp.city}, {exp.country} · {exp.duration}</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', lineHeight: 1.4, marginBottom: 10, flex: 1 }}>{exp.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Stars rating={exp.rating} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{exp.rating}</span>
          <span style={{ fontSize: 12, color: '#9CA3AF' }}>({exp.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: '#1E1B4B' }}>{t(lang, 'from')} ${exp.price}</span>
          {exp.oldPrice && <span style={{ fontSize: 12, color: '#9CA3AF', textDecoration: 'line-through' }}>${exp.oldPrice}</span>}
          <span style={{ fontSize: 11, color: '#9CA3AF' }}>{t(lang, 'per_person')}</span>
        </div>
      </div>
    </div>
  );
}
