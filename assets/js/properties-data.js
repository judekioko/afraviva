/* ===========================================================
   AFRAVIVA HOMES — property data
   Single source of truth for listing, ledger, and detail pages.
   status: "ready" | "progress" | "tbc"
   ledgerPos: 0–100, position along the readiness axis
   ledgerRow: "above" | "below" — avoids label collisions

   Timeline distribution (per Aug 2026 portfolio brief, updated):
   1 completed · 1 Q4 2026 · 1 Q1 2027 · 1 mid-2027 · 1 Q3 2027
   · 1 Q4 2028 · 1 Q1 2029 · 1 still to be announced
   =========================================================== */

const AFRAVIVA_PROPERTIES = [
  {
    slug: "the-marquis",
    audio: "assets/audio/the-marquis.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "Between Kileleshwa and Lavington Green\u2026 Marquis Residency.",
    name: "Marquis Residency",
    developer: "Hayer One",
    region: "nairobi",
    regionLabel: "Nairobi",
    neighbourhood: "Kileleshwa / Lavington Green",
    lat: -1.2807,
    lng: 36.7817,
    status: "ready",
    statusLabel: "Ready now",
    quarterLabel: "Move in today",
    ledgerPos: 4,
    ledgerRow: "below",
    beds: "3 bedroom",
    description: "The first Afra<span class=\"v-flag\">V</span>iva address ready to walk into. Marquis Residency sits on a quiet Kileleshwa side street, close enough to Nairobi's business districts for an easy commute, far enough for the street to stay calm after 6pm.",
    longDescription: "Kileleshwa and neighbouring Lavington Green have spent a decade becoming Nairobi's most reliable mid-rise address for professionals who want space without a long commute. Marquis Residency adds to that with finished, fully furnished and serviced units — what you view is what you move into, not a rendering of what might be. Interiors are styled by Salma Amour. Suited to stays from a few nights to a long-term lease.",
    facts: [
      { label: "Status", value: "Ready now" },
      { label: "Unit size", value: "153 sqm gross area" },
      { label: "Developer", value: "Hayer One" },
      { label: "Interior design", value: "Salma Amour" },
      { label: "Neighbourhood", value: "Kileleshwa / Lavington Green" }
    ],
    specs: [
      { label: "Occupancy", value: "Immediate" },
      { label: "Unit type", value: "3 bedroom, fully furnished, 2 baths, SQ, 2 balconies" },
      { label: "Parking", value: "2 parking spots plus a storage room" }
    ],
    gallery: [
      { src: "assets/img/marquis.jpg", caption: "Exterior & pool" },
      { src: "assets/img/marquis 1.jpg", caption: "Children's playground — rooftop" },
      { src: "assets/img/marquis general view.jpg", caption: "Exterior — twin towers" },
      { src: "assets/img/marquis living room.jpg", caption: "Living room" },
      { src: "assets/img/marquis kitchen.jpg", caption: "Kitchen" },
      { src: "assets/img/marquis bathroom.jpg", caption: "Bathroom" },
      { src: "assets/img/marquis in.jpg", caption: "Living room" },
      { src: "assets/img/marquis in 1.jpg", caption: "Bedroom" },
      { src: "assets/img/marquis in 2.jpg", caption: "Living room — TV area" },
      { src: "assets/img/marquis in 3.jpg", caption: "Living & dining area" },
      { src: "assets/img/marquis gym.jpg", caption: "Gym" },
      { src: "assets/img/marquis pool.jpg", caption: "Pool" },
      { src: "assets/img/marquis playground for kids.jpg", caption: "Children's playground" },
      { src: "assets/img/marquis playground for kids1.jpg", caption: "Children's playground — swings" }
    ],
    coverImage: "assets/img/marquis general view.jpg",
    artVariant: "towers",
    videos: [
      { src: "assets/video/marquis video.mp4", hero: false }  // 848x478: too soft for the full-width homepage reel
    ],
    nearby: {
      dining: [
        { name: "ArtCafe", note: "Ground floor podium of The Marquis" },
        { name: "Willow Garden Continental Restaurant", note: "4.4★ · 5 min walk" },
        { name: "The Wine & Bottle Restaurant", note: "4.6★ · 5 min walk" },
        { name: "The Mugumo", note: "4.2★ · Traditional Kenyan fare · 10 min walk" },
        { name: "Café Naimora", note: "4.8★ · One of Nairobi's top-ranked café-restos · 10 min walk — try the coconut fish" },
        { name: "Pickled Café & Bar", note: "Olenguruone Ave, Kileleshwa" }
      ],
      shopping: [
        { name: "Lavington Mall", note: "Naivas, Java House & boutiques" },
        { name: "Junction Mall", note: "Naivas, Carrefour, cinema & dining" },
        { name: "Yaya Centre", note: "Kilimani, short drive" }
      ],
      publicServices: [
        { name: "Kileleshwa Medical Plaza", note: "Local clinic" },
        { name: "The Nairobi Hospital", note: "~15 min · Upper Hill" },
        { name: "Nairobi Women's Hospital", note: "Hurlingham" }
      ],
      recreation: [
        { name: "Nairobi Arboretum", note: "Walking trails, picnics & yoga" },
        { name: "Karura Forest", note: "Hiking, cycling & waterfall trails" }
      ]
    }
  },
  {
    slug: "capricorn",
    audio: "assets/audio/capricorn.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "In the heart of Kilimani, across from Yaya\u2026 Capricorn.",
    name: "Capricorn",
    developer: "Staroot",
    region: "nairobi",
    regionLabel: "Nairobi",
    neighbourhood: "Kilimani, across from Yaya Mall",
    lat: -1.2932,
    lng: 36.7869,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. Q4 2026",
    ledgerPos: 12,
    ledgerRow: "above",
    beds: "2 bed",
    description: "Staroot's Capricorn is rising in Kilimani, a short walk from Yaya Mall and the neighbourhood's café strip. Reservations are open ahead of a targeted Q4 2026 handover.",
    longDescription: "Kilimani remains Nairobi's most in-demand serviced-apartment zone for young professionals and short-stay guests alike, and Capricorn is positioned to serve that demand directly — walkable to shopping, restaurants, and coworking spaces, with a construction timeline that puts occupancy in the final quarter of 2026.",
    facts: [
      { label: "Status", value: "Under construction" },
      { label: "Target", value: "Q4 2026" },
      { label: "Unit size", value: "103 sqm gross area" },
      { label: "Developer", value: "Staroot" },
      { label: "Neighbourhood", value: "Kilimani, across from Yaya Mall" }
    ],
    specs: [
      { label: "Target occupancy", value: "Q4 2026" },
      { label: "Unit type", value: "2 bed, furnished, 2 bath, top floor view towards CBD" },
      { label: "Parking", value: "1 car park" }
    ],
    gallery: [
      { src: "assets/img/capricon aerialview.jpg", caption: "Artist's impression — aerial view" },
      { src: "assets/img/capricon living room.jpg", caption: "Artist's impression — living room" },
      { src: "assets/img/capricon living room1.jpg", caption: "Artist's impression — living & dining area" },
      { src: "assets/img/capricon bedroom.jpg", caption: "Artist's impression — bedroom" },
      { src: "assets/img/capricorn unit layout.jpeg", caption: "Unit floor plan" },
      { src: "assets/img/capricorn layout coloured.jpeg", caption: "Unit floor plan — styled" }
    ],
    coverImage: "assets/img/capricon aerialview.jpg",
    artVariant: "towers",
    videos: [
      { src: "assets/video/capricorn-walkthrough.mp4" }
    ],
    nearby: {
      dining: [
        { name: "CJs Kilimani", note: "4.9★ · Mexican & American" },
        { name: "Crave Kenya Kilimani", note: "4.9★ · Italian & American" },
        { name: "Sierra Brasserie", note: "4.2★ · Bar & European, by Yaya Centre" },
        { name: "Habesha", note: "4.2★ · Ethiopian & African" },
        { name: "Artcaffé — Yaya Centre", note: "Coffee, cakes & all-day dining" }
      ],
      shopping: [
        { name: "Yaya Centre", note: "Directly across the street" },
        { name: "Prestige Plaza", note: "Ngong Road · Naivas supermarket & Prestige Cinema" },
        { name: "Adlife Plaza", note: "Chania Avenue · Chandarana Foodplus" },
        { name: "City Market", note: "~1 mile · Nairobi's historic fresh produce & crafts market" }
      ],
      publicServices: [
        { name: "The Nairobi Hospital", note: "Leading private hospital, Upper Hill" },
        { name: "Nairobi Women's Hospital", note: "Adams Arcade" },
        { name: "Coptic Hospital", note: "Ngong Road" }
      ],
      recreation: [
        { name: "Nairobi Arboretum", note: "~1km · Forest walking trails" },
        { name: "Uhuru Park", note: "~1.2km" },
        { name: "University of Nairobi grounds", note: "~1.2km" }
      ]
    }
  },
  {
    slug: "1870-west",
    audio: "assets/audio/1870-west.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "In the heart of Nairobi\u2019s Westlands\u2026 1870 West.",
    name: "1870 West",
    developer: "HassConsult",
    region: "nairobi",
    regionLabel: "Nairobi",
    neighbourhood: "Westlands, between Westgate and Sarit malls",
    lat: -1.2590,
    lng: 36.8028,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. Q1 2027",
    ledgerPos: 20,
    ledgerRow: "below",
    beds: "2 bed",
    description: "\u201CAtmospheric residences at the crown jewel of Westlands.\u201D 1870 West's full 32-storey structure is complete, rising above Lower Kabete Road near the Westgate roundabout, with interior fit-out now underway across the tower.",
    longDescription: "Westlands has consolidated as Nairobi's second business district, and 1870 West is built around that shift — a serviced address for people who work in or near Westlands and want to cut the commute down to a walk, whether they're staying a week or a year. As of the September 2025 site progress report, all 32 floors (including both amenity floors and the roof) have been cast and the structure stands complete; block walling, plastering and screed works are finished, while tiling, ceilings, doors, lifts and MEP fit-out continue floor by floor.",
    facts: [
      { label: "Status", value: "Under construction" },
      { label: "Target", value: "Q1 2027" },
      { label: "Unit size", value: "92 sqm gross area" },
      { label: "Developer", value: "HassConsult" },
      { label: "Neighbourhood", value: "Westlands, between Westgate and Sarit malls" }
    ],
    specs: [
      { label: "Unit type", value: "2 bed, plus 2 bathroom, fully furnished" },
      { label: "Parking", value: "1 car park" },
      { label: "Construction stage (Sep 2025 report)", value: "32-storey structure & roof cast \u2014 tiling, ceilings, doors, lifts and MEP fit-out ongoing" },
      { label: "Project team", value: "Architect: Bowman Associates \u00B7 Main contractor: Zhejiang Chengjian Construction Africa (ZJCC) \u00B7 Project managers: LMJ Consultancy \u00B7 Development manager & selling agent: HassConsult" }
    ],
    gallery: [
      { src: "assets/img/1870 under construction.jpg", caption: "Under construction \u2014 early stage" },
      { src: "assets/img/1870 under construction1.jpg", caption: "Under construction \u2014 tower rising" },
      { src: "assets/img/1870 under construction2.jpg", caption: "Under construction \u2014 street view" }
    ],
    coverImage: "assets/img/1870 under construction1.jpg",
    artVariant: "towers",
    videos: [
      { src: "assets/video/1870 west.mp4" }
    ],
    nearby: {
      dining: [
        { name: "Haandi Restaurant", note: "Westlands · Indian cuisine" },
        { name: "Akira Modern Asia", note: "Inside Westgate Mall · Asian fusion" },
        { name: "Fonda's", note: "Sarit Centre · Mexican" },
        { name: "Ocean Basket", note: "Seafood, Westgate/Sarit area" }
      ],
      shopping: [
        { name: "Westgate Shopping Mall", note: "80+ stores, right between the towers" },
        { name: "Sarit Centre", note: "Anchor Westlands mall" },
        { name: "The Mall, Westlands", note: "Additional retail" }
      ],
      publicServices: [
        { name: "Aga Khan University Hospital", note: "Westlands" },
        { name: "MP Shah Hospital", note: "Westlands" },
        { name: "Aga Khan Academy", note: "Westlands" }
      ],
      recreation: [
        { name: "Maasai Market at Sarit Centre", note: "Wednesdays · Crafts, jewellery & art, on-site at Sarit" },
        { name: "Riverside Park", note: "~3km · Riverside Drive · Green space, picnics & walking paths" },
        { name: "Nairobi National Museum", note: "Short drive · Culture, nature & history" }
      ]
    }
  },
  {
    slug: "gemini",
    audio: "assets/audio/gemini.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "In Nairobi\u2019s Brookside\u2026 Gemini Residency.",
    name: "Gemini",
    developer: "Staroot",
    region: "nairobi",
    regionLabel: "Nairobi",
    neighbourhood: "Brookside, Westlands, near Waiyaki Way",
    lat: -1.2592,
    lng: 36.7920,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. 2027",
    ledgerPos: 31,
    ledgerRow: "above",
    beds: "2 bed",
    description: "\u201CWhere the stars live.\u201D Gemini rises in Westlands' Brookside pocket, near Waiyaki Way, from the team behind Capricorn — with Kenya's first rooftop paddle court, a heated infinity pool, and a skyline view over the city.",
    longDescription: "Gemini pairs a quiet Brookside address with resort-grade amenities rarely found outside a hotel: a courtyard pool and garden at ground level, a co-work space and private cinema for downtime, and a rooftop that turns into Kenya's first sky-high paddle court and heated infinity pool. Built by Staroot — the team behind Capricorn in Kilimani — with Proxima Real Estate as development consultants.",
    award: {
      title: "Best Mixed-Use Development, Africa",
      badge: "Award-winning · Best Mixed-Use Development, Africa 2026–2027",
      body: "Gemini Residency has been named Best Mixed-Use Development in Africa at the International Property Awards. Staroot Real Estate says the award recognises its commitment to innovation and to raising development standards in Kenya. Gemini brings together premium residences, exceptional lifestyle amenities and everyday conveniences in one thoughtfully designed development, blending luxury, comfort and convenience.",
      source: "Five-star winner, African Property Awards 2026–2027 (Development), in association with International Property & Travel.",
      image: "assets/img/gemini-award-2026.jpg"
    },
    facts: [
      { label: "Status", value: "Under construction" },
      { label: "Unit size", value: "58 sqm gross area" },
      { label: "Developer", value: "Staroot" },
      { label: "Neighbourhood", value: "Brookside, Westlands, near Waiyaki Way" }
    ],
    specs: [
      { label: "Unit type", value: "2 bed, 2 bath, fully furnished, top floor facing CBD" },
      { label: "Parking", value: "1 car park" },
      { label: "Construction stage", value: "Structure complete" },
      { label: "Development consultant", value: "Proxima Real Estate" }
    ],
    amenities: [
      "Rooftop lounge & bar",
      "Kenya's first rooftop paddle court",
      "Heated rooftop infinity pool",
      "Rooftop barbecue terrace",
      "Courtyard pool & garden",
      "Fully equipped gym (Star Fit) & yoga studio",
      "Spa / sauna",
      "Private cinema",
      "Co-work space",
      "Children's play area",
      "Coffee shop",
      "Arrival concierge",
      "24/7 security",
      "Car parking"
    ],
    investment: [
      { label: "Average price (1 & 2 bed)", value: "KES 16.5M" },
      { label: "Average ROI", value: "11.2%" },
      { label: "Average monthly rental", value: "KES 125,000" },
      { label: "Rental growth (3 yrs)", value: "12%" },
      { label: "Price growth (3 yrs)", value: "27%" },
      { label: "Airbnb occupancy", value: "72%" },
      { label: "Payment plan", value: "30% deposit \u00B7 50% during construction \u00B7 20% on completion" }
    ],
    gallery: [
      { src: "assets/img/gemini phase 2.jpg", caption: "Artist's impression \u2014 exterior at night" },
      { src: "assets/img/gemini living room.jpg", caption: "Artist's impression \u2014 living room" },
      { src: "assets/img/gemini living room1.jpg", caption: "Artist's impression \u2014 living room, pool view" },
      { src: "assets/img/gemini kitchen.jpg", caption: "Artist's impression \u2014 kitchen" },
      { src: "assets/img/gemini bedroom.jpg", caption: "Artist's impression \u2014 bedroom" },
      { src: "assets/img/gemini balcony relaxing area.jpg", caption: "Balcony" },
      { src: "assets/img/gemini artcafte.jpg", caption: "Artist's impression \u2014 Artcaff\u00E9" },
      { src: "assets/img/gemini gym.jpg", caption: "Artist's impression \u2014 gym" },
      { src: "assets/img/gemini rooftop play pouch.jpg", caption: "Artist's impression \u2014 rooftop paddle court" },
      { src: "assets/img/gemini under construction.jpg", caption: "Under construction" }
    ],
    coverImage: "assets/img/gemini phase 2.jpg",
    artVariant: "towers",
    videos: [
      { src: "assets/video/gemini.mp4", portrait: true, label: "Amenities tour" },
      { src: "assets/video/gemini video.mp4", portrait: true, label: "Rooftop pool & lifestyle" }
    ],
    nearby: {
      dining: [
        { name: "Haandi Restaurant", note: "Westlands · Indian cuisine" },
        { name: "Fonda's", note: "Sarit Centre · Mexican" },
        { name: "Ocean Basket", note: "Seafood, near Waiyaki Way" }
      ],
      shopping: [
        { name: "Sarit Centre", note: "Westlands' anchor mall" },
        { name: "Westgate Shopping Mall", note: "80+ stores" },
        { name: "ABC Place", note: "Waiyaki Way · Shops, restaurants & offices, close to Brookside" }
      ],
      publicServices: [
        { name: "Aga Khan University Hospital", note: "Westlands" },
        { name: "MP Shah Hospital", note: "Westlands" }
      ],
      recreation: [
        { name: "Riverside Park", note: "~1.5km · Riverside Drive · Green space, picnics & walking paths" },
        { name: "Maasai Market at Sarit Centre", note: "Wednesdays · Crafts, jewellery & art" },
        { name: "Nairobi National Museum", note: "Short drive · Culture, nature & history" }
      ]
    }
  },
  {
    slug: "kai-apartments",
    audio: "assets/audio/kai-apartments.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "Where Diani meets the Indian Ocean\u2026 Kai Residency.",
    name: "Kai Residency",
    developer: "HassConsult, AYCE Investments and Studio OMT Architects",
    region: "coast",
    regionLabel: "Coast",
    neighbourhood: "Diani Beach Road, near central Diani, Carrefour and the airport",
    lat: -4.2950,
    lng: 39.5825,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. Q3 2027",
    ledgerPos: 37,
    ledgerRow: "below",
    beds: "1 bed",
    description: "Kai — \u201Cthe ultimate seaside escape\u201D — sits inland of Diani's beach strip, a Grade A development already 75% sold. Meticulously crafted 1- and 2-bedroom residences across four floors, from Kshs 10.5M, with an elevated rooftop pool and sunken lounge above the treeline.",
    longDescription: "Diani continues to draw both short-stay holidaymakers and a growing base of remote workers relocating from Nairobi. Kai is built for long stays as much as short ones — a real, serviced address, not just a holiday unit, just a short stroll to the beach. Ground-floor residences come with private gardens; upper floors share a rooftop infinity pool, sunken pool lounge and oceanview retreat cabanas.",
    facts: [
      { label: "Status", value: "Under construction \u2014 75% sold" },
      { label: "Unit size", value: "62 sqm gross area" },
      { label: "Developer", value: "HassConsult, AYCE Investments and Studio OMT Architects" },
      { label: "Neighbourhood", value: "Diani Beach Road, near central Diani, Carrefour and the airport" }
    ],
    specs: [
      { label: "Target occupancy", value: "Q3 2027" },
      { label: "Unit type", value: "One bed, one bath, fully furnished" },
      { label: "Construction stage", value: "Initial structure finished" },
      { label: "Access", value: "10 minutes from Diani Airport \u00B7 57 minutes from Mombasa International Airport via the Dongo Kundu Bypass" }
    ],
    pricing: [
      {
        type: "1 Bed Residence",
        details: [
          { label: "Price", value: "Kshs 10.5M" },
          { label: "Value on completion", value: "Kshs 12M" },
          { label: "Deposit", value: "Kshs 3.15M" },
          { label: "30 monthly instalments", value: "Kshs 210,000" },
          { label: "Completion payment", value: "Kshs 1.05M" },
          { label: "Capital gains (2 yrs)", value: "15%" },
          { label: "Rental furnished yield", value: "10%" }
        ]
      },
      {
        type: "2 Bed Residence",
        details: [
          { label: "Price", value: "Kshs 19M" },
          { label: "Value on completion", value: "Kshs 20.9M" },
          { label: "Deposit", value: "Kshs 5.7M" },
          { label: "30 monthly instalments", value: "Kshs 380,000" },
          { label: "Completion payment", value: "Kshs 1.9M" },
          { label: "Capital gains (2 yrs)", value: "10%" },
          { label: "Rental furnished yield", value: "10%" }
        ]
      }
    ],
    amenities: [
      "Rooftop infinity swimming pool",
      "Sunken pool lounge",
      "Oceanview retreat cabanas",
      "Private gardens (ground floor residences)",
      "Grade A seaside finishes"
    ],
    gallery: [
      { src: "assets/img/kai diani.jpg", caption: "Diani — seaside setting" },
      { src: "assets/img/kai aeria view.jpeg", caption: "Artist's impression — aerial view" },
      { src: "assets/img/kai living area.jpg", caption: "Artist's impression — living area" },
      { src: "assets/img/kai pool area.jpg", caption: "Pool area — evening" },
      { src: "assets/img/kai pool with view to the ocean.jpg", caption: "Rooftop pool — ocean view" },
      { src: "assets/img/kai balcon view.jpeg", caption: "Artist's impression — balcony with private bath" },
      { src: "assets/img/kai balcon view 1.jpeg", caption: "Artist's impression — balcony, ocean view" },
      { src: "assets/img/kai interior renders.jpeg", caption: "Artist's impression — bedroom, ocean view" },
      { src: "assets/img/kai diani marketing ad.jpeg", caption: "Kai Diani — The Ultimate Seaside Escape" }
    ],
    coverImage: "assets/img/kai aeria view.jpeg",
    artVariant: "coast",
    videos: [
      { src: "assets/video/kai-walkthrough.mp4" }
    ],
    nearby: {
      dining: [
        { name: "Ali Barbour's Cave Restaurant", note: "Seafood in a natural cave setting" },
        { name: "The Salty Squid", note: "Beachfront, Indian Ocean views" },
        { name: "Shashin-Ka", note: "Japanese · Sushi" },
        { name: "Tiki Bar", note: "Diani Beach Road · Cocktails & local fare" }
      ],
      shopping: [
        { name: "Diani Beach Shopping Centre", note: "Supermarket, banks & dining" },
        { name: "Carrefour Diani", note: "Central Diani" }
      ],
      publicServices: [
        { name: "Diani Beach Hospital", note: "Matuga Plaza, Diani Beach Road" }
      ],
      recreation: [
        { name: "Colobus Conservation", note: "Primate sanctuary & nature walks" },
        { name: "Kisite-Mpunguti Marine National Park", note: "Kenya's first marine park, short drive south" },
        { name: "Diani Beach", note: "Walking, swimming, watching the colobus monkeys" },
        { name: "Kaya Kinondo Sacred Forest", note: "~8km south · Sacred Digo forest, guided nature walks" },
        { name: "Leisure Lodge Golf & Country Club", note: "Diani Beach Road · 18-hole golf course" }
      ]
    }
  },
  {
    slug: "enaki",
    audio: "assets/audio/enaki.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "Beside Nairobi\u2019s Village Market\u2026 Enaki.",
    name: "Enaki",
    developer: "HassConsult",
    region: "nairobi",
    regionLabel: "Nairobi",
    neighbourhood: "Village Market, near the UN embassies",
    lat: -1.222769,
    lng: 36.786828,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. Q4 2028",
    ledgerPos: 77,
    ledgerRow: "above",
    beds: "1 bed",
    description: "\u201CThe art of the possible.\u201D Enaki is a 22-acre mixed-use town on Red Hill Road, right on the edge of Nyari, Gigiri and Kitisuru — a walkable district anchored by a 6.3-acre botanical garden on one end and a retail Town Square on the other, with the residences woven between.",
    longDescription: "Enaki takes its name from Enso, the Japanese zen symbol for the circle of togetherness, and Koiyaki, a Maasai name meaning \u201Cone of a good heart.\u201D Set within the UN-approved \u201Cblue zone,\u201D the 22-acre masterplan runs from the Five Senses Botanical Garden at one end, through the Living Parkside and Living Townside residences, to the Town Square at the other \u2014 all connected by the pedestrian Enaki Walk and the Enso Bridge. Living Townside's 1- and 2-bed residences sit closest to the Town Square, with access to a fitness pool, zen pool, gym, dance studio, screening room and sports lounge.",
    facts: [
      { label: "Status", value: "Under construction" },
      { label: "Target", value: "Q4 2028" },
      { label: "Unit size", value: "63 sqm gross area" },
      { label: "Developer", value: "HassConsult" },
      { label: "Neighbourhood", value: "Village Market, near the UN embassies" }
    ],
    specs: [
      { label: "Target occupancy", value: "Q4 2028" },
      { label: "Unit type", value: "One bed, one bath, fully furnished" },
      { label: "Development scale", value: "22 acres \u2014 Five Senses Botanical Garden (6.3 acres) \u00B7 residential resort (9.6 acres) \u00B7 Town Square (6.2 acres)" },
      { label: "Coordinates", value: "-1.222769, 36.786828" },
      { label: "Project team", value: "Architect: Bowman & Associates \u00B7 Project manager: Limojade Management \u00B7 Botanical garden master planner: iGreens, Spain" }
    ],
    amenities: [
      "Five Senses Botanical Garden (6.3 acres)",
      "Enaki Walk & Enso Bridge",
      "The Duka convenience store",
      "Business Hub & Reading Room",
      "Dance Studio & Screening Room",
      "Sports Lounge",
      "Gymnasium & Juice Bar",
      "19m Fitness Pool",
      "Zen Pool with steam room & sauna",
      "Leisure Pool & Play Pod",
      "Anko Forest",
      "Town Square \u2014 50+ retail outlets",
      "Grand reception lobby & concierge",
      "Golf cart route"
    ],
    gallery: [
      { src: "assets/img/enaki.jpeg", caption: "Artist's impression — landscaped garden walk" },
      { src: "assets/img/enaki aerial view.jpeg", caption: "Artist's impression — aerial view" },
      { src: "assets/img/enaki apartment view.jpeg", caption: "Artist's impression — exterior, entrance" }
    ],
    coverImage: "assets/img/enaki apartment view.jpeg",
    artVariant: "towers",
    videos: [
      { src: "assets/video/enaki.mp4", label: "Walkthrough" },
      { src: "assets/video/enaki interior.mp4", label: "Interior tour", hero: false }  // heavily compressed: too soft for the homepage reel
    ],
    nearby: {
      dining: [
        { name: "Art Caffè", note: "Village Market" },
        { name: "Jiko Restaurant", note: "Tribe Hotel · Local flavours" },
        { name: "About Thyme", note: "Fine dining" },
        { name: "La Villa Restaurant & Wine Bar", note: "Italian" },
        { name: "River Café", note: "Karura Forest · Outdoor dining" }
      ],
      shopping: [
        { name: "Village Market", note: "150+ retail outlets, Carrefour anchor" },
        { name: "Friday Maasai Market", note: "Village Market parking garage · Handicrafts" },
        { name: "Two Rivers Mall", note: "~15 min via Limuru Road · East Africa's largest retail & entertainment complex" }
      ],
      publicServices: [
        { name: "MP Shah Village Medical Centre", note: "Limuru Road, ~2km" },
        { name: "Nairobi Hospital Warwick Gigiri Outpatient Centre", note: "UN Avenue, ~1.2km" }
      ],
      recreation: [
        { name: "Karura Forest", note: "Walking, cycling & waterfall trails" },
        { name: "Ozone Trampoline Park & Bowling", note: "On-site at Village Market · Trampoline park, bowling alley & cinema" }
      ]
    }
  },
  {
    slug: "sensei",
    audio: "assets/audio/sensei.mp3",
    audioPlaceholder: true,  // hides the Listen button; delete this line once the real recording replaces the placeholder file
    audioIntro: "On the shores of Nyali, Mombasa\u2026 Sensei.",
    name: "Sensei",
    developer: "HassConsult, AYCE Investments and Studio OMT Architects",
    region: "coast",
    regionLabel: "Coast",
    neighbourhood: "Nyali, Mombasa — private beach, south end of Nyali Beach, resort amenities",
    lat: -4.0600,
    lng: 39.7050,
    status: "progress",
    statusLabel: "Under construction",
    quarterLabel: "Est. Q1 2029",
    ledgerPos: 85,
    ledgerRow: "below",
    beds: "1 bed duplex",
    description: "Sensei brings Afra<span class=\"v-flag\">V</span>iva's portfolio to one of Mombasa's premier beachside locations, on a private stretch at the south end of Nyali Beach, with occupancy targeted for Q1 2029.",
    longDescription: "Nyali is Mombasa's most established residential and short-stay address, and Sensei sits on a private beach at the south end of Nyali Beach with resort-style amenities. Sensei is being built to the same serviced standard as Afra<span class=\"v-flag\">V</span>iva's Nairobi properties, giving the coast portfolio a second anchor alongside Diani.",
    facts: [
      { label: "Status", value: "Under construction" },
      { label: "Target", value: "Q1 2029" },
      { label: "Unit size", value: "130 sqm" },
      { label: "Developer", value: "HassConsult, AYCE Investments and Studio OMT Architects" },
      { label: "Neighbourhood", value: "Nyali, Mombasa — private beach, south end of Nyali Beach, resort amenities" }
    ],
    specs: [
      { label: "Target occupancy", value: "Q1 2029" },
      { label: "Unit type", value: "One bed, split-level duplex with two seaside balcony views" }
    ],
    gallery: [
      { src: "assets/img/sensei exterior beachfront.jpeg", caption: "Artist's impression — beachfront exterior at sunset" },
      { src: "assets/img/sensei aerial pool beach.jpeg", caption: "Artist's impression — aerial view, pool & beach" },
      { src: "assets/img/sensei pool night.jpeg", caption: "Artist's impression — pool at night" },
      { src: "assets/img/sensei pool terrace evening.jpeg", caption: "Artist's impression — pool terrace, evening" },
      { src: "assets/img/sensei courtyard dusk.jpeg", caption: "Artist's impression — landscaped courtyard at dusk" },
      { src: "assets/img/sensei courtyard render.jpeg", caption: "Artist's impression — courtyard, evening" },
      { src: "assets/img/sensei garden walk to beach.jpeg", caption: "Artist's impression — garden walk to the beach" },
      { src: "assets/img/sensei terrace ocean view.jpeg", caption: "Artist's impression — private terrace, ocean view" },
      { src: "assets/img/sensei duplex living room.jpeg", caption: "Artist's impression — duplex living room" },
      { src: "assets/img/sensei living room lounge.jpeg", caption: "Artist's impression — double-height living room" },
      { src: "assets/img/sensei dining kitchen.jpeg", caption: "Artist's impression — dining & kitchen" },
      { src: "assets/img/sensei bedroom ocean view.jpeg", caption: "Artist's impression — bedroom, ocean view" },
      { src: "assets/img/sensei bedroom suite.jpeg", caption: "Artist's impression — bedroom suite, balcony view" },
      { src: "assets/img/sensei workspace nook.jpeg", caption: "Artist's impression — workspace nook" },
      { src: "assets/img/sensei work studio.jpeg", caption: "Artist's impression — the work studio" },
      { src: "assets/img/sensei film lounge.jpeg", caption: "Artist's impression — the film lounge" },
      { src: "assets/img/sensei beach volleyball.jpeg", caption: "Artist's impression — beach volleyball court" },
      { src: "assets/img/sensei beachfront lifestyle.jpeg", caption: "“For the part of you that only exists by the sea.”" }
    ],
    coverImage: "assets/img/sensei exterior beachfront.jpeg",
    artVariant: "coast",
    videos: [
      { src: "assets/video/sensei.mp4", portrait: true }
    ],
    nearby: {
      dining: [
        { name: "Tamarind Mombasa", note: "Nyali waterfront · Famed for seafood" },
        { name: "Floating Island Restaurant", note: "4.5★ · Links Road · Seafood & BBQ over the water" },
        { name: "Kingston Beach Lounge", note: "Beachfront" },
        { name: "Cafesserie Mombasa", note: "All-day café dining" }
      ],
      shopping: [
        { name: "City Mall Nyali", note: "~2km" },
        { name: "Nyali Centre", note: "~2km" }
      ],
      publicServices: [
        { name: "Premiere Hospital", note: "Links Road" }
      ],
      recreation: [
        { name: "Haller Park", note: "Bamburi · Nature trails, giraffe feeding & wildlife sanctuary" },
        { name: "Mamba Village Centre", note: "Bamburi · Africa's largest crocodile farm & botanical gardens" }
      ]
    }
  },
  {
    slug: "eighth-address",
    name: "The Eighth Address",
    developer: "To be announced",
    region: "tbc",
    regionLabel: "To be announced",
    neighbourhood: "Location to be announced",
    status: "tbc",
    statusLabel: "Coming soon",
    quarterLabel: "Est. 2029",
    ledgerPos: 96,
    ledgerRow: "above",
    beds: "—",
    description: "Afra<span class=\"v-flag\">V</span>iva's portfolio keeps growing — an eighth address is on the slate, with location and developer still to be announced.",
    longDescription: "",
    facts: [],
    specs: [],
    artVariant: "tbc"
  }
];

function afravivaGetProperty(slug){
  return AFRAVIVA_PROPERTIES.find(p => p.slug === slug);
}
