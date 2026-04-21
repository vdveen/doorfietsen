// hero.jsx — animated metro-map schematic

const { useState, useEffect, useRef } = React;

// Routes fan out from a central hub in 6 directions.
// Coordinates use a 0-100 viewBox; HTML badges overlay using percentages.
const ROUTES = [
  { f: '23',  color: '#1a3594', pts: [[50,50],[68,40],[92,40]],        badge: [80, 40] },
  { f: '240', color: '#80b800', pts: [[50,50],[50,30],[60,16],[74,16]], badge: [65, 16] },
  { f: '506', color: '#e5007d', pts: [[50,50],[66,64],[88,76]],         badge: [77, 70] },
  { f: '7',   color: '#00a0e0', pts: [[50,50],[32,62],[14,80]],         badge: [23, 71] },
  { f: '194', color: '#f07800', pts: [[50,50],[28,50],[8,40]],          badge: [18, 50] },
  { f: '307', color: '#7b2d8c', pts: [[50,50],[36,30],[22,20]],         badge: [29, 25] },
];

const HUB = [50, 50];
const DRAW_DURATION = 1.1; // seconds per line
const STAGGER = 0.28;      // delay between lines
const HUB_POP = 0.4;       // hub pop-in duration

// Build an SVG path string with rounded corners (quadratic fillets at each bend)
function buildPath(pts, radius = 3.5) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const d1x = cx - px, d1y = cy - py;
    const d2x = nx - cx, d2y = ny - cy;
    const len1 = Math.hypot(d1x, d1y);
    const len2 = Math.hypot(d2x, d2y);
    const r = Math.min(radius, len1 / 2, len2 / 2);
    const ax = cx - (d1x / len1) * r;
    const ay = cy - (d1y / len1) * r;
    const bx = cx + (d2x / len2) * r;
    const by = cy + (d2y / len2) * r;
    d += ` L ${ax.toFixed(2)} ${ay.toFixed(2)}`;
    d += ` Q ${cx} ${cy} ${bx.toFixed(2)} ${by.toFixed(2)}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  d += ` L ${lx} ${ly}`;
  return d;
}

function HeroSchematic() {
  const [started, setStarted] = useState(false);
  const [key, setKey] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 250);
    return () => clearTimeout(t);
  }, [key]);

  const replay = () => {
    setStarted(false);
    setKey(k => k + 1);
  };

  return (
    <div ref={containerRef} style={{
      position: 'relative', width: '100%', maxWidth: 560,
      aspectRatio: '1 / 1', margin: '0 auto',
      userSelect: 'none',
    }} key={key}>
      {/* Soft background */}
      <div style={{
        position: 'absolute', inset: '8%',
        background: 'radial-gradient(circle at 50% 50%, rgba(0,157,224,0.05), transparent 70%)',
        borderRadius: '50%',
      }}/>

      <svg viewBox="0 0 100 100" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        overflow: 'visible',
      }}>
        {/* Routes */}
        {ROUTES.map((r, i) => {
          const lineDelay = HUB_POP + i * STAGGER;
          const d = buildPath(r.pts);
          const [ex, ey] = r.pts[r.pts.length - 1];
          return (
            <g key={`${key}-${r.f}`}>
              <path
                d={d}
                stroke={r.color}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                pathLength="1"
                style={started ? {
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  animation: `drawLine ${DRAW_DURATION}s cubic-bezier(0.65, 0, 0.35, 1) forwards`,
                  animationDelay: `${lineDelay}s`,
                } : {
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                }}
              />
              {/* End stop */}
              <g style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
                opacity: 0,
                animation: started ? `popStop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards` : 'none',
                animationDelay: `${lineDelay + DRAW_DURATION - 0.05}s`,
              }}>
                <circle cx={ex} cy={ey} r="1.6" fill="#fff" stroke="#1a1a18" strokeWidth="0.9"/>
              </g>
            </g>
          );
        })}

        {/* Hub (center, popped in first) */}
        <g style={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          opacity: 0,
          animation: started ? `popStop ${HUB_POP}s cubic-bezier(0.34, 1.56, 0.64, 1) forwards` : 'none',
        }}>
          <circle cx={HUB[0]} cy={HUB[1]} r="2.1" fill="#fff" stroke="#1a1a18" strokeWidth="1.0"/>
        </g>
      </svg>

      {/* HTML badge overlay (positioned in % to match viewBox) */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {ROUTES.map((r, i) => {
          const lineDelay = HUB_POP + i * STAGGER;
          const appear = lineDelay + DRAW_DURATION - 0.1;
          const [bx, by] = r.badge;
          return (
            <div
              key={`${key}-badge-${r.f}`}
              style={{
                position: 'absolute',
                left: `${bx}%`, top: `${by}%`,
                transform: 'translate(-50%, -50%)',
                opacity: 0,
                animation: started ? `popBadge 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards` : 'none',
                animationDelay: `${appear}s`,
                filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))',
              }}
            >
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: r.color, color: '#fff',
                fontSize: 15, padding: '4px 10px', borderRadius: 7,
                fontWeight: 700, fontFamily: "'Outfit', sans-serif",
                letterSpacing: '-0.01em', lineHeight: 1, whiteSpace: 'nowrap',
                border: '1.5px solid #fff',
              }}>
                F {r.f}
              </span>
            </div>
          );
        })}
      </div>

      {/* Replay button — appears after full animation */}
      <button
        onClick={replay}
        style={{
          position: 'absolute', bottom: 4, right: 4,
          background: '#fff', border: '1.5px solid #e4e4e0',
          borderRadius: 999, padding: '6px 12px',
          fontSize: 12, fontWeight: 600, color: '#5a5a56',
          fontFamily: "'Outfit', sans-serif", cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6,
          opacity: 0,
          animation: started ? `fadeIn 0.5s ease-out forwards` : 'none',
          animationDelay: `${HUB_POP + ROUTES.length * STAGGER + DRAW_DURATION + 0.1}s`,
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#1a1a18'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#1a1a18'; }}
        onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#5a5a56'; e.currentTarget.style.borderColor = '#e4e4e0'; }}
      >
        ↻ Speel opnieuw
      </button>

      {/* Keyframes */}
      <style>{`
        @keyframes drawLine {
          to { stroke-dashoffset: 0; }
        }
        @keyframes popStop {
          0%   { opacity: 0; transform: scale(0); }
          60%  { opacity: 1; transform: scale(1.25); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes popBadge {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
          60%  { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
          100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

window.Hero = function Hero() {
  return (
    <section style={{
      minHeight: '100vh', display:'flex', alignItems:'center',
      padding: '120px clamp(24px, 5vw, 80px) 80px',
      background: '#f7f7f5', position:'relative', overflow:'hidden',
    }}>
      {/* Background texture: subtle grid of dots */}
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.035, pointerEvents:'none' }}>
        <defs>
          <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="#1a1a18"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)"/>
      </svg>

      <div className="hero-grid" style={{ maxWidth:1280, margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }}>
        {/* Left: copy */}
        <div>
          <h1 style={{
            fontSize:'clamp(44px, 5.5vw, 78px)', fontWeight:900,
            lineHeight:1.02, letterSpacing:'-0.04em', color:'#1a1a18',
            marginBottom:24, textWrap:'balance',
          }}>
            Van deur tot deur,<br/>
            <span style={{ color:'var(--accent)' }}>op de fiets.</span>
          </h1>

          <p style={{
            fontSize:'clamp(16px, 1.6vw, 20px)', color:'#5a5a56',
            lineHeight:1.65, maxWidth:480, marginBottom:40,
          }}>
            Doorfietsroutes zijn comfortabele, veilige fietspaden die steden en
            kernen met elkaar verbinden. Vind alle F-routes in Nederland
            op één plek: per provincie, per status, op de kaart.
          </p>

          <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
            <a href="#kaart" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'#1a1a18', color:'#fff', textDecoration:'none',
              fontWeight:700, fontSize:16, padding:'14px 28px', borderRadius:12,
              transition:'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='#333'}
              onMouseLeave={e => e.currentTarget.style.background='#1a1a18'}
            >
              Bekijk de kaart
              <span style={{ fontSize:20 }}>→</span>
            </a>
            <a href="#routes" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'transparent', color:'#1a1a18', textDecoration:'none',
              fontWeight:600, fontSize:16, padding:'14px 28px', borderRadius:12,
              border:'2px solid #e4e4e0', transition:'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background='#1a1a18'; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor='#1a1a18'; }}
              onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#1a1a18'; e.currentTarget.style.borderColor='#e4e4e0'; }}
            >
              Alle routes per provincie
            </a>
          </div>
        </div>

        {/* Right: animated metro schematic */}
        <div className="hero-schematic" style={{ position:'relative' }}>
          <HeroSchematic />
        </div>
      </div>
    </section>
  );
};
