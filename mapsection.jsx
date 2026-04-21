// mapsection.jsx — Leaflet interactive map

const { useEffect, useRef, useState } = React;

window.MapSection = function MapSection() {
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const [activeStatus, setActiveStatus] = useState('all');

  useEffect(() => {
    if (leafletMap.current) return;

    const map = L.map(mapRef.current, {
      center: [52.25, 5.3],
      zoom: 8,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    window.MAP_ROUTES.forEach(route => {
      const weight = route.status === 'open' ? 5 : 4;
      const opacity = route.status === 'open' ? 0.9 : route.status === 'progress' ? 0.75 : 0.5;
      const dashArray = route.status === 'planned' ? '8,6' : route.status === 'progress' ? '14,5' : null;

      const line = L.polyline(route.path, {
        color: route.color,
        weight,
        opacity,
        dashArray,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(map);

      const statusLabel = { open: 'Open', progress: 'In aanleg', planned: 'Gepland' }[route.status];
      line.bindTooltip(`
        <div style="font-family:'Outfit',sans-serif;font-size:13px;padding:2px 4px">
          <strong style="font-size:15px">F ${route.number}</strong><br/>
          <span style="color:#888">${statusLabel}</span>
        </div>
      `, { sticky: true, opacity: 1 });

      line._routeStatus = route.status;
      line._routeColor = route.color;
      line._originalOpacity = opacity;
    });

    leafletMap.current = map;
  }, []);

  useEffect(() => {
    if (!leafletMap.current) return;
    leafletMap.current.eachLayer(layer => {
      if (layer instanceof L.Polyline) {
        if (activeStatus === 'all' || layer._routeStatus === activeStatus) {
          layer.setStyle({ opacity: layer._originalOpacity });
        } else {
          layer.setStyle({ opacity: 0.08 });
        }
      }
    });
  }, [activeStatus]);

  const statusButtons = [
    { key: 'all', label: 'Alle routes' },
    { key: 'open', label: 'Open', dot: '#1e7c3e' },
    { key: 'progress', label: 'In aanleg', dot: '#c46800' },
    { key: 'planned', label: 'Gepland', dot: '#5a5a9a' },
  ];

  return (
    <section id="kaart" style={{ padding: '120px 0 0', background: '#fff' }}>
      <div style={{ padding: '0 clamp(24px, 5vw, 80px)', maxWidth: 1280, margin: '0 auto 40px' }}>
        <SectionHeader
          eyebrow="Interactieve kaart"
          title="Alle routes in beeld"
          subtitle="Een overzicht van gerealiseerde, in aanleg zijnde en geplande doorfietsroutes in heel Nederland. De kaartdata is placeholder — echte routes worden toegevoegd."
        />

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 0 }}>
          {statusButtons.map(btn => (
            <button key={btn.key} onClick={() => setActiveStatus(btn.key)} style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 10, border: '1.5px solid',
              borderColor: activeStatus === btn.key ? '#1a1a18' : '#e4e4e0',
              background: activeStatus === btn.key ? '#1a1a18' : '#fff',
              color: activeStatus === btn.key ? '#fff' : '#1a1a18',
              fontWeight: 600, fontSize: 14, cursor: 'pointer',
              fontFamily: "'Outfit', sans-serif",
              transition: 'all 0.15s',
            }}>
              {btn.dot && (
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: activeStatus === btn.key ? '#fff' : btn.dot, flexShrink: 0 }}/>
              )}
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div ref={mapRef} style={{
        height: 560, width: '100%',
        borderTop: '1px solid #e8e8e4',
      }} />

      {/* Legend */}
      <div style={{
        background: '#f7f7f5', borderTop: '1px solid #e8e8e4',
        padding: '20px clamp(24px, 5vw, 80px)',
        display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: 13, color: '#9a9a96', fontWeight: 500 }}>Legenda:</span>
        {[
          { color: '#1e7c3e', label: 'Open', style: 'solid' },
          { color: '#c46800', label: 'In aanleg', style: 'dashed' },
          { color: '#5a5a9a', label: 'Gepland', style: 'dotted' },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="32" height="10" viewBox="0 0 32 10">
              <line x1="0" y1="5" x2="32" y2="5"
                stroke={l.color} strokeWidth="3"
                strokeDasharray={l.style === 'dashed' ? '8,4' : l.style === 'dotted' ? '4,4' : null}
                strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#5a5a56' }}>{l.label}</span>
          </div>
        ))}
        <span style={{ fontSize: 12, color: '#b0b0ac', marginLeft: 'auto' }}>
          ⚠ Placeholder routedata — niet geschikt voor navigatie
        </span>
      </div>
    </section>
  );
};
