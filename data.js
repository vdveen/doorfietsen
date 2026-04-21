// Doorfietsen.nl — Route data & color system

window.ROUTE_COLORS = {
  green:     { hex: '#1e7c3e', label: 'Groen' },
  purple:    { hex: '#7b2d8c', label: 'Paars' },
  magenta:   { hex: '#e5007d', label: 'Magenta' },
  lime:      { hex: '#80b800', label: 'Limoen' },
  brown:     { hex: '#7a4520', label: 'Bruin' },
  blue:      { hex: '#1a3594', label: 'Blauw' },
  tan:       { hex: '#b5956d', label: 'Zand' },
  orange:    { hex: '#f07800', label: 'Oranje' },
  red:       { hex: '#8c1c2c', label: 'Rood' },
  lightblue: { hex: '#00a0e0', label: 'Lichtblauw' },
};

window.PROVINCES = [
  {
    name: 'Noord-Holland', slug: 'noord-holland', url: 'https://www.verkeersonderneming.nl/doorfietsroutes',
    routes: [
      { number: '2',   color: 'green',     name: 'Amsterdam – Zaandam',        length: 14, status: 'open' },
      { number: '15',  color: 'lime',      name: 'Amsterdam – Haarlem',        length: 28, status: 'open' },
      { number: '28',  color: 'blue',      name: 'Amsterdam – Purmerend',      length: 19, status: 'progress' },
      { number: '73',  color: 'red',       name: 'Alkmaar – Heerhugowaard',    length: 12, status: 'open' },
      { number: '201', color: 'purple',    name: 'Den Helder – Alkmaar',       length: 52, status: 'planned' },
      { number: '371', color: 'magenta',   name: 'Haarlem – Schiphol',         length: 18, status: 'progress' },
    ]
  },
  {
    name: 'Zuid-Holland', slug: 'zuid-holland', url: 'https://www.metropoolregio.nl/doorfietsroutes',
    routes: [
      { number: '3',   color: 'orange',    name: 'Rotterdam – Den Haag',       length: 24, status: 'open' },
      { number: '40',  color: 'blue',      name: 'Dordrecht – Rotterdam',      length: 22, status: 'open' },
      { number: '199', color: 'lightblue', name: 'Leiden – Den Haag',          length: 17, status: 'progress' },
      { number: '270', color: 'tan',       name: 'Delft – Rotterdam',          length: 14, status: 'open' },
      { number: '325', color: 'magenta',   name: 'Gouda – Rotterdam',          length: 26, status: 'planned' },
      { number: '344', color: 'brown',     name: 'Den Haag – Zoetermeer',      length: 11, status: 'progress' },
    ]
  },
  {
    name: 'Utrecht', slug: 'utrecht', url: 'https://www.u-ned.nl/doorfietsroutes',
    routes: [
      { number: '7',   color: 'green',     name: 'Utrecht – Amersfoort',       length: 21, status: 'open' },
      { number: '21',  color: 'purple',    name: 'Utrecht – Nieuwegein',       length: 9,  status: 'open' },
      { number: '205', color: 'blue',      name: 'Utrecht – Woerden',          length: 24, status: 'progress' },
      { number: '340', color: 'orange',    name: 'Amersfoort – Hilversum',     length: 18, status: 'planned' },
    ]
  },
  {
    name: 'Gelderland', slug: 'gelderland', url: 'https://www.gelderland.nl/doorfietsroutes',
    routes: [
      { number: '73',  color: 'red',       name: 'Nijmegen – Cuijk',           length: 23, status: 'open' },
      { number: '15',  color: 'lime',      name: 'Arnhem – Velp',              length: 11, status: 'open' },
      { number: '325', color: 'purple',    name: 'Nijmegen – Wijchen',         length: 13, status: 'progress' },
      { number: '28',  color: 'blue',      name: 'Ede – Wageningen',           length: 16, status: 'planned' },
    ]
  },
  {
    name: 'Noord-Brabant', slug: 'noord-brabant', url: 'https://www.brabant.nl/doorfietsroutes',
    routes: [
      { number: '58',  color: 'orange',    name: "Eindhoven – 's-Hertogenbosch", length: 30, status: 'open' },
      { number: '2',   color: 'magenta',   name: 'Tilburg – Breda',            length: 26, status: 'progress' },
      { number: '67',  color: 'green',     name: 'Eindhoven – Helmond',        length: 17, status: 'open' },
      { number: '270', color: 'tan',       name: "Breda – 's-Hertogenbosch",   length: 34, status: 'planned' },
    ]
  },
  {
    name: 'Limburg', slug: 'limburg', url: 'https://www.provincielimburg.nl/doorfietsroutes',
    routes: [
      { number: '2',   color: 'red',       name: 'Maastricht – Sittard',       length: 27, status: 'open' },
      { number: '73',  color: 'blue',      name: 'Venlo – Roermond',           length: 32, status: 'progress' },
      { number: '76',  color: 'lime',      name: 'Heerlen – Kerkrade',         length: 14, status: 'open' },
      { number: '275', color: 'purple',    name: 'Maastricht – Valkenburg',    length: 19, status: 'planned' },
    ]
  },
  {
    name: 'Overijssel', slug: 'overijssel', url: 'https://www.overijssel.nl/doorfietsroutes',
    routes: [
      { number: '35',  color: 'brown',     name: 'Enschede – Hengelo',         length: 10, status: 'open' },
      { number: '37',  color: 'orange',    name: 'Zwolle – Deventer',          length: 30, status: 'progress' },
      { number: '28',  color: 'green',     name: 'Zwolle – Kampen',            length: 12, status: 'planned' },
    ]
  },
  {
    name: 'Groningen', slug: 'groningen', url: 'https://www.groningen.nl/doorfietsroutes',
    routes: [
      { number: '7',   color: 'lightblue', name: 'Groningen – Hoogezand',      length: 18, status: 'open' },
      { number: '34',  color: 'purple',    name: 'Groningen – Winschoten',     length: 38, status: 'planned' },
    ]
  },
  {
    name: 'Friesland', slug: 'friesland', url: 'https://www.fryslan.frl/doorfietsroutes',
    routes: [
      { number: '31',  color: 'blue',      name: 'Leeuwarden – Drachten',      length: 28, status: 'progress' },
      { number: '32',  color: 'lime',      name: 'Leeuwarden – Sneek',         length: 22, status: 'planned' },
    ]
  },
  {
    name: 'Drenthe', slug: 'drenthe', url: 'https://www.drenthe.nl/doorfietsroutes',
    routes: [
      { number: '28',  color: 'brown',     name: 'Assen – Emmen',              length: 35, status: 'progress' },
      { number: '37',  color: 'green',     name: 'Hoogeveen – Meppel',         length: 20, status: 'planned' },
    ]
  },
  {
    name: 'Flevoland', slug: 'flevoland', url: 'https://www.flevoland.nl/doorfietsroutes',
    routes: [
      { number: '6',   color: 'lightblue', name: 'Almere – Lelystad',          length: 25, status: 'open' },
      { number: '302', color: 'orange',    name: 'Almere – Amsterdam (via Muiden)', length: 32, status: 'progress' },
    ]
  },
  {
    name: 'Zeeland', slug: 'zeeland', url: 'https://www.zeeland.nl/doorfietsroutes',
    routes: [
      { number: '58',  color: 'red',       name: 'Middelburg – Goes',          length: 21, status: 'progress' },
      { number: '270', color: 'tan',       name: 'Terneuzen – Hulst',          length: 29, status: 'planned' },
    ]
  },
];

