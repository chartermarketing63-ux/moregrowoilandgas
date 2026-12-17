/* More Grow Oil & Gas — product catalogue data.
   Sourced from the company's Gasket, O-Ring, Flanges and Pipe catalogues
   and the previous website. Edit here; every page reads from this file. */
(function () {
  const SS_FLANGE_GRADES =
    'ASTM / ASME SA 240 304, 304L, 304H, 309S, 309H, 310S, 310H, 316, 316H, 316L, 316 Ti, 317, 317L, 321, 321H, 347, 347H, 409, 410, 410S, 430';
  const FLANGE_OTHER =
    'Monel, Nickel, Inconel, Hastelloy, Copper, Brass, Bronze, Titanium, Tantalum, Bismuth, Aluminium, High Speed Steel, Zinc, Lead';
  const FLANGE_STD =
    'ANSI B16.5, ANSI B16.47 Series A & B, MSS SP-44, ASA, API-605, AWWA, custom drawings';
  const PIPE_RANGE =
    '15 NB up to 1200 NB in SCH 5S, 10S, 10, 20, 40S, 40, STD, 60, 80S, 80, XS, 100, 120, 140, 160 & XXS';
  const ORING_COMMON =
    'Also known as packing or toric joints, our O-rings are built for industrial use under stringent conditions and work in both static and dynamic applications.';

  const FASTENER_GRADES =
    'ASTM A193 B7 / B7M / B8 / B8M / B16, ASTM A320 L7, SS 304 / 316, Duplex, Inconel, Monel, Hastelloy, high tensile 8.8 / 10.9 / 12.9';
  const FASTENER_FINISH = 'Plain, black oxide, zinc plated, hot dip galvanised, PTFE / Xylan coated';

  const categories = [
    {
      id: 'gaskets',
      name: 'Gaskets',
      short: 'Spiral wound, RTJ, PTFE, graphite & more',
      blurb:
        'Metallic, semi-metallic and soft gaskets to ASME B16.20 / B16.21 and EN 1514-2 — from ½" to 24" NB, cut to standard or to your drawing.',
      image: 'cat-gaskets',
    },
    {
      id: 'o-rings',
      name: 'O-Rings',
      short: 'Viton, EPDM, Nitrile, PTFE, FEP',
      blurb:
        'Elastomer and fluoropolymer O-rings for static and dynamic sealing, selected by temperature, pressure and media.',
      image: 'cat-orings',
    },
    {
      id: 'seal-rings',
      name: 'Seal Rings',
      short: 'FKM, HNBR, Aflas, FVMQ, AU',
      blurb:
        'High-performance seal rings in ten compound families — for sour gas, hot oil, fuels, steam and abrasive service.',
      image: 'cat-seals',
    },
    {
      id: 'gland-packing',
      name: 'Gland Packing',
      short: 'Braided packing for pumps & valves',
      blurb:
        'Braided compression packing for pump shafts, valve stems and rotating equipment.',
      image: 'cat-packing',
    },
    {
      id: 'flanges',
      name: 'Flanges',
      short: 'Blind, weld neck, slip-on, plate, threaded',
      blurb:
        'Forged flanges from ½" (15 NB) to 48" (1200 NB) to ANSI B16.5 / B16.47 in stainless, nickel alloys and exotic metals.',
      image: 'cat-flanges',
    },
    {
      id: 'pipes',
      name: 'Pipes & Tubes',
      short: 'Stainless, duplex, nickel alloys, Cu-Ni, Ti',
      blurb:
        'Seamless, ERW and welded pipe & tube from 15 NB to 1200 NB, in every schedule from 5S to XXS.',
      image: 'cat-pipes',
    },
    {
      id: 'fasteners',
      name: 'Nut Bolts & Fasteners',
      short: 'Hex bolts, stud bolts, nuts, washers',
      blurb:
        'Hex bolts, stud bolts, heavy hex nuts and washers in stainless, alloy and high-tensile steel, from M6 to M100 and ¼" to 4". Allen bolts, U-bolts, foundation bolts and threaded rods also available.',
      image: 'cat-fasteners',
    },
  ];

  const products = [
    /* ───────────── GASKETS ───────────── */
    {
      id: 'spiral-wound-gasket',
      cat: 'gaskets',
      name: 'Spiral Wound Metallic Gaskets',
      image: 'g-spiral-cut',
      tag: 'ASME B16.20',
      desc:
        'Made by spirally winding a pre-formed metal strip and filler on the outer periphery of a metal winding mandrel. The mandrel OD forms the gasket ID, and the hooped strip is wound continuously until the required OD is reached.',
      specs: [
        ['Standards', 'ASME B16.20, EN 1514-2'],
        ['Sizes', '½" NB – 24" NB'],
        ['Winding', 'SS 304, 316, 347, 410 · Inconel · Monel · Hastelloy · Titanium'],
        ['Test certificate', 'EN 10204 3.1 / 3.2, IBR'],
      ],
    },
    {
      id: 'ring-joint-gasket',
      cat: 'gaskets',
      name: 'Ring Joint Gaskets (RTJ)',
      image: 'g-rtj',
      tag: 'API 6A',
      desc:
        'Solid metal rings in soft iron, SS 304 / 316 / 321 and other alloys, used where leakage would cause corrosion — around manholes and handholes in steam boilers, water heaters and air tanks.',
      specs: [
        ['Profiles', 'R (oval / octagonal), RX, BX'],
        ['Standard', 'API 6A, ASME B16.20'],
        ['Materials', 'Soft iron, low carbon steel, F5, SS 304 / 316 / 321, Alloy 625, Alloy 825'],
        ['Test certificate', 'EN 10204 3.1 / 3.2'],
      ],
    },
    {
      id: 'ptfe-sheet-gasket',
      cat: 'gaskets',
      name: 'PTFE Sheet Gaskets',
      image: 'g-ptfe-sheet',
      tag: 'ASME B16.21',
      desc:
        'PTFE gaskets made by a special process that produces a uniform, highly fibrillated microstructure with fibres running in multiple directions — resisting creep and cold flow that can lead to blow-out.',
      specs: [
        ['Faces', 'Raised face & full face'],
        ['Standard', 'ASME B16.21'],
        ['Custom', 'Manufactured to client drawings'],
      ],
    },
    {
      id: 'expanded-ptfe-gasket',
      cat: 'gaskets',
      name: 'Expanded PTFE Gaskets & Joint Sealant',
      image: 'g-eptfe',
      tag: 'ePTFE',
      desc:
        'Cut from expanded PTFE sheet or supplied as joint sealant tape. The multi-directional fibrillated structure gives strength and conformability on damaged or uneven flange faces.',
      specs: [
        ['Forms', 'Cut gaskets · joint sealant tape'],
        ['Chemical resistance', 'Broad — suitable for most process media'],
      ],
    },
    {
      id: 'metal-jacketed-gasket',
      cat: 'gaskets',
      name: 'Metal Jacketed Gaskets',
      image: 'g-jacketed',
      tag: 'ASME B16.20',
      desc:
        'A sheet-metal jacket around a soft filler of CAF, PTFE or Graphoil, improving resistance to temperature and load variation. Ideal for heat exchangers and industrial vessels.',
      specs: [
        ['Fillers', 'CAF, PTFE, Graphoil'],
        ['Jacket', 'Carbon steel, stainless, copper, nickel alloys'],
        ['Standard', 'ASME B16.20'],
      ],
    },
    {
      id: 'graphoil-ring-gasket',
      cat: 'gaskets',
      name: 'Graphoil Ring Gaskets',
      image: 'g-graphoil',
      tag: '-200 to 600 °C',
      desc:
        'Compression-moulded flexible graphite rings made from 100% graphite with no binders or fillers. Excellent temperature and chemical resistance across pH 0–14.',
      specs: [
        ['Temperature', '-200 °C to 600 °C (up to 3000 °C in non-oxidising service)'],
        ['Pressure', 'Up to 10,000 PSI (12,000 PSI with metallic reinforcement)'],
        ['Chemical resistance', 'pH 0 – 14'],
      ],
    },
    {
      id: 'flexible-graphite-gasket',
      cat: 'gaskets',
      name: 'Flexible Graphite Gaskets',
      image: 'g-flex-graphite',
      tag: 'High temp',
      desc:
        'Flexible graphite sheet gaskets, plain or with metallic insert, for high-temperature, steam and chemical service in oil, gas, refinery and chemical plants.',
      specs: [
        ['Reinforcement', 'Plain, tanged or flat metal insert'],
        ['Service', 'Steam, hydrocarbons, chemicals'],
      ],
    },
    {
      id: 'flange-insulation-kit',
      cat: 'gaskets',
      name: 'Flange Insulation Gasket Kits',
      image: 'g-insulation',
      tag: 'Cathodic protection',
      desc:
        'Controls stray electric currents in piping at oil, gas, water, refinery and chemical plants — increasing the effectiveness of cathodic protection and limiting electrolytic corrosion.',
      specs: [
        ['Kit includes', 'Insulating gasket, bolt sleeves, insulating & steel washers'],
        ['Faces', 'Raised face, flat face, ring-type'],
      ],
    },
    {
      id: 'industrial-cut-gasket',
      cat: 'gaskets',
      name: 'Industrial Cut Gaskets',
      image: 'g-cut',
      tag: 'Made to drawing',
      desc:
        'Cut to your drawing, sample or standard (ASA, BS, DIN and more) from any gasket material — CAF, cork, Graphoil, oil paper, vegetable fibre, felt, PTFE, rubber and non-asbestos sheet.',
      specs: [
        ['Standards', 'ASA, BS, DIN, custom'],
        ['Input we accept', 'Drawing, sample or dimensions'],
      ],
    },
    {
      id: 'rubber-gasket',
      cat: 'gaskets',
      name: 'Rubber Gaskets',
      image: 'g-rubber',
      tag: 'ASME B16.21',
      desc:
        'Available in a range of hardness and physical properties to suit your requirement, optionally reinforced with cotton, nylon, metallic wire mesh or a solid steel insert.',
      specs: [
        ['Reinforcement', 'Cotton · nylon · wire mesh · steel insert'],
        ['Standard', 'ASME B16.21'],
      ],
    },
    {
      id: 'ceramic-gasket',
      cat: 'gaskets',
      name: 'Ceramic Gaskets',
      image: 'g-ceramic',
      tag: '1260 °C+',
      desc:
        'Heat resistance above 1260 °C. An insulating seal rather than a pressure seal — we recommend ceramic gaskets for exhaust and air duct lines only, and not above 5 bar.',
      specs: [
        ['Temperature', 'Above 1260 °C'],
        ['Max. pressure', '5 bar (recommended)'],
        ['Use', 'Exhaust and air duct sealing'],
      ],
    },

    /* ───────────── O-RINGS ───────────── */
    {
      id: 'viton-o-ring',
      cat: 'o-rings',
      name: 'Viton O-Rings',
      image: 'o-viton',
      tag: 'FKM',
      desc:
        'Fluoroelastomer O-rings for high temperature, fuels, oils and aggressive chemicals. ' + ORING_COMMON,
      specs: [
        ['Material', 'FKM (Viton)'],
        ['Application', 'Static & dynamic'],
      ],
    },
    {
      id: 'silicone-o-ring',
      cat: 'o-rings',
      name: 'Silicone O-Rings',
      image: 'o-silicone',
      tag: 'Food & medical',
      desc:
        'Silicone compounds are popular in food and medical applications because they are very clean and impart no odour or taste. Special phenyl silicones work down to -148 °F (-100 °C). ' +
        ORING_COMMON,
      specs: [
        ['Material', 'VMQ / phenyl silicone'],
        ['Low temperature', 'Down to -148 °F (-100 °C) with phenyl grades'],
      ],
    },
    {
      id: 'neoprene-o-ring',
      cat: 'o-rings',
      name: 'Neoprene O-Rings',
      image: 'o-neoprene',
      tag: '-40 to 121 °C',
      desc:
        'Reasonably priced, with good resistance to petroleum oils, ozone, sunlight and oxygen ageing, relatively low compression set, good resilience and outstanding physical toughness.',
      specs: [
        ['Temperature', '-40 °F to +250 °F (-40 °C to 121 °C)'],
        ['Material', 'CR (Neoprene)'],
      ],
    },
    {
      id: 'epdm-o-ring',
      cat: 'o-rings',
      name: 'EPDM O-Rings',
      image: 'o-epdm',
      tag: '-40 to 135 °C',
      desc:
        'Outstanding resistance to heat, water and steam, alkalis, mild acids, oxygenated solvents, ozone and sunlight.',
      specs: [
        ['Temperature', '-40 °F to +275 °F (-40 °C to 135 °C)'],
        ['Best for', 'Water, steam, outdoor exposure'],
      ],
    },
    {
      id: 'nitrile-o-ring',
      cat: 'o-rings',
      name: 'Nitrile O-Rings',
      image: 'o-nitrile',
      tag: '-40 to 125 °C',
      desc:
        'The most widely used elastomer thanks to excellent resistance to petroleum products, a broad operating range and one of the best performance-to-cost values.',
      specs: [
        ['Temperature', '-40 °F to +257 °F (-40 °C to 125 °C)'],
        ['Material', 'NBR (Buna-N)'],
      ],
    },
    {
      id: 'fep-encapsulated-o-ring',
      cat: 'o-rings',
      name: 'FEP Encapsulated O-Rings',
      image: 'o-fep',
      tag: 'Chemical-proof',
      desc:
        'Built for the most hostile chemical and temperature environments: a chemically inert FEP jacket outside, with an elastomer core inside for resilience.',
      specs: [
        ['Jacket', 'FEP'],
        ['Core', 'Silicone or FKM'],
      ],
    },
    {
      id: 'ptfe-o-ring',
      cat: 'o-rings',
      name: 'PTFE O-Rings',
      image: 'o-ptfe',
      tag: 'Inert',
      desc:
        'Highly durable and reliable PTFE rings for chemically aggressive service. Can be manufactured to client drawings.',
      specs: [
        ['Material', 'Virgin / filled PTFE'],
        ['Custom', 'Manufactured to client drawings'],
      ],
    },
    {
      id: 'quad-o-ring',
      cat: 'o-rings',
      name: 'Quad O-Rings',
      image: 'o-quad',
      tag: 'X-profile',
      desc:
        'Four-lobed design for better leak protection: it resists spiral twist, and the parting lines sit between the lobes instead of on the sealing surface.',
      specs: [
        ['Profile', 'Four-lobe (X-ring)'],
        ['Application', 'Dynamic & reciprocating'],
      ],
    },

    /* ───────────── SEAL RINGS ───────────── */
    { id: 'aflas-seal-ring', cat: 'seal-rings', name: 'Aflas (TFE/P) Seal Rings', image: 's-aflas', tag: 'TFE/P',
      desc: 'Aflas seal rings provide excellent chemical, high-temperature and steam resistance. TFE/P also improves resistance to a wide spectrum of automotive fluids and additives, and suits sour-gas and amine service.',
      specs: [['Compound', 'TFE/P (Aflas)'], ['Typical service', 'Sour gas, steam, amines']] },
    { id: 'xnbr-seal-ring', cat: 'seal-rings', name: 'Carboxylated Nitrile (XNBR) Seal Rings', image: 's-xnbr', tag: 'XNBR',
      desc: 'The added carboxyl group greatly improves the resistance of NBR to abrasion and tear, while keeping nitrile\'s oil and solvent resistance and thermal stability.',
      specs: [['Compound', 'XNBR'], ['Typical service', 'Abrasive, dynamic, oil']] },
    { id: 'fkm-seal-ring', cat: 'seal-rings', name: 'Viton (FKM) Seal Rings', image: 's-fkm', tag: 'FKM',
      desc: 'Viton fluoroelastomers keep their flexibility, shape and seal when exposed to chemicals and high temperatures. FKM is widely used in the aircraft, automotive and chemical industries.',
      specs: [['Compound', 'FKM (Viton)'], ['Typical service', 'High temperature, fuels, chemicals']] },
    { id: 'fep-seal-ring', cat: 'seal-rings', name: 'FEP Seal Rings', image: 's-fep', tag: 'FEP',
      desc: 'Fluorinated ethylene propylene seal rings for near-universal chemical inertness where elastomers would swell or degrade.',
      specs: [['Compound', 'FEP'], ['Typical service', 'Aggressive chemicals']] },
    { id: 'fvmq-seal-ring', cat: 'seal-rings', name: 'Fluorosilicone (FVMQ) Seal Rings', image: 's-fvmq', tag: 'FVMQ',
      desc: 'Combines the good high- and low-temperature properties of silicone with fuel and oil resistance, for a much wider operating temperature window.',
      specs: [['Compound', 'FVMQ'], ['Typical service', 'Fuels, oils, low temperature']] },
    { id: 'hnbr-seal-ring', cat: 'seal-rings', name: 'Hydrogenated Nitrile (HNBR) Seal Rings', image: 's-hnbr', tag: 'HNBR',
      desc: 'A synthetic polymer widely used in the automotive industry, with a higher degree of heat, chemical and ozone resistance than NBR.',
      specs: [['Compound', 'HNBR'], ['Typical service', 'Hot oil, sour crude, downhole']] },
    { id: 'nbr-seal-ring', cat: 'seal-rings', name: 'Nitrile (NBR) Buna-N & Low-Temp Seal Rings', image: 's-nbr', tag: 'NBR',
      desc: 'One of the most commonly used sealing elastomers thanks to its resistance to petroleum-based fuels and lubricants, with low-temperature grades for cold service.',
      specs: [['Compound', 'NBR / low-temp NBR'], ['Typical service', 'Petroleum oils, hydraulics']] },
    { id: 'acm-seal-ring', cat: 'seal-rings', name: 'Polyacrylate (ACM) Seal Rings', image: 's-acm', tag: 'ACM',
      desc: 'Retains its properties when sealing petroleum oils at continuously high temperatures up to 300 °F (149 °C), with good resistance to mineral oil, oxygen and ozone.',
      specs: [['Compound', 'ACM'], ['Temperature', 'Up to 300 °F (149 °C) in petroleum oil'], ['Typical service', 'Hot oil, transmission fluids']] },
    { id: 'au-seal-ring', cat: 'seal-rings', name: 'Polyurethane (AU) Seal Rings', image: 's-au', tag: 'AU',
      desc: 'A widely used compound thanks to its superior strength and tear and abrasion resistance, for hydraulic and high-wear applications.',
      specs: [['Compound', 'AU (polyurethane)'], ['Typical service', 'Hydraulics, high wear']] },
    { id: 'vmq-seal-ring', cat: 'seal-rings', name: 'Silicone (VMQ) Seal Rings', image: 's-vmq', tag: 'VMQ',
      desc: 'Silicone seal rings for a very wide temperature window and clean, odour-free food, pharmaceutical and medical service.',
      specs: [['Compound', 'VMQ'], ['Typical service', 'Food, pharma, wide temperature']] },

    /* ───────────── GLAND PACKING ───────────── */
    { id: 'gland-packing', cat: 'gland-packing', name: 'Gland Packings', image: 'gp-packing', tag: 'Braided',
      desc: 'Braided compression packing for sealing pump shafts, valve stems, agitators and other rotating or reciprocating equipment. Supplied in coils or die-formed rings.',
      specs: [['Forms', 'Coils · die-formed rings'], ['Materials', 'PTFE, graphite, aramid, synthetic fibre'], ['Use', 'Pumps, valves, agitators']] },

    /* ───────────── FLANGES ───────────── */
    ...[
      ['weld-neck-flange', 'Weld Neck Flange', 'f-weldneck', 'High-integrity butt-welded flange with a tapered hub — the choice for high pressure, temperature and cyclic service.'],
      ['blind-flange', 'Blind Flange', 'f-blind', 'Closes off the end of a piping system or vessel nozzle, allowing easy access for inspection and future extension.'],
      ['slip-on-flange', 'Slip-On Flange', 'f-slipon', 'Slips over the pipe and is fillet-welded inside and out. Easy to align and cost-effective for lower-pressure lines.'],
      ['plate-flange', 'Plate Flange', 'f-plate', 'Flat circular plate flange, welded to the pipe — a simple, economical connection for low-pressure service.'],
      ['thread-flange', 'Threaded Flange', 'f-thread', 'Screwed onto the pipe with no welding — for small-bore lines and areas where welding is not allowed.'],
    ].map(([id, name, image, desc]) => ({
      id, cat: 'flanges', name, image, tag: '½" – 48"', desc,
      specs: [
        ['Size', '½" (15 NB) to 48" (1200 NB)'],
        ['Standards', FLANGE_STD],
        ['Stainless steel', SS_FLANGE_GRADES],
        ['Other materials', FLANGE_OTHER],
        ['Classes', '150, 300, 600, 900, 1500, 2500'],
      ],
    })),

    /* ───────────── PIPES & TUBES ───────────── */
    { id: 'stainless-steel-pipe', cat: 'pipes', name: 'Stainless Steel Pipes & Tubes', image: 'p-ss', tag: 'ASTM A312',
      desc: 'Precisely engineered seamless, ERW and welded stainless steel pipe and tube made to international quality and safety standards, for power, engineering, construction and process industries.',
      specs: [['Range', PIPE_RANGE], ['Form', 'Seamless / ERW / welded — round & square'],
        ['Grades', 'ASTM / ASME SA 312 TP 304, 304L, 304H, 309S, 309H, 310S, 310H, 316, 316Ti, 316H, 316LN, 317, 317L, 321, 321H, 347, 347H, 904L · SA 358 CL 1 & CL 3']] },
    { id: 'duplex-pipe', cat: 'pipes', name: 'Duplex Stainless Steel Pipes', image: 'p-duplex', tag: 'ASTM A790',
      desc: 'Duplex and super duplex pipe combining high strength with superior resistance to chloride stress corrosion — essential for offshore and desalination.',
      specs: [['Range', PIPE_RANGE], ['Form', 'Seamless / ERW / welded'], ['Grades', 'ASTM / ASME SA 790 UNS S31803, S32205, S32550, S32750, S32760']] },
    { id: 'carbon-alloy-pipe', cat: 'pipes', name: 'Carbon & Alloy Steel Pipes', image: 'p-cs', tag: 'API 5L',
      desc: 'Carbon and alloy steel line pipe and tube for hydrocarbon transmission, high-temperature and boiler service.',
      specs: [['Range', PIPE_RANGE],
        ['Carbon steel', 'ASTM / ASME A53 Gr. A, B · A106 Gr. A, B, C · API 5L Gr. B, X42, X46, X52, X60, X70 · A691 Gr. A, B, C'],
        ['Alloy steel', 'ASTM / ASME A335 P1, P5, P9, P11, P12, P22, P23, P91 · A691 1 Cr, 1¼ Cr, 2¼ Cr, 5 Cr, 9 Cr, 91']] },
    { id: 'copper-nickel-pipe', cat: 'pipes', name: 'Copper Nickel & Nickel Alloy Pipes', image: 'p-cuni', tag: 'Cu-Ni 90/10',
      desc: 'Copper-nickel and nickel alloy pipe and tube for seawater, marine and corrosive process service.',
      specs: [['Range', PIPE_RANGE],
        ['Nickel alloy', 'SB 163 Nickel 200 / 201 · SB 163/165 Monel 400 · SB 464 Alloy 20 · SB 704/705 Inconel 825 · SB 167/517 Inconel 600 · SB 167 Inconel 601 · SB 704/705 Inconel 625 · SB 619/622/626 Hastelloy C-276'],
        ['Copper alloy', 'SB 111 C10100, 10200, 10300, 10800, 12000, 12200, 70600, 71500 · SB 466 C70600 (90/10), C71500 (70/30)']] },
    { id: 'hastelloy-pipe', cat: 'pipes', name: 'Hastelloy Pipes', image: 'p-hastelloy', tag: 'C-276',
      desc: 'Nickel-molybdenum-chromium alloy pipe for severe corrosive environments in petrochemical plants, refineries, fertiliser plants, sugar mills, chemical, pharmaceutical and textile machinery.',
      specs: [['Grades', 'Hastelloy C-22, C-276, C-2000'], ['Type', 'Seamless / ERW / welded / fabricated']] },
    { id: 'inconel-pipe', cat: 'pipes', name: 'Inconel Pipes', image: 'p-inconel', tag: 'Alloy 625',
      desc: 'Nickel-chromium superalloy pipe for high temperature, oxidising and corrosive service.',
      specs: [['Grades', 'Inconel 600, 601, 625, 625LCF, 686, 718, 800, 825, X-750'], ['Range', PIPE_RANGE],
        ['Form', 'Round, square, rectangular, hydraulic'], ['Length', 'Single random, double random, cut length'], ['Ends', 'Plain, bevelled, threaded']] },
    { id: 'incoloy-pipe', cat: 'pipes', name: 'Incoloy Pipes', image: 'p-incoloy', tag: 'Alloy 825',
      desc: 'Iron-nickel-chromium alloy pipe with excellent resistance to oxidation, carburisation and acid environments.',
      specs: [['Grades', 'Incoloy 800, 825, 925, A-286, DS'], ['Type', 'Seamless / ERW / welded / fabricated'],
        ['Standards', 'ASTM B407, B829, B514, B775, B515, B751']] },
    { id: 'monel-pipe', cat: 'pipes', name: 'Monel Pipes', image: 'p-monel', tag: 'Monel 400',
      desc: 'Nickel-copper alloy pipe with outstanding resistance to seawater, hydrofluoric acid and alkalis.',
      specs: [['Grades', 'Monel 400, K-500'], ['Type', 'Seamless / ERW / welded / fabricated'], ['Form', 'Round, square, rectangular, hydraulic'],
        ['Length', 'Single random, double random, cut length'], ['Finishes', 'Hot-dip galvanising, epoxy & FBE coating, electro-polish']] },
    { id: 'titanium-pipe', cat: 'pipes', name: 'Titanium Pipes', image: 'p-titanium', tag: 'Gr. 2 / Gr. 5',
      desc: 'Lightweight, high-strength titanium pipe for chloride-rich, marine and chemical-process service.',
      specs: [['Grades', 'Grade 1, 2, 3, 4, 5, 7, 9'], ['Type', 'Seamless / ERW / welded / fabricated'],
        ['Range', '15 NB up to 600 NB in SCH 5S – 160'], ['Ends', 'Plain, bevelled, threaded']] },
    { id: 'tantalum-pipe', cat: 'pipes', name: 'Tantalum Pipes', image: 'p-tantalum', tag: 'NACE MR0175',
      desc: 'Tantalum for the most corrosive chemical service, with dimensional accuracy, high strength, durability, corrosion resistance and an excellent finish.',
      specs: [['Range', '15 NB up to 1500 NB · 150 – 2500 LBS · NACE MR 01-75 available'], ['Standards', 'ASTM, ASME, API, AISI, BS, ANSI, DIN, JIS, MSS SP, NACE']] },
  
    /* ───────────── NUT BOLTS & FASTENERS ───────────── */
    { id: 'hex-bolt', cat: 'fasteners', name: 'Hex Head Bolts', image: 'b-hex-bolt', tag: 'ASME B18.2.1',
      desc: 'Hexagon head bolts, fully or partially threaded, for flanged joints, structures and equipment. Supplied with matching nuts and washers in stainless, alloy and high-tensile steel.',
      specs: [['Standards', 'ASME B18.2.1, DIN 931 / 933, ISO 4014 / 4017, IS 1364'], ['Sizes', 'M6 – M64 · ¼" – 2½"'], ['Materials', FASTENER_GRADES], ['Finish', FASTENER_FINISH]] },
    { id: 'stud-bolt', cat: 'fasteners', name: 'Stud Bolts', image: 'b-stud-bolt', tag: 'ASTM A193 B7',
      desc: 'Fully threaded stud bolts with two heavy hex nuts, the standard fastener for pressure flanges in oil & gas, refinery and power plant piping.',
      specs: [['Standards', 'ASME B16.5 / B18.31.2, ASTM A193, ASTM A320'], ['Sizes', 'M10 – M100 · ⅜" – 4", any length'], ['Grades', 'B7, B7M, B8, B8M, B16, L7, L7M'], ['Nuts', 'ASTM A194 2H, 2HM, 4, 7, 8, 8M'], ['Finish', FASTENER_FINISH]] },
    { id: 'heavy-hex-nut', cat: 'fasteners', name: 'Hex & Heavy Hex Nuts', image: 'b-hex-nut', tag: 'ASTM A194',
      desc: 'Hex and heavy hex nuts for bolts and stud bolts, in carbon, alloy and stainless steel, matched to the bolt grade for pressure and temperature service.',
      specs: [['Standards', 'ASME B18.2.2, DIN 934, ISO 4032, ASTM A194'], ['Sizes', 'M6 – M100 · ¼" – 4"'], ['Grades', '2H, 2HM, 4, 7, 8, 8M · SS 304, 316 · Duplex · Inconel'], ['Finish', FASTENER_FINISH]] },
    { id: 'washers', cat: 'fasteners', name: 'Plain & Spring Washers', image: 'b-washer', tag: 'DIN 125',
      desc: 'Flat, spring and lock washers to spread load and prevent loosening, supplied to match bolts and stud bolts.',
      specs: [['Standards', 'DIN 125, DIN 127, ASME B18.21.1, IS 2016'], ['Sizes', 'M6 – M100'], ['Materials', 'Carbon steel, SS 304, SS 316, alloy steel, F436 hardened']] },
  ];

  /* Temperature chart (°C). src: 'catalogue' = from More Grow catalogue, 'typical' = general industry reference */
  const temps = [
    { name: 'Ceramic gasket', min: 0, max: 1260, plus: true, src: 'catalogue' },
    { name: 'Graphoil ring', min: -200, max: 600, src: 'catalogue' },
    { name: 'PTFE', min: -200, max: 260, src: 'typical' },
    { name: 'Silicone (phenyl)', min: -100, max: 230, src: 'catalogue-min' },
    { name: 'Viton (FKM)', min: -20, max: 204, src: 'typical' },
    { name: 'EPDM', min: -40, max: 135, src: 'catalogue' },
    { name: 'Nitrile (NBR)', min: -40, max: 125, src: 'catalogue' },
    { name: 'Neoprene (CR)', min: -40, max: 121, src: 'catalogue' },
  ];


  /* API 6A Style BX ring dimensions (inches). sizes: [2000,3000,5000,10000,15000,20000] PSI */
  const bx = [
    ['BX-150',['','','','1-11/16','1-11/16',''],2.842,0.366,0.366,2.790,0.314,0.06,0.22,2.893,0.450,'0.30'],
    ['BX-151',['','','','1-13/16','1-13/16','1-13/16'],3.008,0.379,0.379,2.954,0.325,0.06,0.22,3.062,0.466,'0.34'],
    ['BX-152',['','','','2-1/16','2-1/16','2-1/16'],3.334,0.403,0.403,3.277,0.346,0.06,0.23,3.395,0.498,'0.42'],
    ['BX-153',['','','','2-9/16','2-9/16','2-9/16'],3.974,0.448,0.448,3.910,0.385,0.06,0.27,4.046,0.554,'0.63'],
    ['BX-154',['','','','3-1/16','3-1/16','3-1/16'],4.600,0.488,0.488,4.531,0.419,0.06,0.30,4.685,0.606,'0.88'],
    ['BX-155',['','','','4-1/16','4-1/16','4-1/16'],5.825,0.560,0.560,5.746,0.481,0.06,0.33,5.930,0.698,'1.22'],
    ['BX-156',['','','','7-1/16','7-1/16','7-1/16'],9.367,0.733,0.733,9.263,0.629,0.12,0.44,9.521,0.921,'4.14'],
    ['BX-157',['','','','9','9','9'],11.593,0.826,0.826,11.476,0.709,0.12,0.50,11.774,1.039,'6.55'],
    ['BX-158',['','','','11','11','11'],13.860,0.911,0.911,13.731,0.782,0.12,0.56,14.064,1.149,'9.60'],
    ['BX-159',['','','','13-5/8','13-5/8','13-5/8'],16.800,1.012,1.012,16.657,0.869,0.12,0.62,17.033,1.279,'14.41'],
    ['BX-160',['','','13-5/8','','',''],15.850,0.938,0.541,15.717,0.408,0.12,0.56,16.063,0.786,'6.75'],
    ['BX-161',['','','16-3/4','','',''],19.347,1.105,0.638,19.191,0.482,0.12,0.67,19.604,0.930,'11.50'],
    ['BX-162',['','','16-3/4','16-3/4','16-3/4',''],18.720,0.560,0.560,18.641,0.481,0.06,0.33,18.832,0.705,'5.00'],
    ['BX-163',['','','18-3/4','','',''],21.896,1.185,0.684,21.728,0.516,0.12,0.72,22.185,1.006,'14.50'],
    ['BX-164',['','','','18-3/4','18-3/4',''],22.463,1.185,0.968,22.295,0.800,0.12,0.72,22.752,1.290,'21.50'],
    ['BX-165',['','','21-1/4','','',''],24.595,1.261,0.728,24.417,0.550,0.12,0.75,24.904,1.071,'19.00'],
    ['BX-166',['','','','21-1/4','',''],25.198,1.261,1.029,25.020,0.851,0.12,0.75,25.507,1.373,'27.50'],
    ['BX-167',['26-3/4','','','','',''],29.896,1.412,0.516,29.696,0.316,0.06,0.84,30.249,0.902,'17.00'],
    ['BX-168',['','26-3/4','','','',''],30.128,1.412,0.632,29.928,0.432,0.06,0.84,30.481,1.018,''],
    ['BX-169',['','','','5-1/8','',''],6.831,0.624,0.509,6.743,0.421,0.06,0.38,6.955,0.666,'1.76'],
    ['BX-170',['','','','6-5/8','6-5/8',''],8.584,0.560,0.560,8.505,0.481,0.06,0.33,8.696,0.705,'2.23'],
    ['BX-171',['','','','8-9/16','8-9/16',''],10.529,0.560,0.560,10.450,0.481,0.06,0.33,10.641,0.705,''],
    ['BX-172',['','','','11-5/32','11-5/32',''],13.113,0.560,0.560,13.034,0.481,0.06,0.33,13.225,0.705,''],
    ['BX-303',['30','30','','','',''],33.573,1.494,0.668,33.361,0.457,0.06,0.89,33.949,1.078,''],
  ];
  const bxMaterials = [
    ['Soft Iron','D','—',90,56],['Low Carbon Steel','S','—',120,68],['4–6% Chrome ½% Moly','F5','K42544',130,72],
    ['Type 304 SS','S304','S30400',160,83],['Type 316 SS','S316','S31600',160,83],['Alloy 321','S321','S32100',217,95],
    ['Alloy 625','INC625','N06625',200,93],['Alloy 825','IN825','N08825',160,83],
  ];

  const contact = {
    phone: '+919693501177',
    phoneDisplay: '+91 96935 01177',
    phone2: '+919167975893',
    phone2Display: '+91 91679 75893',
    email: 'sales@moregrowoilandgas.com',
    whatsapp: '919693501177',
    address: 'Office No. 8, Avadhut Ramnagar Building, Alkapuri Road, Nalasopara East, Palghar, Maharashtra 401209, India',
  };

  window.MG = { categories, products, temps, bx, bxMaterials, contact };
})();
