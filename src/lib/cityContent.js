// Per-city SEO content: intro paragraphs + FAQs rendered below the sauna list.
//
// Why this file exists: crawlers and AI answer engines need unique prose to
// extract, compare, and cite. A list of sauna cards isn't enough — each city
// page needs 100-200 words of original text about the local bathing scene plus
// answers to the questions people actually ask. That's what this file stores.
//
// Content is intentionally written once here (not pulled from a CMS) so it
// ships with the prerendered HTML. Keep each city's intro factually safe —
// talk about the scene, traditions, and what to expect rather than naming
// specific venues whose details may go stale.

export const CITY_CONTENT = {
  'portland-ct': {
    intro: ['Portland sits on the Connecticut River across from Middletown. At Brownstone Quarry, Yora Nordic Spa brings together saunas, steam rooms and pools overlooking the old quarry cliffs.'],
    faqs: [{ q: 'Where is the Nordic spa in Portland?', a: 'Yora Nordic Spa Brownstone is at 311 Brownstone Avenue in Portland, Connecticut. Its published hydrotherapy passes start at $125 per person.' }],
  },
  scotrun: {
    intro: ['Scotrun is in the Pocono Mountains of northeastern Pennsylvania. Elysian Nordic Spa plans to offer adults-only thermal bathing on 32 wooded acres.'],
    faqs: [{ q: 'When does Elysian Nordic Spa plan to open?', a: 'The operator has announced spring 2027 for its Scotrun opening. Its official site carries opening updates.' }],
  },
  london: {
    intro: [
      'Explore London sauna experiences, from outdoor and rooftop saunas to traditional banyas and social sauna studios. Find venues across Hackney, Shoreditch, Peckham, Brixton, Canary Wharf, Walthamstow and beyond. Check each venue’s address and booking page before travelling.',
      'Prices are shown in pounds sterling. Public access can mean a timed booking rather than walk-in admission, and mixed or single-gender sessions may follow different schedules. The listing access notes explain how to visit.'
    ],
    faqs: [
      { q: 'Can I visit a London sauna without a membership?', a: 'The featured London venues offer individually bookable public sessions. Memberships and multi-visit passes may also be available.' },
      { q: 'Does the London collection include cold plunges?', a: 'Yes. Use the Cold Plunge filter to find listings with confirmed immersion facilities alongside sauna access.' }
    ]
  },
  miami: {
    intro: [
      'Find saunas and bathhouses across Miami, Hollywood and Fort Lauderdale. This South Florida collection includes communal bathhouses, Russian and Finnish sauna facilities, and infrared contrast-therapy studios.',
      'Prices are shown in US dollars. Day passes and individual appointments are listed separately from memberships where confirmed. Check the address before booking: these venues span several cities, and travel times depend on your starting point.'
    ],
    faqs: [
      { q: 'Does this collection include Fort Lauderdale?', a: 'Yes. It covers Miami and Fort Lauderdale, including Hollywood between them. Each listing shows its full address and map location.' },
      { q: 'Do I need a membership?', a: 'The featured venues offer public day passes or individual service bookings. Membership options are optional; check the access notes and official booking page.' }
    ]
  },
  "detroit": {
    "intro": [
        "Explore Detroit’s sauna scene, from The Schvitz in the North End and wood-fired saunas in Islandview to BASK’s communal sauna and cold plunges in Brush Park. The wider metro collection also includes studios in Clarkston and Rochester Hills; compare addresses before planning a visit.",
        "Public access varies by venue. The Schvitz offers walk-in public hours with separate men-only, women-only and mixed sessions. Islandview Sauna Club takes online reservations. Check current schedules, swimwear requirements and what to bring before visiting."
    ],
    "faqs": [
        {
            "q": "Do I need a reservation for a sauna in Detroit?",
            "a": "The Schvitz does not require reservations during public hours. Islandview Sauna Club offers appointments through its official booking page."
        },
        {
            "q": "Are Detroit sauna sessions mixed-gender?",
            "a": "Session policies vary. The Schvitz publishes separate men-only, women-only and everyone-welcome hours; swimsuits are required during mixed sessions."
        }
    ]
},
  "grand-marais": {
    "intro": [
        "Grand Marais offers a lakeside Nordic sauna experience on Minnesota’s North Shore. Sisu + Löyly’s downtown location overlooks Lake Superior, with sauna rooms, shared relaxation areas and a bonfire area.",
        "Choose shared access or a private sauna reservation, and book ahead. Private sauna bookings still share some common areas with other guests. The operator also offers a seasonal floating sauna at Skyport Lodge; that experience is at a different location from the downtown listing."
    ],
    "faqs": [
        {
            "q": "Do Grand Marais sauna sessions require reservations?",
            "a": "Sisu + Löyly requires advance reservations. Shared and private sessions are available through its official website."
        },
        {
            "q": "Is the floating sauna at the downtown address?",
            "a": "No. The downtown sauna is at 110 2nd Ave E. The seasonal floating sauna operates at Skyport Lodge; confirm the booking location before traveling."
        }
    ]
},
  "durham": {
    "intro": [
        "Discover sauna and cold-plunge bathing in Durham, North Carolina. Sauna House Durham occupies a converted building on West Geer Street in the Central Park district, with traditional saunas, cold pools and heated lounge chairs.",
        "The bathhouse offers public visits, with private room bookings and massage available separately. Review the current booking options for the length of your visit, available times and what is included. Prices and reservation availability can change."
    ],
    "faqs": [
        {
            "q": "Can I book a sauna visit in Durham without a membership?",
            "a": "Yes. Sauna House Durham offers individual bathhouse visits as well as memberships."
        },
        {
            "q": "Does Sauna House Durham have cold plunges?",
            "a": "Yes. The shared bathhouse includes cold pools alongside traditional saunas and heated lounge chairs."
        }
    ]
},
  "greenville": {
    "intro": [
        "Explore sauna bathing in Greenville, South Carolina. Sauna House Greenville is on West Washington Street in a former ice cream building, with Finnish saunas, in-ground cold plunges, a silent salt room and heated lounge seating.",
        "Public bathhouse visits are available alongside private experiences. Infrared sessions, the Sauna Cabana, group rooms and massage have separate booking options. Use the official location page to compare what is included and confirm current admission prices before visiting."
    ],
    "faqs": [
        {
            "q": "Does Greenville have Finnish saunas and cold plunges?",
            "a": "Yes. Sauna House Greenville offers shared Finnish saunas and in-ground cold plunge pools."
        },
        {
            "q": "Are private sauna sessions available in Greenville?",
            "a": "Sauna House Greenville offers private infrared sessions and private bathhouse options. Check the official booking page for capacity, pricing and availability."
        }
    ]
},

  'san-diego': {
    intro: [
      "Explore sauna locations across San Diego and the surrounding county, from Korean spas in Kearny Mesa to private infrared studios, coastal recovery centers and North County wellness venues. Listings cover the city as well as communities including Carlsbad, Encinitas, Oceanside and Chula Vista, so check the address and map before booking.",
      "Access varies by venue. Studios offer individual sauna or contrast-therapy sessions, bathhouses sell admission, and selected hotel spas offer public wellness passes. This collection focuses on sauna and recovery destinations; ordinary gym amenities and treatment-only sauna access are excluded. Review each listing’s access notes and source links for reservation requirements, age limits and what is included. Traditional sauna, infrared sauna, steam rooms and cold plunges are listed separately when confirmed.",
    ],
    faqs: [
      { q: "Can I use a sauna in San Diego without a gym membership?", a: "Yes. Sauna studios and recovery centers offer individual appointments, and some bathhouses and fitness facilities sell public passes. Hotel spa access may require a treatment. Check each venue’s access notes before booking." },
      { q: "Does this page include North County and South Bay?", a: "Yes. The San Diego collection includes locations throughout the county, including Carlsbad, Encinitas, Oceanside, Chula Vista and nearby communities. The map and street address show the exact location." },
      { q: "Where can I find a sauna and cold plunge together?", a: "Use the Cold Plunge filter to find venues with confirmed immersion pools alongside their sauna offering. A cooling shower or cryotherapy chamber is not counted as a cold plunge." },
      { q: "What should I bring to a San Diego sauna?", a: "Check the venue’s swimwear, towel and footwear policy. Mixed-gender facilities often require swimwear, while Korean spas may have separate nude bathing areas. Bring water and confirm any age or reservation requirements." },
    ],
  },
  nyc: {
    dayTrips: [1262, 1263],
    examples: [1, 5, 8],
    intro: [
      "Compare New York City saunas by neighborhood and visit format: a bathhouse day pass, a scheduled sauna and cold-plunge session, or a private infrared appointment. Manhattan options span Flatiron, Koreatown, the East Village and downtown; Brooklyn listings include Williamsburg, Greenpoint and southern Brooklyn.",
      "This collection also includes Queens and nearby destinations outside NYC, including New Jersey and Westchester. Use the map and each venue’s address to plan the trip. A nearby map pin across the river may take longer to reach than a venue on your subway line.",
    ],
    faqs: [
      { q: "How do I find a sauna near me in New York City?", a: "Start with your neighborhood on the map, then narrow the listings using Cold Plunge, Infrared or Private. Open Details for the street address and use Directions to compare the journey from your starting point. The NYC collection also includes nearby New Jersey and Westchester venues." },
      { q: "How much does a sauna session cost in NYC?", a: "Compare the admission type as well as the price. Russian & Turkish Baths lists a single admission at $60 before sales tax and card fees, checked December 13, 2026. Bathhouse prices vary by day and arrival time; sauna studios may sell timed appointments. Memberships, introductory offers and treatments are different from a regular single visit." },
      { q: "Where can I combine a sauna and cold plunge in NYC?", a: "Bathhouse Flatiron offers saunas and cold pools as part of its day pass. Othership Flatiron offers sauna and ice-bath sessions. Use the Cold Plunge filter or the NYC sauna and cold-plunge guide below to compare locations and visit formats." },
      { q: "Can I visit without a gym membership?", a: "Yes. Bathhouse sells day passes, Othership offers single visits, and Russian & Turkish Baths sells individual admission. Private studios and other spas have their own appointment options. Review the access information for each listing rather than assuming every venue accepts walk-ins." },
      { q: "What should I bring, and are sessions coed?", a: "Policies depend on the venue and session. Bathhouse asks guests to bring a swimsuit and provides towels, slippers and lockers. Russian & Turkish Baths publishes both coed and men-only hours. Check the specific session when planning a mixed group." },
    ],
    reviewed: '2026-12-13',
    sources: [
      ['Bathhouse: day-pass inclusions and what to bring', 'https://help.abathhouse.com/hc/en-us/articles/7385776991380-What-is-included-with-a-Day-Pass'],
      ['Othership Flatiron: address, sauna, ice baths and single visits', 'https://www.othership.us/flatiron'],
      ['Russian & Turkish Baths: admission and session schedule', 'https://www.russianturkishbaths.com/hours'],
    ],
  },

  sf: {
    examples: [55, 54],
    "intro": [
        "Find San Francisco saunas and bathhouses, including Kabuki Springs & Spa in Japantown and Archimedes Banya on the southeastern waterfront. Compare communal bathing, traditional banya visits and private studio appointments by address and access format.",
        "The collection also covers Bay Area destinations outside San Francisco. Check the map before choosing a venue across the bay or farther down the peninsula. Bathing schedules and clothing policies vary, so choose a session that fits your group."
    ],
    "faqs": [
        {
            "q": "Where can I find a communal bathhouse in San Francisco?",
            "a": "Kabuki Springs & Spa offers communal bathing in Japantown. Archimedes Banya is a Russian bathhouse on the San Francisco Bay waterfront. Compare their official facilities and admission information with the listings above."
        },
        {
            "q": "Are San Francisco bathhouses coed?",
            "a": "Bathing schedules differ. Kabuki publishes a communal-bath schedule with specific admission policies. Read the schedule for your planned date rather than assuming every session is mixed-gender."
        },
        {
            "q": "Does this page include saunas outside San Francisco?",
            "a": "Yes. The wider Bay Area collection includes destinations outside the city. Each listing has a street address and map location; use Directions to compare travel time rather than distance alone."
        }
    ],
    "sources": [
        [
            "Kabuki Springs: communal-bath pricing and schedule",
            "https://kabukisprings.com/springs-pricing-info/"
        ],
        [
            "Archimedes Banya: bathhouse and visitor information",
            "https://banyasf.com/"
        ]
    ],
    "reviewed": "2026-12-13",
    "seoTitle": "San Francisco Saunas & Bathhouses: Prices & Map",
    "seoDescription": "Compare San Francisco and Bay Area saunas, banyas and communal baths. Explore locations, listed prices, admission details and booking links."
},

  chicago: {
    intro: [
      "Chicago's sauna culture is anchored by its strong Eastern European roots: Russian and Ukrainian banyas have been operating in the city for decades, with platza oak-leaf treatments and cold plunges as the centerpiece. The scene also includes Korean spas serving the large Midwest Korean community and a growing cluster of modern social bathhouses.",
      "Winters here make sauna a genuine health ritual, not just a wellness trend. Expect traditional venues to lean rugged and communal, while newer bathhouses emphasize design, ice baths, and contrast therapy. Day passes typically range from $40 to $85.",
    ],
    faqs: [
      {
        q: "How much does a sauna session cost in Chicago?",
        a: "Chicago sauna and bathhouse day passes generally fall between $40 and $85. Traditional Russian banyas and Korean spas offer all-day access on the lower end, while newer concept bathhouses with contrast circuits charge $60–$85 per session.",
      },
      {
        q: "What's the best banya in Chicago?",
        a: "Chicago has several long-running Russian and Ukrainian banyas that offer the full traditional experience — wood-fired steam rooms, cold plunges, platza treatments, and hearty food service. These are usually family-run and located in the neighborhoods with historic Eastern European communities.",
      },
      {
        q: "Are there Korean spas in Chicago?",
        a: "Yes. Chicago and its north suburbs have several Korean-style jjimjilbangs with multiple themed rooms, scrub treatments, and large communal bathing areas. These are typically open 24 hours and offer overnight stays.",
      },
      {
        q: "What should I wear to a Chicago bathhouse?",
        a: "Russian banyas and Korean spas typically have single-gender nude bathing areas plus coed common rooms that require provided shorts and a t-shirt. Modern mixed-gender bathhouses require a swimsuit throughout. Bring flip-flops for the wet areas.",
      },
      {
        q: "What should I bring to a sauna in Chicago?",
        a: "Bring a swimsuit, flip-flops, a water bottle, and a sauna hat to regulate head temperature during traditional banya sessions where ambient temperatures can exceed 200°F. Most venues provide towels; some banyas expect you to bring your own.",
      },
    ],
  },

  seattle: {
    examples: [602, 603, 604],
    "intro": [
        "Explore Seattle sauna visits, from outdoor sauna sessions to private infrared studios and spa facilities. The collection also includes Eastside locations, so distinguish Seattle addresses from Bellevue and other surrounding communities before planning a trip.",
        "Facilities can differ between branches of the same brand. Float Seattle lists infrared sessions across its locations, but its current pricing page says Bellevue’s Fire & Ice contrast service returns in early 2027. Use branch-specific booking information when cold plunge is essential to your visit."
    ],
    "faqs": [
        {
            "q": "Where can I book infrared sauna in Seattle?",
            "a": "Float Seattle lists 30-minute infrared sauna sessions at $45 across its locations, checked December 13, 2026. City Sweats also operates multiple local studios. Compare the specific branch address and services before booking."
        },
        {
            "q": "Does every Float Seattle location have cold plunge?",
            "a": "No. The current pricing page lists Fire & Ice at Greenwood, Renton and Greenlake, with Bellevue returning in early 2027. Infrared sauna and float therapy are separate services; a float tank is not a cold plunge."
        },
        {
            "q": "Does the Seattle sauna map include Bellevue?",
            "a": "Yes. The wider collection includes Eastside venues. Check the address and Directions before booking, especially when comparing locations across Lake Washington."
        }
    ],
    "sources": [
        [
            "Float Seattle: branch-specific services and current prices",
            "https://www.floatseattle.com/pricing/"
        ],
        [
            "City Sweats: studio locations",
            "https://citysweats.com/locations"
        ]
    ],
    "reviewed": "2026-12-13",
    "seoTitle": "Seattle Saunas: Outdoor, Infrared & Cold Plunges",
    "seoDescription": "Compare Seattle and Eastside saunas, outdoor sessions and private infrared studios. Explore cold plunges, prices, locations and booking links."
},

  la: {
    examples: [648],
    "intro": [
        "Compare Los Angeles saunas across Korean spas, private infrared studios and other sauna-focused venues. Wi Spa offers a Korean spa visit with hot and cold baths and sauna rooms, while private studios use appointment-based sessions.",
        "The LA collection includes destinations across the wider metro area. Start with the street address and route before comparing amenities: a venue on the opposite side of Los Angeles can mean a substantial journey. Admission, treatments and private-room bookings are separate options."
    ],
    "faqs": [
        {
            "q": "Can I visit a Los Angeles sauna without booking a treatment?",
            "a": "Wi Spa offers day passes without a treatment reservation. Its FAQ says reservations are not needed for day passes, while treatments should be booked ahead. Other venues have their own booking policies."
        },
        {
            "q": "How much does Wi Spa admission cost?",
            "a": "Wi Spa’s FAQ lists regular daily admission at $40, checked December 13, 2026. It describes access to baths, saunas and steam facilities, with towels and lockers. Treatments and parking have separate conditions."
        },
        {
            "q": "How do I find an infrared sauna near me in Los Angeles?",
            "a": "Choose Infrared in the filters and compare the map locations. Add Private if you want a private setting, then open Details for the appointment format and official booking link."
        }
    ],
    "sources": [
        [
            "Wi Spa: admission, reservations and inclusions",
            "https://wispausa.com/faqs/"
        ],
        [
            "Wi Spa: baths and sauna facilities",
            "https://wispausa.com/"
        ]
    ],
    "reviewed": "2026-12-13",
    "seoTitle": "Los Angeles Saunas: Korean Spas & Infrared Studios",
    "seoDescription": "Find Los Angeles Korean spas, bathhouses and infrared sauna studios. Compare locations, admission prices, private access and booking links."
},

  minneapolis: {
    examples: [664, 899],
    "intro": [
        "Explore Minneapolis and Twin Cities sauna visits, from communal indoor bathing to outdoor wood-fired sessions. Watershed offers a bathhouse experience with sauna, steam, hot soaking and a cold plunge; Sauna Camp offers a winter outdoor experience outside Minneapolis.",
        "Compare an indoor bathing reservation with a seasonal outdoor session before choosing. Outdoor operators may use changing or seasonal locations, and a venue in the Minneapolis collection can be outside city limits. Follow the address on your booking confirmation."
    ],
    "faqs": [
        {
            "q": "Where can I combine sauna and cold plunge in Minneapolis?",
            "a": "Watershed’s bathing reservation includes a cedar sauna, steam room, hot soaking pool and cold plunge. Sauna Camp offers wood-fired saunas and a natural lake plunge during its winter experience. These are different settings, so compare the location and visit format."
        },
        {
            "q": "How long is a Watershed bathing visit?",
            "a": "Watershed describes its bathhouse reservation as two and a half hours. Bathing is booked separately from spa and wellness services; a treatment booking does not automatically mean the same reservation."
        },
        {
            "q": "Are outdoor saunas in the Twin Cities open year-round?",
            "a": "Schedules vary by operator. Sauna Camp advertises a winter community experience near Minneapolis. Use the operator’s current calendar for seasonal venues and confirm the meeting location."
        }
    ],
    "sources": [
        [
            "Watershed: bathing reservations and facilities",
            "https://www.watershedspa.com/faq"
        ],
        [
            "Sauna Camp: winter sessions and location",
            "https://www.saunacamps.com/"
        ]
    ],
    "reviewed": "2026-12-13",
    "seoTitle": "Minneapolis Saunas: Outdoor Sessions & Bathhouses",
    "seoDescription": "Find Minneapolis and Twin Cities saunas, from indoor bathhouses to outdoor wood-fired sessions. Compare locations, prices and cold plunges."
},

  portland: {
    intro: [
      "Portland's sauna scene blends Nordic, Japanese, and wellness-studio traditions, reflecting the Pacific Northwest's broader relationship with natural therapies. You'll find Finnish-style wood saunas, Japanese onsen-inspired bathhouses, Russian banyas, and a growing number of boutique contrast bathing studios across the east and west sides.",
      "Many Portland venues emphasize quiet, meditative bathing over loud social lounges, and the city's natural surroundings give operators easy access to cold plunges and river-fed cold water. Expect day passes from $40 to $85.",
    ],
    faqs: [
      {
        q: "How much does a sauna session cost in Portland?",
        a: "Portland sauna day passes typically range from $40 to $85. Japanese onsen-style bathhouses and Nordic contrast studios sit at the higher end, while traditional Russian banyas and basic sauna-only venues are more affordable.",
      },
      {
        q: "Are there Japanese-style saunas in Portland?",
        a: "Yes. Portland has a notable Japanese onsen-inspired bathhouse scene with authentic communal bathing and cedar rooms. Expect a quieter, more meditative experience compared to Korean spas or modern social bathhouses.",
      },
      {
        q: "Is Portland good for Finnish-style saunas?",
        a: "Portland has several venues offering authentic Finnish-style wood-heated saunas with löyly (water on hot stones). The Pacific Northwest climate and proximity to cold water make the contrast bathing experience feel natural here.",
      },
      {
        q: "Do Portland saunas offer cold plunges?",
        a: "Most modern Portland bathhouses and Nordic studios pair sauna sessions with cold plunges, typically between 38°F and 50°F. A few venues use river-fed or mineral cold baths for an even more authentic experience.",
      },
      {
        q: "What should I bring to a sauna in Portland?",
        a: "Bring a swimsuit, flip-flops, a water bottle, and a sauna hat to keep your head cooler during longer sessions. Most Portland venues provide towels, robes, and basic toiletries.",
      },
    ],
  },

  denver: {
    examples: [688],
    "intro": [
        "Compare Denver sauna visits by admission type: a traditional bathhouse pass, an outdoor sauna booking or a private infrared appointment. Lake Steam Baths provides a traditional Russian bathing option in Denver, with separate scheduled days for men and women.",
        "Use the map to distinguish Denver addresses from surrounding communities. Compare the price of admission with the length of the visit and any treatment charges. A sauna appointment, a gym membership and a spa treatment may include different facilities."
    ],
    "faqs": [
        {
            "q": "Can I get a sauna day pass in Denver?",
            "a": "Lake Steam Baths publishes a $32 day pass for sauna, steam, showers, hot tub and cold plunge, checked December 13, 2026. Spa services have a separate entry-fee policy. Other listings may offer timed sessions rather than day passes."
        },
        {
            "q": "Is Lake Steam Baths coed?",
            "a": "Lake Steam publishes separate ladies’ and men’s days. Check its schedule for your intended visit; it is not a mixed-gender group booking by default."
        },
        {
            "q": "Where can I find private or infrared saunas in Denver?",
            "a": "Use the Private and Infrared filters to narrow the Denver collection. Open Details to compare the room, booking format, address and listed price, then use the venue’s booking page for available appointments."
        }
    ],
    "sources": [
        [
            "Lake Steam Baths: day-pass price, facilities and schedule",
            "https://www.lakesteam.com/"
        ]
    ],
    "reviewed": "2026-12-13",
    "seoTitle": "Denver Saunas: Day Passes, Infrared & Cold Plunges",
    "seoDescription": "Compare Denver sauna day passes, outdoor sessions and private infrared appointments. Explore prices, cold plunges, maps and official booking links."
},

  'park-city': {
    intro: [
      "Explore saunas across Park City and Salt Lake City, including South Salt Lake, Holladay, and the Heber Valley. This combined area brings together public bathhouses, private infrared studios, gym day passes, and mountain sauna venues. Use the neighborhood filter to narrow your search.",
      "Park City punches far above its weight for sauna and contrast bathing. As a world-class ski town, its recovery culture runs deep: boutique cold-plunge studios in Kimball Junction, wood-fired saunas in the Heber Valley, and some of the best hotel spas in the American West clustered around Deer Valley and Canyons Village. Twenty minutes over the pass, the town of Midway adds a rare geological bonus — a natural geothermal hot spring inside a limestone crater where you can soak year-round.",
      "The scene splits between destination resort spas — grand facilities with saunas, steam rooms, and pools attached to five-star lodges — and a newer wave of dedicated Nordic-style sauna and plunge studios serving locals and altitude-training athletes. At 7,000 feet, hydration matters even more than usual. Check each venue for current session rates and whether sauna access requires a separate booking.",
    ],
    faqs: [
      { q: "Does this area include Salt Lake City?", a: "Yes. Park City and Salt Lake City share one listing area, including South Salt Lake and Holladay. The neighborhood filter helps you find nearby options." },
      { q: "Where can I combine sauna and cold plunge in Salt Lake City?", a: "Sauna Public, Glow SLC, Elemntal Wellness, SWTHZ Sugar House, SLT Gym and PLUNJ Salt Lake offer both. Check each venue for current booking details and access conditions." },
      {
        q: "How much does a sauna session cost in Park City?",
        a: "Prices vary by venue, session length and access conditions. Check the venue booking page for the current rate and confirm that the sauna is included; a pool pass or spa treatment does not automatically include sauna access.",
      },
      {
        q: "Are there natural hot springs near Park City?",
        a: "Yes — the Homestead Crater in Midway, about 20 minutes from Park City, is a 10,000-year-old geothermal spring inside a 55-foot limestone dome. The mineral water stays around 90–96°F year-round, and you can soak, swim, or even scuba dive inside the crater.",
      },
      {
        q: "Do Park City hotel spas allow non-guests?",
        a: "Access varies by property. This directory shows hotel saunas only when a checked source confirms non-guest sauna access. Guest-only facilities and hotels with unconfirmed access stay out of public results. Check the linked access details before booking.",
      },
      {
        q: "Does altitude change how sauna feels in Park City?",
        a: "Yes. At roughly 7,000 feet, you dehydrate faster and your heart rate runs higher, so sauna sessions feel more intense than at sea level. Drink extra water, shorten your first rounds, and give yourself longer cool-down breaks — especially if you've just arrived at altitude.",
      },
      {
        q: "What should I bring to a sauna in Park City?",
        a: "Bring a swimsuit, flip-flops, a large water bottle, and a sauna hat for longer heat sessions. Winter visitors should pack warm layers for the walk between outdoor plunges and the sauna — many venues here lean into the snow-and-steam contrast.",
      },
    ],
  },

  austin: {
    intro: [
      "Explore Austin's sauna and cold plunge studios, social bathhouses, and private infrared sauna sessions. Listings cover central Austin and nearby neighborhoods, with venue-specific access details to help you plan a visit.",
      "Some venues offer a shared sauna and cold plunge circuit, while others book private rooms or include sauna access with a spa treatment. Check the venue's booking page for current prices, session lengths, and availability.",
    ],
    faqs: [
      { q: "Where can I book a sauna and cold plunge in Austin?", a: "Austin has dedicated contrast therapy venues including Sweatcity and Cøntrast. Use the cold plunge filter to find listings offering both, then check the venue's schedule before visiting." },
      { q: "Do I need a membership to use a sauna in Austin?", a: "Several studios offer single sessions or day passes. Gym and hotel sauna access varies; review each listing's access notes and confirm what your booking includes." },
      { q: "Are there private saunas in Austin?", a: "Private infrared sauna studios offer reservable sessions. Use the private amenity filter and check the venue's guest limits and booking options." },
      { q: "What should I bring to a sauna in Austin?", a: "Check the venue's instructions for swimwear, towels, footwear, and water bottles. Shared sauna and cold plunge venues generally require swimwear; private spa policies vary." },
    ],
  },

  houston: {
    intro: [
      "Houston's sauna scene reflects its role as one of the most internationally diverse cities in the US. Korean spas are the largest category, centered in the city's sizeable Korean community, followed by hotel spas, infrared studios, and a small number of traditional banyas and modern contrast bathhouses.",
      "The heat and humidity of the Gulf Coast change how sauna feels in Houston — many locals use infrared or cooler dry sessions rather than high-temperature steam. Korean spas remain the best value for first-timers, with all-day access typically running $30–$60.",
    ],
    faqs: [
      {
        q: "How much does a Korean spa cost in Houston?",
        a: "Korean spa day passes in Houston generally run from $30 to $60 for all-day access, including hot and cold pools, saunas, steam rooms, and themed jjimjilbang common rooms. Scrub treatments and massages are priced separately.",
      },
      {
        q: "What's the best Korean spa in Houston?",
        a: "Houston has several large Korean spas serving the Southwest's largest Korean community. The best depends on whether you prioritize pool and sauna variety, food service, overnight stays, or treatment menus. Most Houston-area Korean spas are open 24 hours.",
      },
      {
        q: "Are there infrared saunas in Houston?",
        a: "Yes — Houston has a growing number of infrared sauna studios offering individual or small-group sessions at lower temperatures than traditional saunas. These are popular for recovery and are generally cheaper on a per-session basis.",
      },
      {
        q: "Are Korean spas in Houston coed?",
        a: "Korean spas in Houston are single-gender in the pool and sauna areas (nude bathing) and coed in the jjimjilbang common room where everyone wears provided shorts and a t-shirt. Families meet up in the common room between bathing.",
      },
      {
        q: "What should I bring to a sauna in Houston?",
        a: "Korean spas provide towels, jjimjilbang uniforms, and basic toiletries. Bring a water bottle, flip-flops, and a sauna hat for longer sessions in the hotter themed rooms. For infrared studios, you often just need a towel and a change of clothes.",
      },
    ],
  },

  vancouver: {
    intro: [
      "Vancouver's sauna scene is shaped by the Pacific Northwest's Nordic and Japanese influences, the large Korean community in Metro Vancouver, and the city's proximity to the mountains. You'll find Korean spas with jjimjilbang common rooms, modern Scandinavian-inspired bathhouses, Japanese onsen-style venues, and infrared studios — plus full Nordic spa experiences within a short drive in the North Shore and Whistler corridor.",
      "Expect Korean spas in the CAD $35–$60 range for all-day access, and modern Nordic bathhouses at CAD $60–$120 per session. Many of Vancouver's highest-rated sauna experiences are just outside the city in the mountains.",
    ],
    faqs: [
      {
        q: "How much does a sauna cost in Vancouver?",
        a: "Vancouver sauna day passes range from around CAD $35 at Korean spas to CAD $120 at destination Nordic bathhouses. Modern downtown bathhouses and contrast studios typically sit between CAD $60–$90 per session.",
      },
      {
        q: "Are there Scandinavian spas near Vancouver?",
        a: "Yes — the North Shore mountains and the Sea-to-Sky corridor toward Whistler are home to several full Scandinavian-style outdoor spas featuring hot baths, cold plunges, saunas, and relaxation areas in forest settings. These are popular day trips from Vancouver.",
      },
      {
        q: "Are Korean spas popular in Vancouver?",
        a: "Yes — Metro Vancouver has a large Korean community and several Korean spas offering the full jjimjilbang experience, including themed rooms, large communal pools, scrub treatments, and 24-hour access.",
      },
      {
        q: "Do Vancouver saunas have cold plunges?",
        a: "Most modern bathhouses and Scandinavian spas in and around Vancouver pair sauna with cold plunge pools, typically between 4°C and 10°C (39°F–50°F). Traditional Korean spas include separate cold pools as part of their standard facilities.",
      },
      {
        q: "What should I bring to a sauna in Vancouver?",
        a: "Bring a swimsuit, flip-flops, a water bottle, and a sauna hat to regulate head temperature during longer sessions. Most Vancouver bathhouses provide towels and robes; Korean spas provide the jjimjilbang uniform and basic toiletries.",
      },
    ],
  },

  toronto: {
    examples: [818, 821, 822, 828],
    "intro": [
        "Compare Toronto saunas, bathhouses and infrared studios by location and booking format. Othership has separate Adelaide and Yorkville locations, so choose the branch as well as the session when planning your visit.",
        "The Toronto collection includes venues across the wider metro area. Use the address and map to distinguish downtown options from a longer trip outside the city. Prices are shown in Canadian dollars; compare single visits separately from introductory packages and memberships."
    ],
    "faqs": [
        {
            "q": "Where can I book sauna and cold plunge in Toronto?",
            "a": "Othership offers sauna and ice-bath experiences at its Adelaide and Yorkville locations. Use the Cold Plunge filter to compare other listed venues, then open Details for the address and official booking link."
        },
        {
            "q": "Can I visit a Toronto sauna without a membership?",
            "a": "Othership lists single visits alongside memberships and session packages. Access differs at other venues; compare a regular single session with any first-visit promotion before booking."
        },
        {
            "q": "How much does a single sauna visit cost in Toronto?",
            "a": "At Saunoa on the Toronto waterfront, CA$45 per person buys 90 minutes in the shared floating sauna with a cold plunge, before taxes and fees. Farther north, Banya No. 2 in Richmond Hill lists adult admission at CA$65. Select Single visit above to compare verified prices and session lengths."
        }
    ],
    "sources": [
        [
            "Othership: Toronto locations and booking links",
            "https://www.othership.us/locations"
        ],
        [
            "Saunoa Toronto community sessions and prices",
            "https://saunoa.ca/book/toronto"
        ],
        [
            "Banya No. 2 admission and hours",
            "https://banyarichmondhill.ca/hours-location/"
        ]
    ],
    "reviewed": "2026-12-23",
    "seoTitle": "Toronto Saunas & Bathhouses: Day Passes and Drop-In Prices",
    "seoDescription": "Compare single-visit prices, session lengths and cold plunges at Toronto saunas and bathhouses, from the waterfront to Richmond Hill. See maps and booking links."
},

  all: {
    intro: [
      "KOMMA Sauna Finder catalogs the best saunas and bathhouses across major US and Canadian cities, from traditional Russian banyas and Korean jjimjilbangs to Japanese onsen, Finnish wood saunas, and modern Nordic contrast bathing studios. Each listing includes location, price range, amenities, ratings, and the type of bathing tradition it offers.",
      "North America's sauna landscape has expanded rapidly in the last decade. Cities like Minneapolis, Seattle, and Portland lean into Nordic heritage; NYC, LA, and Toronto lead on Korean spa culture; and newer social bathhouses now exist in nearly every major metro. Browse by city below or filter by type to find your next session.",
    ],
    faqs: [
      {
        q: "How much does a sauna session typically cost in North America?",
        a: "Sauna day passes across North American cities generally range from $30 to $100. Korean spas and mobile wood-fired saunas sit at the lower end, while modern social bathhouses and destination Nordic spas occupy the top of the range.",
      },
      {
        q: "What's the difference between a Korean spa, Russian banya, and Finnish sauna?",
        a: "A Korean spa (jjimjilbang) is a multi-room complex with themed heated rooms, pools, and a coed common area. A Russian banya is a high-temperature steam room paired with cold plunges and oak-leaf platza treatments. A Finnish sauna is a wood-lined room heated to 170–200°F where you pour water on hot stones to create löyly, humid burst heat.",
      },
      {
        q: "Do you have to be naked in a sauna?",
        a: "It depends on the venue and tradition. Korean spas, Russian banyas, and Japanese onsen typically have single-gender nude bathing areas. Modern coed bathhouses and most Finnish-style public saunas require a swimsuit. Always check the rules of the specific venue before going.",
      },
      {
        q: "What should I bring to a sauna?",
        a: "A swimsuit, flip-flops, a water bottle, and a sauna hat are the essentials. A sauna hat protects your hair and helps regulate head temperature during longer or hotter sessions — it's standard in Russian and Finnish sauna traditions. Most venues provide towels, and many provide robes and toiletries.",
      },
      {
        q: "How long should a sauna session last?",
        a: "A typical sauna round is 8–15 minutes followed by a cold plunge or cool-down of 1–3 minutes, repeated 2–4 times. Total sessions usually last 60–90 minutes. New sauna-goers should start with shorter rounds and build up over time.",
      },
    ],
  },
};

export function getCityContent(slug) {
  return CITY_CONTENT[slug] || CITY_CONTENT.all;
}
