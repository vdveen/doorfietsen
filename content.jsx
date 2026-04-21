// content.jsx — Explainer + FAQ sections

const { useState } = React;

window.Explainer = function Explainer() {
  const features = [
    {
      letter: 'A',
      title: 'Direct van A naar B',
      desc: 'Een doorfietsroute kiest de kortste, meest directe verbinding — geen overbodige omwegen.',
      color: '#1a3594',
    },
    {
      letter: 'B',
      title: 'Gescheiden infrastructuur',
      desc: 'Fietsers rijden op een eigen rijbaan, volledig gescheiden van auto- en voetgangersverkeer.',
      color: '#1e7c3e',
    },
    {
      letter: 'C',
      title: 'Breed en comfortabel',
      desc: 'Minimaal 4 meter breed: genoeg ruimte om te inhalen en naast elkaar te rijden.',
      color: '#f07800',
    },
    {
      letter: 'D',
      title: 'Ongelijkvloerse kruisingen',
      desc: 'Waar mogelijk gaan fietsers over of onder wegen heen, zodat je nooit hoeft te wachten.',
      color: '#009de0',
    },
    {
      letter: 'E',
      title: 'Duidelijke bewegwijzering',
      desc: 'Herkenbare rode borden met het F-nummer leiden je de hele route door, van begin tot eind.',
      color: '#7b2d8c',
    },
  ];

  const colorExamples = [
    { number: '28',  colorKey: 'green' },
    { number: '201', colorKey: 'purple' },
    { number: '371', colorKey: 'magenta' },
    { number: '15',  colorKey: 'lime' },
    { number: '344', colorKey: 'brown' },
    { number: '205', colorKey: 'blue' },
    { number: '270', colorKey: 'tan' },
    { number: '340', colorKey: 'orange' },
    { number: '2',   colorKey: 'red' },
    { number: '199', colorKey: 'lightblue' },
  ];

  return (
    <section id="uitleg" style={{
      padding: '120px clamp(24px, 5vw, 80px)',
      background: '#fff',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Wat is een doorfietsroute?"
          title="Comfortabel fietsen tussen steden"
          subtitle="Een doorfietsroute is geen gewoon fietspad. Het is een hoogwaardige verbinding tussen steden en grote kernen — ontworpen voor dagelijks forensen op de fiets."
        />

        {/* Feature cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 20, marginBottom: 96,
        }}>
          {features.map(f => (
            <div key={f.letter} style={{
              background: '#f7f7f5', borderRadius: 16, padding: '28px 24px',
              border: '1px solid #e8e8e4',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(0,0,0,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: f.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 18, marginBottom: 16,
              }}>{f.letter}</div>
              <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8, color: '#1a1a18', lineHeight: 1.3 }}>{f.title}</h3>
              <p style={{ fontSize: 15, color: '#6b6b67', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* F-number color system */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center',
        }}>
          <div>
            <p style={{ fontWeight: 600, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>
              Het nummersysteem
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 20, color: '#1a1a18' }}>
              Elk F-nummer heeft zijn eigen kleur
            </h2>
            <p style={{ fontSize: 17, color: '#5a5a56', lineHeight: 1.7, marginBottom: 20 }}>
              Doorfietsroutes krijgen een uniek nationaal nummer (F1 t/m F999) in één van tien vaste kleuren.
              Hetzelfde nummer kan in meerdere provincies voorkomen — net als A-wegen, maar dan voor fietsers.
            </p>
            <p style={{ fontSize: 17, color: '#5a5a56', lineHeight: 1.7 }}>
              De kleur maakt het makkelijk om routes te herkennen op borden en kaarten. De tien kleuren zijn vastgelegd
              in de landelijke nummersystematiek voor doorfietsroutes.
            </p>
          </div>
          <div>
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 10,
              padding: '32px', background: '#f7f7f5', borderRadius: 20,
              border: '1px solid #e8e8e4',
            }}>
              {colorExamples.map(c => (
                <FBadge key={c.number} number={c.number} colorKey={c.colorKey} size="lg" />
              ))}
            </div>
            <p style={{ fontSize: 13, color: '#9a9a96', marginTop: 12, textAlign: 'center' }}>
              De 10 officiële doorfietsroutekleuren
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────
window.FAQ = function FAQ() {
  const [open, setOpen] = useState(null);

  const items = [
    {
      q: 'Wat is het verschil tussen een doorfietsroute en een gewoon fietspad?',
      a: 'Een doorfietsroute is een hogere categorie dan een gewoon fietspad. De infrastructuur is breder, het oppervlak is glad, er zijn nauwelijks stops en de bewegwijzering is consistent over de gehele route. Ze zijn ontworpen voor snelheidsfietsers en e-bikers die dagelijks pendelen.'
    },
    {
      q: 'Hoe worden doorfietsroutes genummerd?',
      a: 'Elk doorfietsroutenummer begint met een "F" gevolgd door een getal (bijv. F28 of F199). Het F-nummer komt zoveel mogelijk overeen met de A-weg of N-weg die dezelfde plaatsen verbindt. Eenzelfde nummer kan in meerdere provincies voorkomen.'
    },
    {
      q: 'Welke kleuren worden er gebruikt?',
      a: 'Er zijn tien officiële kleuren vastgesteld: groen, paars, magenta, limoen, bruin, blauw, zand, oranje, rood en lichtblauw. De kleur van een route wordt bepaald bij de toewijzing van het nummer en is bedoeld om routes visueel van elkaar te onderscheiden.'
    },
    {
      q: 'Hoeveel doorfietsroutes zijn er al open?',
      a: 'De uitrol is per provincie sterk verschillend. Noord-Holland en Utrecht lopen voor; in Zeeland en Groningen zijn nog maar enkele routes gerealiseerd. Op deze website wordt de status van elke route bijgehouden: open, in aanleg of gepland.'
    },
    {
      q: 'Is dit een officiële overheidswebsite?',
      a: "Nee, Doorfietsen.nl is een onafhankelijk initiatief. De gegevens zijn gebaseerd op openbare informatie van provincies en vervoerregio's. Voor officiële informatie verwijzen we naar de provinciale websites die we per route vermelden."
    },
    {
      q: 'Kan ik een route toevoegen of corrigeren?',
      a: 'Ja! Stuur een bericht via het contactformulier (volgt binnenkort) of draag bij via GitHub. We stellen correcties op prijs — de data is uitdrukkelijk een best-effort overzicht.'
    },
  ];

  return (
    <section id="faq" style={{
      padding: '120px clamp(24px, 5vw, 80px)',
      background: '#f7f7f5',
    }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionHeader eyebrow="Vragen" title="Veelgestelde vragen" center />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items.map((item, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: 14,
              border: '1px solid #e8e8e4',
              overflow: 'hidden',
              transition: 'box-shadow 0.2s',
              boxShadow: open === i ? '0 4px 20px rgba(0,0,0,0.07)' : 'none',
            }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: '100%', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between', padding: '22px 28px',
                background: 'none', border: 'none', cursor: 'pointer',
                textAlign: 'left', gap: 16,
              }}>
                <span style={{ fontWeight: 600, fontSize: 17, color: '#1a1a18', lineHeight: 1.4 }}>{item.q}</span>
                <span style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: open === i ? '#1a1a18' : '#f0f0ee',
                  color: open === i ? '#fff' : '#1a1a18',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 400, flexShrink: 0,
                  transition: 'all 0.2s', transform: open === i ? 'rotate(45deg)' : 'none',
                }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding: '0 28px 24px', fontSize: 16, color: '#5a5a56', lineHeight: 1.7 }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
