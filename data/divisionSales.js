// Sales landing-page content for the five business pages (views/division.ejs).
// Keyed by URL slug: /business/<slug>.
//
// Only facts already on the site or confirmed by the division heads go here.
// Anything still missing is listed in `todo` for each division. Those notes
// are never shown on the page; they are a checklist for whoever maintains this.
//
// Images named stock-*.jpg are Unsplash photos (free under the Unsplash License),
// used until real Essar photos of those products are available.
//
// quoteKey links the page's enquiry form to data/quoteRouting.js.
// Product `key`s let a product card pre-select itself in the enquiry form.

module.exports = {
  'architectural-glass': {
    quoteKey: 'architectural-glass',
    division: 'architectural',
    cta: 'Get a glass quotation',
    ctaSub: 'Share your drawings, sizes or a photo. We will match the glass, the finish and the price.',
    supply: {
      headline: 'Processed and specialty glass, supplied and installed to spec.',
      body: 'We process, supply and install architectural glass for homes, commercial buildings and public infrastructure, from a single partition to a glass bridge between two towers.',
      points: [
        'Toughened, laminated and back-painted glass, processed to size',
        'Glass railings and balustrades for balconies, staircases and terraces',
        'Designer mirrors and decorative glass for interiors and retail',
        'Fire rated and radiation shield glass, specified to code',
        'Glass bricks, pillars and modular glass systems',
        'Signature structures: glass floors, bridges and skywalks',
      ],
    },
    products: [
      { key: 'toughened', title: 'Toughened glass', desc: 'Heat-strengthened safety glass for windows, doors, partitions, shower enclosures and facades.', img: '/img/content/stock-toughened-glass-shower.jpg' },
      { key: 'laminated', title: 'Laminated glass', desc: 'Bonded safety glass that holds together when cracked. Used for floors, skylights and railings at height.', img: '/img/content/bridge-lookup.png' },
      { key: 'back-painted', title: 'Back-painted glass', desc: 'Opaque coloured glass for wall cladding and partitions, as used across nine Mumbai Metro stations.', img: '/img/projects/mumbai-metro-stations/mumbai-metro-stations-kashigaon-01.webp' },
      { key: 'railings', title: 'Glass railings', desc: 'Framed, semi-frameless and spigot-mounted systems for balconies, staircases and terraces.', img: '/img/content/stock-glass-railing.jpg' },
      { key: 'mirror', title: 'Designer mirror & decorative glass', desc: 'Decorative mirror and processed glass for interiors, lounges and retail.', img: '/img/content/mirror-lounge.png' },
      { key: 'fire-radiation', title: 'Fire rated & radiation shield', desc: 'Certified fire rated and radiation shielding glass, for hospitals, labs and code-driven spaces.', img: '/img/content/fire-glass.jpg' },
      { key: 'modular', title: 'Glass bricks & modular systems', desc: 'Glass bricks, pillars and modular system glass for partitions and displays.', img: '/img/content/stock-glass-bricks.jpg' },
      { key: 'structural', title: 'Glass floors, bridges & skywalks', desc: 'Engineered structural glass for builds others won’t attempt.', img: '/img/content/meril-glass-bridge.png' },
    ],
    industries: [
      { title: 'Homes & bungalows', desc: 'Windows, railings, shower and interior glass.' },
      { title: 'Builders & developers', desc: 'Facade and interior glass for residential and commercial projects.' },
      { title: 'Offices & commercial', desc: 'Partitions, facades and feature walls.' },
      { title: 'Public infrastructure', desc: 'Metro stations, skywalks and civic buildings.' },
      { title: 'Healthcare & pharma', desc: 'Radiation shield glass and clean, durable surfaces.' },
      { title: 'Schools & institutions', desc: 'Safe, durable glazing and facades.' },
      { title: 'Retail & hospitality', desc: 'Decorative mirror, display and feature glass.' },
      { title: 'Religious & tourist sites', desc: 'Skywalks and viewing structures, like the Jivdani skywalk.' },
    ],
    specs: {
      headline: 'Standard specifications',
      rows: [
        ['Glass types', 'Toughened, laminated, back-painted, mirror and decorative, fire rated, radiation shield, glass bricks'],
        ['Railings: standard glass', '12 mm toughened glass'],
        ['Railings: at height', 'Toughened laminated glass with a handrail'],
        ['Railing hardware', 'SS 304 stainless steel'],
      ],
      note: 'Thickness, size and finish are specified for each project. Share your drawings and we will confirm the right specification.',
    },
    gallery: [
      { src: '/img/projects/mumbai-metro-stations/mumbai-metro-stations-kashigaon-01.webp', alt: 'Back-painted glass cladding at a Mumbai Metro station' },
      { src: '/img/content/meril-glass-bridge.png', alt: 'Glass bridge between the Meril Life Sciences towers' },
      { src: '/img/content/jivdani-skywalk-still.webp', alt: 'Jivdani glass skywalk, Virar' },
      { src: '/img/content/modern-school-ulwe.png', alt: 'Glass facade at Indian Model School, Ulwe' },
      { src: '/img/content/bridge-aerial-install.png', alt: 'Glass floor panel being craned into place' },
      { src: '/img/content/bridge-lookup.png', alt: 'Looking up through the glass-floored bridge' },
    ],
    proof: {
      clients: ['Meril', 'Lodha'],
      testimonials: [
        {
          quote: 'Working with Essar Sons was a great experience — their expertise and dedication brought our vision of a glass bridge to life with exceptional precision and quality.',
          name: 'Nanubhai Premjibhai Bambharolia',
          role: 'Director, Meril Life Sciences',
        },
      ],
    },
    formFields: [
      { name: 'product', label: 'Glass needed', type: 'select', options: ['Toughened glass', 'Laminated glass', 'Back-painted glass', 'Glass railings', 'Designer mirror & decorative glass', 'Fire rated / radiation shield', 'Glass bricks & modular systems', 'Glass floor, bridge or skywalk', 'Not sure yet'], productMap: true },
      { name: 'size', label: 'Approx. area or quantity', type: 'text', placeholder: 'e.g. 400 sq ft, or 12 panels' },
      { name: 'stage', label: 'Project stage', type: 'select', options: ['Planning / design', 'Ready to order', 'Under construction', 'Replacement / repair'] },
    ],
    todo: [
      'Confirm the direct contact for this division (site currently shows Mohammad; Head Office lists Yahya)',
      'Which client logos belong to architectural glass?',
      'More testimonials from glass customers',
    ],
  },

  'glass-wholesale': {
    quoteKey: 'bulk-glass',
    division: 'wholesale',
    cta: 'Request bulk pricing',
    ctaSub: 'Tell us the glass, thickness and quantity. We quote ex-warehouse, close to company price.',
    supply: {
      headline: 'Bulk glass from top brands, from stock in 2–3 days.',
      body: 'We stock and supply float, laminated and toughened glass and mirrors to retailers, fabricators, builders and contractors across Maharashtra and beyond, with our own warehouse, mechanised handling and transport fleet.',
      points: [
        'Saint-Gobain, Asahi, Gold Plus and Gujarat Guardian',
        'Delivery from stock in 2–3 days; 4–10 days when procured',
        'Ex-warehouse pricing close to the manufacturer’s own',
        'Bulk orders from around 5 tonnes',
        'Mechanised loading and unloading for less breakage',
        'In-house fleet to Mumbai, Pune, Surat, Nashik and more',
      ],
    },
    products: [
      { key: 'float', title: 'Clear float glass', desc: 'The baseline glass for windows, processing and fabrication, across thicknesses.', img: '/img/content/warehouse-space.png' },
      { key: 'laminated', title: 'Laminated glass', desc: 'Safety glass in bulk for fabricators, processors and project supply.', img: '/img/content/crate-lift.png' },
      { key: 'toughened', title: 'Toughened glass', desc: 'Toughened sheets for fabricators and project volumes.', img: '/img/content/stock-toughened-glass-shower.jpg' },
      { key: 'patterned', title: 'Patterned glass', desc: 'Textured and figured glass for privacy and decoration.', img: '/img/content/stock-patterned-glass.jpg' },
      { key: 'mirror', title: 'Mirrors', desc: 'Mirror stock for retailers, fabricators and interior contractors.', img: '/img/content/mirror-lounge.png' },
      { key: 'processed', title: 'Processed glass', desc: 'Glass cut and processed to order before dispatch.', img: '/img/content/material-handling.png' },
    ],
    industries: [
      { title: 'Glass retailers', desc: 'Stocked on schedule across Mumbai, Pune, Surat and Nashik.' },
      { title: 'Fabricators & processors', desc: 'Regular bulk supply for fabrication and processing units.' },
      { title: 'Builders & contractors', desc: 'Project volumes coordinated to site timelines.' },
      { title: 'Dealers & traders', desc: 'Flexible order sizes without renegotiating every time.' },
    ],
    specs: {
      headline: 'How we supply',
      rows: [
        ['Brands', 'Saint-Gobain, Asahi, Gold Plus, Gujarat Guardian'],
        ['Delivery from stock', '2–3 days'],
        ['Delivery when procured', '4–10 days, depending on the manufacturer and plant'],
        ['Minimum bulk order', 'Around 5 tonnes'],
        ['Pricing', 'Ex-warehouse, close to company price'],
        ['Warehouse', '5,000 sq ft, mechanised loading and unloading'],
        ['Cities served', '10+'],
      ],
    },
    gallery: [
      { src: '/img/content/warehouse-space.png', alt: 'Glass stock in the Essar warehouse' },
      { src: '/img/content/warehouse-crane.png', alt: 'Mechanised crane handling glass crates' },
      { src: '/img/content/crate-lift.png', alt: 'Glass crate being lifted for loading' },
      { src: '/img/content/material-handling.png', alt: 'Material handling at the glass unit' },
    ],
    proof: { clients: [], testimonials: [] },
    formFields: [
      { name: 'product', label: 'Glass type', type: 'select', options: ['Clear float glass', 'Laminated glass', 'Toughened glass', 'Patterned glass', 'Mirrors', 'Processed glass', 'Mixed order'], productMap: true },
      { name: 'thickness', label: 'Thickness', type: 'text', placeholder: 'e.g. 5 mm, 8 mm, 12 mm' },
      { name: 'quantity', label: 'Quantity', type: 'text', placeholder: 'e.g. 5 tonnes, or 2,000 sq ft' },
      { name: 'brand', label: 'Preferred brand', type: 'select', options: ['Any brand', 'Saint-Gobain', 'Asahi', 'Gold Plus', 'Gujarat Guardian'] },
    ],
    todo: [
      'Customer logos or names for wholesale (retailers, fabricators)',
      'A testimonial from a wholesale customer',
      'Photos of glass stock by brand, the fleet, and loading',
    ],
  },

  windoors: {
    quoteKey: 'windows-doors',
    division: 'windoors',
    cta: 'Discuss your project',
    ctaSub: 'Send the elevation or a photo of the opening. We will suggest the system and quote the fabrication.',
    supply: {
      headline: 'Aluminium and glass, fabricated and installed.',
      body: 'Essar Windoors designs, fabricates and installs aluminium windows, doors, glass partitions, cladding and cubicles for builders, homes and commercial spaces across Mumbai and its suburbs.',
      points: [
        'Aluminium windows and sliding or hinged doors',
        'Framed and frameless glass partitions for offices',
        'Aluminium composite (ACP) wall cladding',
        'Louvers for ventilation and facades',
        'Shower cubicles and office cubicles',
        'In-house fabrication unit in Virar West',
      ],
    },
    products: [
      { key: 'windows', title: 'Aluminium windows', desc: 'Sliding, casement and fixed windows fabricated to your openings.' },
      { key: 'doors', title: 'Aluminium doors', desc: 'Sliding and hinged doors for balconies, entrances and offices.' },
      { key: 'partitions', title: 'Glass partitions', desc: 'Framed and frameless partitions for cabins and meeting rooms.', img: '/img/content/office-partition.jpg' },
      { key: 'acp', title: 'ACP wall cladding', desc: 'Aluminium composite panels for facades and feature walls.', img: '/img/content/who-we-are-facade.png' },
      { key: 'louvers', title: 'Louvers', desc: 'Aluminium louvers for ventilation, shading and facade detail.' },
      { key: 'cubicles', title: 'Shower & office cubicles', desc: 'Glass shower enclosures and office cubicle systems.' },
    ],
    industries: [
      { title: 'Builders & developers', desc: 'Windows, doors and facades for residential and commercial projects.' },
      { title: 'Homeowners', desc: 'Replacements, renovations and new homes.' },
      { title: 'Offices', desc: 'Partitions, cabins and cubicles for fit-outs.' },
      { title: 'Retail & showrooms', desc: 'Shopfronts, glazing and cladding.' },
    ],
    specs: null,
    gallery: [
      { src: '/img/content/office-partition.jpg', alt: 'Glass office partition by Essar Windoors' },
      { src: '/img/content/who-we-are-facade.png', alt: 'Aluminium and glass facade' },
      { src: '/img/content/workers-installation.png', alt: 'Installation team on site' },
    ],
    proof: { clients: [], testimonials: [] },
    formFields: [
      { name: 'product', label: 'What do you need?', type: 'select', options: ['Aluminium windows', 'Aluminium doors', 'Glass partitions', 'ACP wall cladding', 'Louvers', 'Shower or office cubicles', 'A mix of these'], productMap: true },
      { name: 'projectType', label: 'Project type', type: 'select', options: ['New building', 'Home renovation / replacement', 'Office fit-out', 'Shop or showroom'] },
      { name: 'size', label: 'Approx. size', type: 'text', placeholder: 'e.g. 20 windows, or 1,500 sq ft of partitions' },
    ],
    todo: [
      'Technical specs: aluminium profile brands/systems used, glass thicknesses, finishes (powder coat / anodised), hardware brands',
      'Do you also make uPVC windows? (one blog post says so)',
      'Real photos of finished windows, doors, partitions and cladding (current images are mostly stock)',
      'Builders you have worked with, and a testimonial',
    ],
  },

  lifters: {
    quoteKey: 'lifting',
    division: 'lifters',
    cta: 'Find the right lifting equipment',
    heroImg: '/img/content/lifters-hero-chain-hoists.jpg',
    ctaSub: 'Tell us the load, the lift height and how often you lift. We will recommend the right hoist and quote it.',
    supply: {
      headline: 'Hoists, lifting tackle and material handling, supplied nationwide.',
      body: 'We supply chain hoists, wire rope hoists, winches, slings, clamps and material handling equipment to factories, construction sites and warehouses across India, sourced from vetted manufacturers at competitive rates.',
      points: [
        'Manual chain hoists from 1 to 20 tonnes',
        'Electric chain and wire rope hoists from 1 to 10 tonnes',
        'SR™ Premium Series mini electric hoists',
        'Electric winches for pulling and lifting',
        'Slings, lifting clamps and pallet trucks',
        '500+ products, delivered pan-India',
      ],
    },
    products: [
      { key: 'manual-chain', title: 'Manual chain hoists', desc: '1 to 20 tonnes. For occasional lifts and sites without power.', img: '/img/content/lifters-hero-chain-hoists.jpg' },
      { key: 'electric-chain', title: 'Electric chain hoists', desc: '1 to 10 tonnes. Precise positioning at lower lift heights.', img: '/img/content/lifting-electric-chain-hoist.png', fit: 'contain' },
      { key: 'wire-rope', title: 'Electric wire rope hoists', desc: '1 to 10 tonnes. Faster, taller and built for continuous duty.', img: '/img/content/lifting-wire-rope-hoist.png', fit: 'contain' },
      { key: 'sr-mini', title: 'SR™ mini electric hoists', desc: 'PA 500 to PA 2000. Copper-core motor and thicker wire rope, for workshops and light lifting.', img: '/img/content/lifting-sr-pa1000.jpg', pos: 'center 8%' },
      { key: 'slings', title: 'Slings & lifting clamps', desc: 'Webbing slings, wire ropes, lifting belts and clamps.', img: '/img/content/lifters-slings.jpg' },
      { key: 'winches', title: 'Electric winches', desc: 'Electric winches for pulling and lifting on site and in workshops.', img: '/img/content/lifting-electric-winch.png', fit: 'contain' },
      { key: 'material-handling', title: 'Pallet trucks & stackers', desc: 'Material handling equipment for warehouses and factories.', img: '/img/content/lifters-pallet-stacker.jpg' },
    ],
    industries: [
      { title: 'Factories & manufacturing', desc: 'Production lines, assembly and maintenance lifting.' },
      { title: 'Construction sites', desc: 'Material lifting and rigging on site.' },
      { title: 'Warehouses & logistics', desc: 'Hoists, stackers and pallet trucks.' },
      { title: 'Workshops & garages', desc: 'Compact hoists for engines, dies and heavy parts.' },
      { title: 'Steel & heavy engineering', desc: 'High-capacity, high-duty lifting.' },
      { title: 'Railways & infrastructure', desc: 'Maintenance and installation lifting.' },
    ],
    specs: {
      headline: 'Capacity and price guide',
      columns: ['Hoist type', 'Capacity', 'Best for', 'Indicative price'],
      rows: [
        ['Manual chain hoist', '1 – 20 tonnes', 'Occasional lifts, no power on site', '₹3,000 – ₹45,000'],
        ['Electric chain hoist', '1 – 10 tonnes', 'Lift heights under about 9 m, precise positioning', '₹25,000 – ₹1,95,000'],
        ['Electric wire rope hoist', '1 – 10 tonnes', 'Tall lifts, faster speeds, continuous duty', '₹6,000 – ₹1,75,000'],
      ],
      note: 'Final prices depend on capacity, lift height and model. Chain hoists are not suited to lift heights above about 9 metres; choose wire rope for those.',
      secondary: {
        headline: 'SR™ Premium Series mini electric hoists',
        columns: ['Model', 'Capacity (single / double line)', 'Max lift height', 'Wire rope'],
        rows: [
          ['PA 500', '250 / 500 kg', '20 m', '6 mm'],
          ['PA 1000', '500 / 1000 kg', '20 m', '8 mm'],
          ['PA 1500', '750 / 1500 kg', '20 m', '8 mm'],
          ['PA 2000', '1000 / 2000 kg', '12 m', '10 mm'],
        ],
      },
    },
    gallery: [
      { src: '/img/content/lifting-sr-pa1000.jpg', alt: 'SR™ PA 1000 mini electric hoist' },
      { src: '/img/content/lifters-hero-chain-hoists.jpg', alt: 'Chain hoists in stock' },
      { src: '/img/content/lifters-pallet-stacker.jpg', alt: 'Pallet stacker in the warehouse' },
    ],
    catalogue: { href: 'https://alfalifters.com/', label: 'Browse the full catalogue on alfalifters.com' },
    proof: { clients: [], testimonials: [] },
    formFields: [
      { name: 'product', label: 'Equipment', type: 'select', options: ['Manual chain hoist', 'Electric chain hoist', 'Electric wire rope hoist', 'SR™ mini electric hoist', 'Slings & lifting clamps', 'Electric winch', 'Pallet truck / stacker', 'Not sure, please advise'], productMap: true },
      { name: 'capacity', label: 'Load to lift', type: 'text', placeholder: 'e.g. 2 tonnes' },
      { name: 'height', label: 'Lift height', type: 'text', placeholder: 'e.g. 6 m' },
      { name: 'usage', label: 'How often?', type: 'select', options: ['Occasionally', 'A few times a day', 'Continuously through the day'] },
      { name: 'power', label: 'Power on site', type: 'select', options: ['Three phase', 'Single phase', 'No power', 'Not sure'] },
    ],
    todo: [
      'Larger product photos (current lifting images are only 200–380 px wide)',
      'Which client logos are lifting customers? (e.g. Tata Steel BSL, Indian Railways, Titagarh?)',
      'A testimonial from a lifting customer',
    ],
  },

  constructions: {
    quoteKey: 'construction',
    division: 'constructions',
    cta: 'Discuss your project',
    ctaSub: 'Tell us about your plot or project. Our directors will call you to talk it through.',
    supply: {
      headline: 'Residential, commercial and industrial construction, end to end.',
      body: 'Arsiwala Constructions (ACPL) is a RERA-registered builder of high-rise homes and commercial spaces in Mumbai. With glazing, aluminium and lifting equipment in the same group, we can run a project from structure to handover under one contract.',
      points: [
        'High-rise residential buildings',
        'Commercial and industrial spaces',
        'Turnkey projects with one point of accountability',
        'Glass, aluminium and lifting supplied from within the group',
        'RERA registered and compliant',
        '1,56,000+ sq ft built across Virar',
      ],
    },
    products: [
      { key: 'residential', title: 'Residential buildings', desc: 'High-rise and community housing, like Essar Apex and Essar Villa.', img: '/img/content/workers-installation.png' },
      { key: 'commercial', title: 'Commercial spaces', desc: 'Offices, shops and mixed-use developments.' },
      { key: 'industrial', title: 'Industrial projects', desc: 'Sheds, units and industrial buildings.' },
      { key: 'turnkey', title: 'Turnkey construction', desc: 'Planning through handover, with every trade under one contract.' },
    ],
    industries: [
      { title: 'Landowners', desc: 'Develop your plot with an experienced, RERA-registered builder.' },
      { title: 'Businesses', desc: 'Commercial and industrial space built to your needs.' },
      { title: 'Housing societies', desc: 'Residential projects for communities.' },
      { title: 'Investors & partners', desc: 'Joint development and construction partnerships.' },
    ],
    specs: {
      headline: 'At a glance',
      rows: [
        ['Registration', 'RERA registered'],
        ['Built so far', '1,56,000+ sq ft'],
        ['Projects completed', '4, including Essar Apex and Essar Villa'],
        ['In the industry', '12+ years (established 2011, from Essar Builders)'],
        ['Delivery model', 'Turnkey, or construction only'],
      ],
    },
    gallery: [
      { src: '/img/content/workers-installation.png', alt: 'Construction team on site' },
    ],
    proof: { clients: [], testimonials: [] },
    formFields: [
      { name: 'product', label: 'Project type', type: 'select', options: ['Residential building', 'Commercial space', 'Industrial project', 'Turnkey construction', 'Joint development of my plot'], productMap: true },
      { name: 'size', label: 'Plot or built-up area', type: 'text', placeholder: 'e.g. 10,000 sq ft plot' },
      { name: 'stage', label: 'Where are you now?', type: 'select', options: ['Exploring options', 'Land acquired', 'Approvals in progress', 'Ready to build'] },
    ],
    todo: [
      'Photos of Essar Apex, Essar Villa and other completed buildings',
      'RERA registration number(s) to display',
      'A testimonial from a buyer or landowner',
      'Confirm the "landowners / joint development" and "industrial" offers are right',
    ],
  },
};
