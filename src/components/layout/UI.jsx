import { useEffect } from 'react';

// ─── Stars ────────────────────────────────────────────────────────────────────
export function Stars({ rating, size = 13 }) {
  const full = Math.floor(rating);
  return (
    <span style={{ display: 'inline-flex', gap: 1, alignItems: 'center' }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ fontSize: size, color: i < full ? '#F59E0B' : i === full && rating % 1 >= 0.5 ? '#F59E0B' : '#D1D5DB' }}>★</span>
      ))}
    </span>
  );
}

// ─── Tag / Badge ──────────────────────────────────────────────────────────────
export function Tag({ children, color = 'gray' }) {
  const map = {
    gray:   ['#F3F4F6', '#374151'],
    indigo: ['#EEF2FF', '#4338CA'],
    green:  ['#ECFDF5', '#065F46'],
    amber:  ['#FFFBEB', '#92400E'],
    rose:   ['#FFF1F2', '#9F1239'],
    sky:    ['#E0F2FE', '#0284C7'],
  };
  const [bg, text] = map[color] || map.gray;
  return (
    <span style={{ background: bg, color: text, fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 20, letterSpacing: '.02em' }}>
      {children}
    </span>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Btn({ children, onClick, variant = 'primary', disabled, fullWidth, style = {}, type = 'button' }) {
  const base = {
    border: 'none', borderRadius: 10, padding: '11px 22px', fontSize: 14,
    fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit', transition: 'opacity .15s, transform .1s',
    opacity: disabled ? .5 : 1, display: 'inline-flex', alignItems: 'center',
    justifyContent: 'center', gap: 6, width: fullWidth ? '100%' : undefined,
  };
  const variants = {
    primary: { background: '#4338CA', color: '#fff' },
    emerald: { background: '#059669', color: '#fff' },
    ghost:   { background: '#F3F4F6', color: '#374151' },
    danger:  { background: '#E11D48', color: '#fff' },
    outline: { background: 'transparent', color: '#4338CA', border: '1.5px solid #4338CA' },
    dark:    { background: '#1E1B4B', color: '#fff' },
  };
  return (
    <button type={type} style={{ ...base, ...variants[variant], ...style }} onClick={onClick} disabled={disabled}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.opacity = '.85'; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = disabled ? '.5' : '1'; }}>
      {children}
    </button>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB',
      padding: '20px 22px', cursor: onClick ? 'pointer' : undefined, ...style,
    }}>
      {children}
    </div>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color = '#4338CA' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: 'spin 1s linear infinite', display: 'block' }}>
      <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="3" strokeDasharray="31 63" />
    </svg>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────
export function Toast({ msg }) {
  return (
    <div style={{
      position: 'fixed', bottom: 80, left: '50%', transform: 'translateX(-50%)',
      background: '#1E1B4B', color: '#fff', padding: '12px 22px', borderRadius: 12,
      fontSize: 14, fontWeight: 500, zIndex: 999, whiteSpace: 'nowrap',
      boxShadow: '0 4px 20px rgba(0,0,0,.25)', animation: 'fadeIn .2s ease',
    }}>
      {msg}
    </div>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
export function Avatar({ name = '?', size = 36 }) {
  const initials = name.split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
  const colors = ['#4338CA','#059669','#D97706','#E11D48','#0284C7','#7C3AED'];
  const bg = colors[(name.charCodeAt(0) || 0) % colors.length];
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: size * 0.36, fontWeight: 700, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, type = 'text', value, onChange, placeholder, required, style = {} }) {
  return (
    <div style={{ marginBottom: 14, ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>{label}</label>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
        style={{ width: '100%', border: '1px solid #D1D5DB', borderRadius: 10, padding: '11px 14px', fontSize: 14, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', transition: 'border-color .15s' }}
        onFocus={e => e.target.style.borderColor = '#4338CA'}
        onBlur={e => e.target.style.borderColor = '#D1D5DB'}
      />
    </div>
  );
}

// ─── Pill ─────────────────────────────────────────────────────────────────────
export function Pill({ children, active, onClick }) {
  return (
    <div onClick={onClick} style={{
      flexShrink: 0, padding: '8px 18px', borderRadius: 24, cursor: 'pointer', fontSize: 13, fontWeight: 500,
      background: active ? '#1E1B4B' : '#fff', color: active ? '#fff' : '#374151',
      border: `1px solid ${active ? '#1E1B4B' : '#E5E7EB'}`, transition: 'all .15s',
    }}>
      {children}
    </div>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function Divider({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '16px 0' }}>
      <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
      {label && <span style={{ fontSize: 13, color: '#9CA3AF', whiteSpace: 'nowrap' }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
    </div>
  );
}
