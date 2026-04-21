// shared.jsx — FBadge, StatusPill, Nav, Footer, SectionHeader

const { useState, useEffect } = React;

// ─── F-Route Badge ───────────────────────────────────────────────────────────
window.FBadge = function FBadge({ number, colorKey, size = 'md', style = {} }) {
  const colors = window.ROUTE_COLORS;
  const colorDef = colors[colorKey] || { hex: '#1a3594' };
  const sizes = {
    xs: { fontSize: 13, padding: '3px 8px', borderRadius: 6, fontWeight: 700 },
    sm: { fontSize: 15, padding: '4px 10px', borderRadius: 7, fontWeight: 700 },
    md: { fontSize: 18, padding: '6px 14px', borderRadius: 9, fontWeight: 700 },
    lg: { fontSize: 26, padding: '10px 20px', borderRadius: 12, fontWeight: 800 },
    xl: { fontSize: 38, padding: '14px 28px', borderRadius: 16, fontWeight: 800 },
  };
  const s = sizes[size] || sizes.md;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: colorDef.hex, color: '#fff',
      fontSize: s.fontSize, padding: s.padding, borderRadius: s.borderRadius,
      fontWeight: s.fontWeight, fontFamily: "'Outfit', sans-serif",
      letterSpacing: '-0.01em', lineHeight: 1, whiteSpace: 'nowrap',
      userSelect: 'none', ...style
    }}>
      F {number}
    </span>
  );
};

// ─── Status Pill ─────────────────────────────────────────────────────────────
window.StatusPill = function StatusPill({ status }) {
  const map = {
    open:     { label: 'Open', bg: '#e8f7ee', color: '#1e7c3e' },
    progress: { label: 'In aanleg', bg: '#fff4e0', color: '#c46800' },
    planned:  { label: 'Gepland', bg: '#f0f0f8', color: '#5a5a9a' },
  };
  const s = map[status] || map.planned;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: s.bg, color: s.color, fontWeight: 600,
      fontSize: 12, padding: '3px 10px', borderRadius: 20,
      letterSpacing: '0.01em', whiteSpace: 'nowrap',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: s.color, display: 'inline-block', flexShrink: 0
      }} />
      {s.label}
    </span>
  );
};

// ─── Section Header ───────────────────────────────────────────────────────────
window.SectionHeader = function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', marginBottom: 56 }}>
      {eyebrow && (
        <p style={{
          fontWeight: 600, fontSize: 13, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12
        }}>{eyebrow}</p>
      )}
      <h2 style={{
        fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800,
        lineHeight: 1.1, letterSpacing: '-0.03em', color: '#1a1a18',
        marginBottom: subtitle ? 16 : 0
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          fontSize: 18, color: '#5a5a56', lineHeight: 1.6,
          maxWidth: center ? 600 : 560, margin: center ? '0 auto' : 0
        }}>{subtitle}</p>
      )}
    </div>
  );
};

// ─── Nav ─────────────────────────────────────────────────────────────────────
window.Nav = function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Wat is het?', href: '#uitleg' },
    { label: 'Kaart', href: '#kaart' },
    { label: 'Routes', href: '#routes' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(247,247,245,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #e4e4e0' : '1px solid transparent',
      transition: 'all 0.3s ease',
      padding: '0 clamp(24px, 5vw, 80px)',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68,
      }}>
        {/* Logo / Wordmark */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <div style={{
            background: '#1a1a18', color: '#fff', fontWeight: 800,
            fontSize: 15, padding: '6px 12px', borderRadius: 8,
            letterSpacing: '-0.02em', fontFamily: "'Outfit', sans-serif"
          }}>
            <span style={{ color: 'var(--accent)' }}>Door</span>fietsen
          </div>
        </a>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} style={{
              textDecoration: 'none', color: '#1a1a18', fontWeight: 500,
              fontSize: 15, padding: '8px 14px', borderRadius: 8,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.target.style.background = '#ededeb'}
              onMouseLeave={e => e.target.style.background = 'transparent'}
            >{l.label}</a>
          ))}
          <a href="#kaart" style={{
            textDecoration: 'none', background: '#1a1a18', color: '#fff',
            fontWeight: 600, fontSize: 15, padding: '9px 20px', borderRadius: 10,
            marginLeft: 8, transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.target.style.background = '#333'}
            onMouseLeave={e => e.target.style.background = '#1a1a18'}
          >Bekijk de kaart →</a>
        </div>
      </div>
    </nav>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
window.SiteFooter = function SiteFooter() {
  return (
    <footer style={{
      background: '#1a1a18', color: '#fff',
      padding: '64px clamp(24px, 5vw, 80px) 40px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{
              background: '#fff', color: '#1a1a18', fontWeight: 800,
              fontSize: 15, padding: '6px 12px', borderRadius: 8,
              letterSpacing: '-0.02em', display: 'inline-block', marginBottom: 16
            }}>
              <span style={{ color: 'var(--accent)' }}>Door</span>fietsen
            </div>
            <p style={{ color: '#9a9a96', fontSize: 15, maxWidth: 280, lineHeight: 1.6 }}>
              Het nationale overzicht van alle doorfietsroutes in Nederland.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
            {[
              { title: 'Navigatie', links: ['Wat is het?', 'Interactieve kaart', 'Routes per provincie', 'FAQ'] },
              { title: 'Provinciaal', links: ['Noord-Holland', 'Zuid-Holland', 'Utrecht', 'Alle provincies →'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontWeight: 600, fontSize: 13, color: '#666', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</p>
                {col.links.map(l => (
                  <p key={l} style={{ color: '#bbb', fontSize: 15, marginBottom: 10, cursor: 'pointer' }}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid #2a2a28', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#5a5a56', fontSize: 14 }}>© 2025 Doorfietsen.nl — Niet-officieel overzicht</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {Object.entries(window.ROUTE_COLORS).map(([k, c]) => (
              <div key={k} style={{ width: 12, height: 12, borderRadius: 3, background: c.hex }} title={c.label} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
