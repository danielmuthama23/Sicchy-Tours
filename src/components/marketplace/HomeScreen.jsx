import { useApp } from '../../hooks/useApp.jsx';
import { t } from '../../data/i18n.js';
import { EXPERIENCES, CITIES, CATEGORIES } from '../../data/experiences.js';
import { Pill } from '../layout/UI.jsx';
import ExpCard from './ExpCard.jsx';

export default function HomeScreen() {
  const { lang, category, setCategory, search, setSearch, cityFilter, setCityFilter } = useApp();

  const filtered = EXPERIENCES.filter(e => {
    const matchCat  = category === 'All' || e.category === category;
    const matchCity = !cityFilter || e.city === cityFilter;
    const q = search.toLowerCase();
    const matchSrc  = !q || e.title.toLowerCase().includes(q) || e.city.toLowerCase().includes(q) || e.country.toLowerCase().includes(q);
    return matchCat && matchCity && matchSrc;
  });

  const showHero = !search && !cityFilter && category === 'All';

  return (
    <div style={{ padding: '0 16px 100px' }}>
      {/* Search bar */}
      <div style={{ position: 'relative', margin: '14px 0 10px' }}>
        <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: '#9CA3AF', pointerEvents: 'none' }}>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder={t(lang, 'search_placeholder')}
          style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 12, padding: '11px 14px 11px 38px', fontSize: 14, fontFamily: 'inherit', outline: 'none', background: '#F9FAFB', boxSizing: 'border-box' }}
          onFocus={e => e.target.style.borderColor = '#4338CA'}
          onBlur={e => e.target.style.borderColor = '#E5E7EB'} />
        {search && <span onClick={() => setSearch('')} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', fontSize: 14, color: '#9CA3AF' }}>✕</span>}
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 10, marginBottom: 4, scrollbarWidth: 'none' }}>
        {CATEGORIES.map(c => (
          <Pill key={c} active={category === c} onClick={() => setCategory(c)}>
            {c === 'All' ? t(lang, 'all') : c}
          </Pill>
        ))}
      </div>

      {/* Hero banner */}
      {showHero && (
        <div style={{ background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 55%, #065F46 100%)', borderRadius: 20, padding: '28px 24px 26px', margin: '10px 0 22px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 75% 40%, rgba(99,102,241,.28) 0%, transparent 65%)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.55)', letterSpacing: '.1em', marginBottom: 10 }}>AI · WEB3 · TRAVEL MARKETPLACE</div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 26, fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: 10, whiteSpace: 'pre-line' }}>
              {t(lang, 'hero_title')}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.65)', marginBottom: 22, maxWidth: 340 }}>
              {t(lang, 'hero_sub')}
            </div>
            <div style={{ display: 'flex', gap: 20 }}>
              {[['50k+','Experiences'],['190','Countries'],['4.8★','Avg Rating']].map(([val, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 20, fontWeight: 700, color: '#6EE7B7' }}>{val}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,.45)', marginTop: 2, letterSpacing: '.06em' }}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* City grid */}
      {showHero && (
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 12 }}>{t(lang, 'browse_by_city')}</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
            {CITIES.map(city => (
              <div key={city.name} onClick={() => setCityFilter(cityFilter === city.name ? null : city.name)}
                style={{ flexShrink: 0, background: cityFilter === city.name ? '#1E1B4B' : '#fff', border: `1px solid ${cityFilter === city.name ? '#1E1B4B' : '#E5E7EB'}`, borderRadius: 14, padding: '12px 16px', textAlign: 'center', cursor: 'pointer', minWidth: 90, transition: 'all .15s' }}>
                <div style={{ fontSize: 26, marginBottom: 4 }}>{city.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: cityFilter === city.name ? '#fff' : '#111827' }}>{city.name}</div>
                <div style={{ fontSize: 10, color: cityFilter === city.name ? 'rgba(255,255,255,.55)' : '#9CA3AF', marginTop: 2 }}>{city.count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>
          {cityFilter ? `${cityFilter}` : category !== 'All' ? category : t(lang, 'top_experiences')}
        </div>
        <div style={{ fontSize: 13, color: '#6B7280' }}>{filtered.length} {t(lang, 'found')}</div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9CA3AF' }}>
          <div style={{ fontSize: 48, marginBottom: 14 }}>🔍</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6, color: '#374151' }}>{t(lang, 'no_results')}</div>
          <div style={{ fontSize: 14 }}>{t(lang, 'try_different')}</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {filtered.map(exp => <ExpCard key={exp.id} exp={exp} />)}
        </div>
      )}
    </div>
  );
}
