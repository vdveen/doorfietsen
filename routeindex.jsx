// routeindex.jsx — Province route index

const { useState } = React;

window.RouteIndex = function RouteIndex() {
  const [openProvince, setOpenProvince] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const provinces = window.PROVINCES;

  const statusFilters = [
    { key: 'all', label: 'Alle' },
    { key: 'open', label: 'Open' },
    { key: 'progress', label: 'In aanleg' },
    { key: 'planned', label: 'Gepland' },
  ];

  const getRouteCount = (province, status) => {
    if (status === 'all') return province.routes.length;
    return province.routes.filter(r => r.status === status).length;
  };

  return (
    <section id="routes" style={{
      padding: '120px clamp(24px, 5vw, 80px)',
      background: '#f7f7f5',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 56 }}>
          <SectionHeader
            eyebrow="Routeindex"
            title="Alle routes per provincie"
            subtitle="Klik op een provincie om de doorfietsroutes te bekijken."
          />
          {/* Status filter */}
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            {statusFilters.map(f => (
              <button key={f.key} onClick={() => setFilterStatus(f.key)} style={{
                padding: '8px 16px', borderRadius: 8, border: '1.5px solid',
                borderColor: filterStatus === f.key ? '#1a1a18' : '#e0e0dc',
                background: filterStatus === f.key ? '#1a1a18' : '#fff',
                color: filterStatus === f.key ? '#fff' : '#5a5a56',
                fontWeight: 600, fontSize: 14, cursor: 'pointer',
                fontFamily: "'Outfit', sans-serif", transition: 'all 0.15s',
              }}>{f.label}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
          {provinces.map((prov, idx) => {
            const visible = filterStatus === 'all'
              ? prov.routes
              : prov.routes.filter(r => r.status === filterStatus);
            const isOpen = openProvince === idx;

            return (
              <div key={prov.slug} style={{
                background: '#fff', borderRadius: 18,
                border: '1.5px solid', borderColor: isOpen ? '#1a1a18' : '#e8e8e4',
                overflow: 'hidden', transition: 'all 0.2s',
                boxShadow: isOpen ? '0 8px 32px rgba(0,0,0,0.10)' : '0 1px 4px rgba(0,0,0,0.05)',
              }}>
                {/* Province header */}
                <button onClick={() => setOpenProvince(isOpen ? null : idx)} style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '20px 24px',
                  background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                  fontFamily: "'Outfit', sans-serif",
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#1a1a18' }}>{prov.name}</div>
                    <div style={{
                      fontSize: 13, fontWeight: 600, color: '#9a9a96',
                      background: '#f0f0ee', padding: '2px 9px', borderRadius: 20,
                    }}>{getRouteCount(prov, filterStatus)} route{getRouteCount(prov, filterStatus) !== 1 ? 's' : ''}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {/* Color dots preview */}
                    <div style={{ display: 'flex', gap: 3 }}>
                      {prov.routes.slice(0, 5).map((r, ri) => (
                        <div key={ri} style={{
                          width: 10, height: 10, borderRadius: 3,
                          background: window.ROUTE_COLORS[r.color]?.hex || '#ccc',
                        }}/>
                      ))}
                    </div>
                    <span style={{
                      fontSize: 20, color: '#9a9a96',
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s', display: 'block',
                    }}>⌄</span>
                  </div>
                </button>

                {/* Route list */}
                {isOpen && (
                  <div style={{ borderTop: '1px solid #f0f0ee' }}>
                    {visible.length === 0 ? (
                      <p style={{ padding: '20px 24px', color: '#9a9a96', fontSize: 15 }}>
                        Geen routes met deze status.
                      </p>
                    ) : (
                      <>
                        {visible.map((route, ri) => (
                          <div key={ri} style={{
                            display: 'flex', alignItems: 'center', gap: 14,
                            padding: '14px 24px',
                            borderBottom: ri < visible.length - 1 ? '1px solid #f5f5f3' : 'none',
                            transition: 'background 0.15s',
                          }}
                            onMouseEnter={e => e.currentTarget.style.background = '#fafaf8'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <FBadge number={route.number} colorKey={route.color} size="sm" />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{
                                fontWeight: 600, fontSize: 15, color: '#1a1a18',
                                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                              }}>{route.name}</div>
                              <div style={{ fontSize: 13, color: '#9a9a96' }}>{route.length} km</div>
                            </div>
                            <StatusPill status={route.status} />
                          </div>
                        ))}
                        {/* Link to province page */}
                        <div style={{ padding: '14px 24px', borderTop: '1px solid #f0f0ee' }}>
                          <a href={prov.url} target="_blank" rel="noopener noreferrer" style={{
                            fontSize: 13, fontWeight: 600, color: 'var(--accent)',
                            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4,
                          }}
                            onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                            onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                          >
                            Naar de provinciale website →
                          </a>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
