export type SvgThemeId =
  | 'botanical-arch'
  | 'sun-rings'
  | 'horizon-beams'
  | 'architectural-frame'
  | 'orbital-crescent'
  | 'coastal-waves'
  | 'kintsugi-lines'
  | 'starburst-grid';

export interface InviteScheduleItem {
  time: string;
  title: string;
  location: string;
}

export interface InviteSectionPage {
  id: string;
  label: string;
  title: string;
  caption: string;
  image?: string;
  x: number;
  y: number;
  rotate?: number;
}

export interface InviteDetails {
  date: string;
  time: string;
  venue: string;
  city: string;
  address: string;
  dressCode: string;
  linerNotes: string;
  schedule: InviteScheduleItem[];
  mapNote: string;
  galleryCaptions: string[];
  canvasPages?: InviteSectionPage[];
}

export interface InviteEdition {
  slug: string;
  indexLabel: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  coverImage: string;
  inkColor: string;
  paperColor: string;
  accentColor: string;
  discColor: string;
  discInkColor: string;
  highlights: [string, string, string];
  svgTheme: SvgThemeId;
  details: InviteDetails;
}

export const INVITES_DATA: InviteEdition[] = [
  {
    slug: 'abbhi-and-tarunika',
    indexLabel: '01',
    title: 'Abbhi & Tarunika',
    category: 'Temple Wedding',
    year: '2026',
    tagline: 'Morning muhurtham and floral temple pillars in Mylapore, Chennai.',
    coverImage: '/covers/cover-01.jpg',
    inkColor: '#e9dfd1',
    paperColor: '#f4f2eb',
    accentColor: '#9c433b',
    discColor: '#9c433b',
    discInkColor: '#fff2dc',
    highlights: ['01 Muhurtham', '02 Temple Hall', '03 Interactive RSVP'],
    svgTheme: 'botanical-arch',
    details: {
      date: 'Sunday, June 15, 2026',
      time: '7:45 AM — Reception 6:00 PM',
      venue: 'Sri Rama Temple Hall',
      city: 'Mylapore, Chennai',
      address: '123 Temple Road, Mylapore, Chennai 600004',
      dressCode: 'Traditional Silk · Ivory, Terracotta & Gold',
      linerNotes:
        'Hand-drawn temple architecture and botanical vines frame this morning muhurtham edition. Guests open the card to view ceremony timings, temple directions, and reception RSVP.',
      schedule: [
        { time: '07:45', title: 'Muhurtham Ceremony', location: 'Main Mandapam' },
        { time: '09:30', title: 'Traditional Sadya Feast', location: 'Courtyard Dining' },
        { time: '18:00', title: 'Evening Reception & Music', location: 'Temple Pavilion' },
      ],
      mapNote: 'Valet parking available at the East Gopuram gate; 30 minutes from Chennai International Airport.',
      galleryCaptions: ['Temple Pillars', 'Lotus Seal', 'Evening Reception'],
      canvasPages: [
        {
          id: 'intro',
          label: '01 · 0:02',
          title: 'Opening Title',
          caption: 'Please Grace Us With Your Presence',
          image: '/pages/indigo-01.png',
          x: -560,
          y: -260,
          rotate: -1.5,
        },
        {
          id: 'cover',
          label: '02 · 0:08',
          title: 'Boxed Suite Reveal',
          caption: 'Indigo & Gold Invitation Box',
          image: '/pages/indigo-02.png',
          x: -180,
          y: -300,
          rotate: 1,
        },
        {
          id: 'blessings',
          label: '03 · 0:15',
          title: 'Elders’ Blessings',
          caption: 'Mandala & Family Tribute Page',
          image: '/pages/indigo-03.png',
          x: 200,
          y: -240,
          rotate: -1,
        },
        {
          id: 'gatefold',
          label: '04 · 0:22',
          title: 'Botanical Gatefold',
          caption: 'Layered Twilight Foliage Reveal',
          image: '/pages/indigo-04.png',
          x: 580,
          y: -280,
          rotate: 1.5,
        },
        {
          id: 'couple',
          label: '05 · 0:29',
          title: 'Couple Portrait',
          caption: 'Illustrated Forest Ceremony Cover',
          image: '/pages/indigo-05.png',
          x: -380,
          y: 220,
          rotate: 1.2,
        },
      ],
    },
  },
  {
    slug: 'jaipur-jharokha',
    indexLabel: '02',
    title: 'Jaipur Palace',
    category: 'Royal Archway',
    year: '2026',
    tagline: 'Indigo sandstone balconies and folk ensemble beneath the palace domes.',
    coverImage: '/covers/cover-02.jpg',
    inkColor: '#eef2f6',
    paperColor: '#f4f2eb',
    accentColor: '#2d4b73',
    discColor: '#2d4b73',
    discInkColor: '#f4f6fa',
    highlights: ['01 Palace Arrival', '02 Courtyard Dance', '03 Royal Banquet'],
    svgTheme: 'architectural-frame',
    details: {
      date: 'Saturday, November 14, 2026',
      time: '4:30 PM — Midnight',
      venue: 'Rambagh Courtyard',
      city: 'Jaipur, Rajasthan',
      address: 'Bhawani Singh Rd, Jaipur 302005',
      dressCode: 'Regal Festive · Indigo & Rose',
      linerNotes:
        'Inspired by Rajasthani jharokha facades and hand-painted indigo arches, this suite guides guests through the three-day palace celebration.',
      schedule: [
        { time: '16:30', title: 'Baraat Procession & Folk Welcome', location: 'North Gate' },
        { time: '18:30', title: 'Varmala Under the Domes', location: 'Central Courtyard' },
        { time: '20:30', title: 'Candlelit Royal Banquet', location: 'Diwan-i-Khas' },
      ],
      mapNote: 'Private airport transfers provided from Jaipur International Airport (JAI).',
      galleryCaptions: ['Indigo Jharokha', 'Courtyard Domes', 'Banquet Hall'],
    },
  },
  {
    slug: 'lantern-courtyard',
    indexLabel: '03',
    title: 'Lantern Courtyard',
    category: 'Mehndi Evening',
    year: '2026',
    tagline: 'Warm brass lanterns, sitar melodies, and sunset cushions in the alcove.',
    coverImage: '/covers/cover-03.jpg',
    inkColor: '#f3efe6',
    paperColor: '#f4f2eb',
    accentColor: '#2d6b5e',
    discColor: '#2d6b5e',
    discInkColor: '#f7f3e9',
    highlights: ['01 Sunset Tea', '02 Mehndi & Sitar', '03 Courtyard Supper'],
    svgTheme: 'sun-rings',
    details: {
      date: 'Friday, October 23, 2026',
      time: '4:00 PM — 10:00 PM',
      venue: 'Darbar Alcove Garden',
      city: 'Udaipur, Rajasthan',
      address: 'Lake Pichola Promenade, Udaipur 313001',
      dressCode: 'Emerald, Saffron & Warm Linen',
      linerNotes:
        'A sunlit watercolor vignette of brass lanterns and arched doorways sets an intimate tone for the welcome mehndi and acoustic sitar evening.',
      schedule: [
        { time: '16:00', title: 'Spiced Chai & Henna Artists', location: 'Archway Lounge' },
        { time: '18:00', title: 'Live Sitar & Tabla Ensemble', location: 'Lantern Alcove' },
        { time: '20:00', title: 'Lakeside Courtyard Supper', location: 'Terrace Lawn' },
      ],
      mapNote: 'Boat jetties depart City Palace pier every 15 minutes from 15:30.',
      galleryCaptions: ['Brass Lanterns', 'Watercolor Arch', 'Acoustic Sitar'],
    },
  },
  {
    slug: 'blue-dome-sangeet',
    indexLabel: '04',
    title: 'Blue Dome',
    category: 'Sangeet Night',
    year: '2026',
    tagline: 'Cobalt mandala domes and twilight birds above the palace pavilion.',
    coverImage: '/covers/cover-04.jpg',
    inkColor: '#dbe9e2',
    paperColor: '#f4f2eb',
    accentColor: '#1d3c8a',
    discColor: '#1d3c8a',
    discInkColor: '#eef4ff',
    highlights: ['01 Twilight Drinks', '02 Sangeet Stage', '03 Midnight Encore'],
    svgTheme: 'orbital-crescent',
    details: {
      date: 'Saturday, October 24, 2026',
      time: '7:00 PM — 1:30 AM',
      venue: 'Neel Mahal Pavilion',
      city: 'Jodhpur, Rajasthan',
      address: 'Mehrangarh Foothills, Jodhpur 342001',
      dressCode: 'Cocktail Festive · Cobalt & Silver',
      linerNotes:
        'Intricate mandala filigree and cobalt arches frame an evening of choreography, live percussion, and starlit dining.',
      schedule: [
        { time: '19:00', title: 'Blue-Hour Cocktails', location: 'Pavilion Balcony' },
        { time: '20:30', title: 'Family Performances & Sangeet', location: 'Main Dome' },
        { time: '22:30', title: 'Late-Night Dance Floor', location: 'Starlit Courtyard' },
      ],
      mapNote: 'Shuttle coaches depart partner hotels starting at 18:30.',
      galleryCaptions: ['Cobalt Dome', 'Mandala Filigree', 'Twilight Terrace'],
    },
  },
  {
    slug: 'thought-epiphany',
    indexLabel: '05',
    title: 'Thought & Harmony',
    category: 'Tea Ceremony',
    year: '2026',
    tagline: 'Quiet terracotta walls, morning shadows, and an intimate tea gathering.',
    coverImage: '/covers/cover-05.jpg',
    inkColor: '#c95e3d',
    paperColor: '#f4f2eb',
    accentColor: '#1e3554',
    discColor: '#1e3554',
    discInkColor: '#f7eee4',
    highlights: ['01 Morning Arrival', '02 Tea Ritual', '03 Courtyard Walk'],
    svgTheme: 'horizon-beams',
    details: {
      date: 'Sunday, November 1, 2026',
      time: '10:00 AM — 2:30 PM',
      venue: 'Serendipity Pavilion',
      city: 'Kyoto / Cultural Quarter',
      address: '88 Higashiyama-ku, Kyoto',
      dressCode: 'Architectural Minimal · Terracotta & Navy',
      linerNotes:
        'Bold woodblock-inspired contrast pairs quiet temple geometry with unhurried morning tea service.',
      schedule: [
        { time: '10:00', title: 'Quiet Garden Arrival', location: 'South Gate' },
        { time: '11:00', title: 'Ceremonial Tea Service', location: 'Main Hall' },
        { time: '12:30', title: 'Seasonal Tasting Lunch', location: 'West Veranda' },
      ],
      mapNote: 'Ten minutes on foot from Gion-Shijo Station.',
      galleryCaptions: ['Terracotta Gate', 'Morning Shadow', 'Tea Pavilion'],
    },
  },
  {
    slug: 'haveli-courtyard',
    indexLabel: '06',
    title: 'Haveli Courtyard',
    category: 'Courtyard Vows',
    year: '2026',
    tagline: 'Carved sandstone jharokhas draped in cascading courtyard vines.',
    coverImage: '/covers/cover-06.jpg',
    inkColor: '#f0e7d5',
    paperColor: '#f4f2eb',
    accentColor: '#567546',
    discColor: '#567546',
    discInkColor: '#f4f6ee',
    highlights: ['01 Morning Vows', '02 Jharokha Lunch', '03 Sunset Walk'],
    svgTheme: 'kintsugi-lines',
    details: {
      date: 'Saturday, December 5, 2026',
      time: '3:30 PM — 10:30 PM',
      venue: 'Samode Haveli',
      city: 'Jaipur, Rajasthan',
      address: 'Gangapole, Jaipur 302002',
      dressCode: 'Botanical Sandstone · Ivory & Sage',
      linerNotes:
        'Warm sandstone architecture and trailing green vines capture an afternoon of vows inside a historic haveli courtyard.',
      schedule: [
        { time: '15:30', title: 'Courtyard Welcome & Rosewater', location: 'Lower Veranda' },
        { time: '16:45', title: 'Vows Beneath the Jharokha', location: 'Central Courtyard' },
        { time: '19:00', title: 'Candlelit Haveli Dinner', location: 'Painted Hall' },
      ],
      mapNote: 'Located inside the Old City; golf-cart shuttles meet guests at Jorawar Singh Gate.',
      galleryCaptions: ['Sandstone Jharokha', 'Cascading Vines', 'Courtyard Dusk'],
    },
  },
  {
    slug: 'winter-tea-house',
    indexLabel: '07',
    title: 'Winter Tea House',
    category: 'Intimate Ceremony',
    year: '2025',
    tagline: 'A quiet winter solstice tea ceremony for twenty-four closest friends.',
    coverImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=92',
    inkColor: '#3a342c',
    paperColor: '#f4f2eb',
    accentColor: '#7c6b53',
    discColor: '#6f5f49',
    discInkColor: '#f9f5ee',
    highlights: ['01 Tea Service', '02 Acoustic Strings', '03 Fireside Note'],
    svgTheme: 'kintsugi-lines',
    details: {
      date: 'Sunday, December 21, 2025',
      time: '3:00 PM — 7:00 PM',
      venue: 'The Timber Pavilion',
      city: 'Portland, OR',
      address: '611 NW Kingston Ave, Portland, OR',
      dressCode: 'Cashmere & Wool · Neutral Palette',
      linerNotes:
        'Minimalist kintsugi-inspired linework drifts across warm cedar tones. Crafted for small-format gatherings where every guest detail feels personal and unhurried.',
      schedule: [
        { time: '15:00', title: 'Arrival & Roasted Oolong Service', location: 'Cedar Entry' },
        { time: '16:00', title: 'Intimate Vow Exchange', location: 'Hearth Room' },
        { time: '17:15', title: 'Cello Duo & Seasonal Kaiseki', location: 'Tatami Hall' },
      ],
      mapNote: 'Located inside Washington Park; heated covered walkway from the upper lot.',
      galleryCaptions: ['Cedar Hearth', 'Hand-Thrown Tea Bowl', 'Winter Rain'],
    },
  },
  {
    slug: 'new-years-symphony',
    indexLabel: '08',
    title: 'New Year’s Eve',
    category: 'Black Tie Gala',
    year: '2026',
    tagline: 'Midnight champagne, chamber orchestra, and architectural projection.',
    coverImage:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=92',
    inkColor: '#1b1d24',
    paperColor: '#f4f2eb',
    accentColor: '#63533a',
    discColor: '#23252d',
    discInkColor: '#f3ebd8',
    highlights: ['01 Gala Overture', '02 Midnight Toast', '03 Carriages & RSVP'],
    svgTheme: 'starburst-grid',
    details: {
      date: 'Thursday, December 31, 2026',
      time: '8:30 PM — 2:00 AM',
      venue: 'The Grand Rotunda',
      city: 'Chicago, IL',
      address: '78 E Washington St, Chicago, IL',
      dressCode: 'Strict Black Tie',
      linerNotes:
        'Precision starburst grids and high-contrast editorial serif type announce the final night of the year. Guests confirm table seating, champagne preferences, and late-night transport.',
      schedule: [
        { time: '20:30', title: 'Red Carpet & Champagne Tower', location: 'Marble Foyer' },
        { time: '21:30', title: 'Chamber Orchestra & Dinner', location: 'Grand Rotunda' },
        { time: '23:55', title: 'Midnight Countdown & Confetti', location: 'Dome Hall' },
      ],
      mapNote: 'Valet service at the Washington Street portico; private coat check in the East Wing.',
      galleryCaptions: ['Tiffany Dome', 'Black Tie Table', 'Midnight Overture'],
    },
  },
  {
    slug: 'maison-lumiere',
    indexLabel: '09',
    title: 'Maison Lumière',
    category: 'Launch Soirée',
    year: '2026',
    tagline: 'Architectural fragrance unveiling inside a sunlit limestone townhouse.',
    coverImage:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=92',
    inkColor: '#242924',
    paperColor: '#f4f2eb',
    accentColor: '#566454',
    discColor: '#485446',
    discInkColor: '#f4f2eb',
    highlights: ['01 Scent Notes', '02 Salon Tour', '03 Private RSVP'],
    svgTheme: 'architectural-frame',
    details: {
      date: 'Thursday, April 23, 2026',
      time: '6:00 PM — 9:30 PM',
      venue: 'Hôtel de Bourrienne',
      city: 'Paris, France',
      address: '58 Rue d’Hauteville, 75010 Paris',
      dressCode: 'Parisian Tailoring · Neutral Palette',
      linerNotes:
        'A quiet olfactory monograph presented as a tactile digital edition. Guests explore fragrance notes and reserve a bespoke engraved flacon prior to arrival.',
      schedule: [
        { time: '18:00', title: 'Champagne & Bergamot Welcome', location: 'Courtyard Salon' },
        { time: '19:00', title: 'Perfumer Talk & Blending', location: 'Library' },
        { time: '20:30', title: 'Candlelit Reception', location: 'Winter Garden' },
      ],
      mapNote: 'Metro Bonne Nouvelle (Lines 8, 9), three minutes on foot.',
      galleryCaptions: ['Limestone Courtyard', 'Engraved Flacon', 'Winter Garden'],
    },
  },
  {
    slug: 'cypress-cove',
    indexLabel: '10',
    title: 'Cypress Cove',
    category: 'Coastal Elopement',
    year: '2026',
    tagline: 'Ocean fog, redwood cliffs, and an intimate dinner for sixteen.',
    coverImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=92',
    inkColor: '#1d2d30',
    paperColor: '#f4f2eb',
    accentColor: '#3b5b61',
    discColor: '#2f4b50',
    discInkColor: '#edf5f6',
    highlights: ['01 Cliffside Path', '02 Tide Table', '03 Coastal Stay'],
    svgTheme: 'coastal-waves',
    details: {
      date: 'Saturday, August 8, 2026',
      time: '4:30 PM — 10:30 PM',
      venue: 'Post Ranch Ridge',
      city: 'Big Sur, CA',
      address: '47900 CA-1, Big Sur, CA 93920',
      dressCode: 'Coastal Layers · Slate & Sand',
      linerNotes:
        'Inspired by Pacific mist and redwood timber, Cypress Cove pairs drifting wave geometry with tide-table timings for an intimate cliffside celebration.',
      schedule: [
        { time: '16:30', title: 'Ridge Walk & Vows', location: 'Pacific Overlook' },
        { time: '18:00', title: 'Fireside Cocktails', location: 'Redwood Deck' },
        { time: '19:30', title: 'Four-Course Coastal Dinner', location: 'Glass Pavilion' },
      ],
      mapNote: 'Highway 1 south of Carmel; private shuttle from Monterey Regional Airport.',
      galleryCaptions: ['Pacific Overlook', 'Redwood Pavilion', 'Evening Fog'],
    },
  },
];