// Placeholder polylines for Leaflet map (approximate NL coordinates)
window.MAP_ROUTES = [
  { number: '3',  color: '#f07800', status: 'open',     path: [[51.92, 4.48],[52.02, 4.32],[52.08, 4.27]] },
  { number: '15', color: '#80b800', status: 'open',     path: [[52.37, 4.90],[52.38, 4.65],[52.38, 4.64]] },
  { number: '2',  color: '#e5007d', status: 'open',     path: [[52.37, 4.90],[52.44, 4.84],[52.47, 4.82]] },
  { number: '7',  color: '#1e7c3e', status: 'open',     path: [[52.09, 5.12],[52.15, 5.28],[52.18, 5.38],[52.23, 5.39]] },
  { number: '73', color: '#8c1c2c', status: 'open',     path: [[51.85, 5.87],[51.83, 5.78],[51.82, 5.73]] },
  { number: '6',  color: '#00a0e0', status: 'open',     path: [[52.38, 5.22],[52.50, 5.36],[52.52, 5.47]] },
  { number: '28', color: '#1a3594', status: 'progress', path: [[52.37, 4.90],[52.46, 4.94],[52.50, 4.97],[52.52, 5.00]] },
  { number: '58', color: '#f07800', status: 'progress', path: [[51.44, 5.48],[51.54, 5.30],[51.61, 5.20],[51.70, 5.19]] },
  { number: '37', color: '#f07800', status: 'progress', path: [[52.51, 6.10],[52.37, 6.16],[52.26, 6.22]] },
  { number: '199',color: '#00a0e0', status: 'progress', path: [[52.16, 4.50],[52.14, 4.33],[52.08, 4.27]] },
  { number: '201',color: '#7b2d8c', status: 'planned',  path: [[52.95, 4.76],[52.80, 4.80],[52.65, 4.77],[52.63, 4.74]] },
  { number: '34', color: '#7b2d8c', status: 'planned',  path: [[53.21, 6.57],[53.17, 6.78],[53.10, 6.95]] },
  { number: '275',color: '#7b2d8c', status: 'planned',  path: [[50.85, 5.69],[50.87, 5.79],[50.88, 5.82]] },
];
