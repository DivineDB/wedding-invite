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
}

export interface InviteEdition {
  slug: string;
  indexLabel: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  coverImage: string;
  coverVideo?: string;
  emergingSheets: [string, string, string];
  galleryImages: string[];
  inkColor: string;
  paperColor: string;
  paperTextColor?: string;
  paperMutedColor?: string;
  accentColor: string;
  discColor: string;
  discInkColor: string;
  highlights: [string, string, string];
  svgTheme: SvgThemeId;
  details: InviteDetails;
}

export const INVITES_DATA: InviteEdition[] = [
  {
    slug: 'harsheel-and-simran',
    indexLabel: '01',
    title: 'Harsheel & Simran',
    category: 'Nilambari · Mumbai',
    year: '2026',
    tagline:
      'An illustrated twilight suite—from Sangeet at Taj Land’s End to seaside vows in Juhu.',
    coverImage: '/pages/gallery-01.jpg',
    coverVideo: '/covers/harsheel-cover.mp4',
    emergingSheets: [
      '/pages/gallery-03.jpg',
      '/pages/gallery-04.jpg',
      '/pages/gallery-05.jpg',
    ],
    galleryImages: [
      '/pages/gallery-01.jpg',
      '/pages/gallery-02.jpg',
      '/pages/gallery-03.jpg',
      '/pages/gallery-04.jpg',
      '/pages/gallery-05.jpg',
      '/pages/harsheel-01.jpg',
      '/pages/harsheel-02.jpg',
      '/pages/harsheel-03.jpg',
      '/pages/harsheel-04.jpg',
      '/pages/harsheel-05.jpg',
      '/pages/harsheel-06.jpg',
      '/pages/harsheel-07.jpg',
      '/pages/harsheel-08.jpg',
      '/pages/harsheel-09.jpg',
    ],
    inkColor: '#1e2756',
    paperColor: '#16183a',
    paperTextColor: '#f4ebd9',
    paperMutedColor: '#d4a848',
    accentColor: '#2d4b8e',
    discColor: '#2d4b8e',
    discInkColor: '#eef4ff',
    highlights: ['01 Sangeet & Ghari', '02 Cocktails & Haldi', '03 Seaside Vows'],
    svgTheme: 'orbital-crescent',
    details: {
      date: 'September 23 – 24, 2026',
      time: 'Two-Day Celebration',
      venue: 'Taj Land’s End & JW Marriott',
      city: 'Mumbai, India',
      address: 'Bandstand Promenade, Bandra West, Mumbai',
      dressCode: 'Twilight Indigo, Saffron & Vermilion',
      linerNotes:
        'A complete multi-page illustrated story following Harsheel and Simran from the boxed indigo reveal through elders’ blessings, twilight foliage gatefold, and seaside celebrations.',
      schedule: [
        { time: 'FRI 11:00', title: 'Garden View Mehndi', location: 'Taj Land’s End' },
        { time: 'SAT 12:00', title: 'Mahi Ceremony', location: 'JW Marriott Juhu' },
        { time: 'SAT 19:30', title: 'Twilight Vows & Reception', location: 'Seafront Lawn' },
      ],
      mapNote: 'Valet service at both Bandra and Juhu oceanfront entrances.',
      galleryCaptions: [
        'Boxed Cover',
        'Twilight Gatefold',
        'Couple Portrait',
        'Garden Mehndi',
        'Mahi & Blessings',
        'Sangeet · Taj Land’s End',
        'Ghari & Navgrahi',
        'Engagement & Cocktails',
        'Seaside Lawns · 8pm Onwards',
        'Mala Mandap & Haldi',
        'Salcette · 10am Onwards',
        'Wedding Ceremony',
        'Grand Sangam Ballroom · JW Marriott',
        'Best Compliments · Twilight Swans',
      ],
    },
  },
  {
    slug: 'abbhi-and-tarunika',
    indexLabel: '02',
    title: 'Abbhi & Tarunika',
    category: 'Kanjivaram · Mylapore',
    year: '2026',
    tagline: 'Morning muhurtham and floral temple pillars in Mylapore, Chennai.',
    coverImage: '/covers/cover-01.jpg',
    emergingSheets: [
      '/covers/cover-01.jpg',
      '/art/haveli-hero.png',
      '/art/celebration-mandap.png',
    ],
    galleryImages: [
      '/covers/cover-01.jpg',
      '/covers/cover-05.jpg',
      '/covers/cover-06.jpg',
      '/art/haveli-hero.png',
      '/art/celebration-mandap.png',
      '/art/editorial-margins.png',
      '/art/ritual-kalash-lamp.png',
      '/art/card-toile-back.png',
    ],
    inkColor: '#e9dfd1',
    paperColor: '#f4f2eb',
    accentColor: '#9c433b',
    discColor: '#9c433b',
    discInkColor: '#fff2dc',
    highlights: ['01 Muhurtham', '02 Temple Hall', '03 Evening Reception'],
    svgTheme: 'botanical-arch',
    details: {
      date: 'Sunday, June 15, 2026',
      time: '7:45 AM — Reception 6:00 PM',
      venue: 'Sri Rama Temple Hall',
      city: 'Mylapore, Chennai',
      address: '123 Temple Road, Mylapore, Chennai 600004',
      dressCode: 'Traditional Silk · Ivory, Terracotta & Gold',
      linerNotes:
        'Hand-drawn temple architecture and botanical vines frame this morning muhurtham edition.',
      schedule: [
        { time: '07:45', title: 'Muhurtham Ceremony', location: 'Main Mandapam' },
        { time: '09:30', title: 'Traditional Sadya Feast', location: 'Courtyard Dining' },
        { time: '18:00', title: 'Evening Reception & Music', location: 'Temple Pavilion' },
      ],
      mapNote: 'Valet parking at the East Gopuram gate; 30 minutes from MAA.',
      galleryCaptions: ['Temple Pillars', 'Lotus Seal', 'Evening Reception'],
    },
  },
  {
    slug: 'jaipur-jharokha',
    indexLabel: '03',
    title: 'Jaipur Palace',
    category: 'Jharokha · Jaipur',
    year: '2026',
    tagline: 'Indigo sandstone balconies and folk ensemble beneath the palace domes.',
    coverImage: '/covers/cover-02.jpg',
    emergingSheets: [
      '/covers/cover-02.jpg',
      '/covers/cover-04.jpg',
      '/art/palace-courtyard.png',
    ],
    galleryImages: [
      '/covers/cover-02.jpg',
      '/covers/cover-04.jpg',
      '/art/palace-courtyard.png',
      '/art/event-sangeet.png',
      '/art/event-wedding.png',
      '/art/jharokha-footer.png',
      '/art/hero-indian-couple.png',
      '/art/envelope-liner.png',
    ],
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
        'Inspired by Rajasthani jharokha facades and hand-painted indigo arches.',
      schedule: [
        { time: '16:30', title: 'Baraat Procession & Folk Welcome', location: 'North Gate' },
        { time: '18:30', title: 'Varmala Under the Domes', location: 'Central Courtyard' },
        { time: '20:30', title: 'Candlelit Royal Banquet', location: 'Diwan-i-Khas' },
      ],
      mapNote: 'Private airport transfers from Jaipur International Airport (JAI).',
      galleryCaptions: ['Indigo Jharokha', 'Courtyard Domes', 'Banquet Hall'],
    },
  },
  {
    slug: 'haveli-courtyard',
    indexLabel: '04',
    title: 'Haveli Courtyard',
    category: 'Shekhawati · Mandawa',
    year: '2026',
    tagline: 'Carved sandstone jharokhas draped in cascading courtyard vines.',
    coverImage: '/covers/cover-06.jpg',
    emergingSheets: [
      '/covers/cover-06.jpg',
      '/covers/cover-03.jpg',
      '/art/event-mehendi.png',
    ],
    galleryImages: [
      '/covers/cover-06.jpg',
      '/covers/cover-03.jpg',
      '/art/event-mehendi.png',
      '/art/event-reception.png',
      '/art/story-couple.png',
      '/art/envelope-open.png',
      '/art/ganeshicon.png',
      '/art/haveli-hero.png',
    ],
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
      mapNote: 'Golf-cart shuttles meet guests at Jorawar Singh Gate.',
      galleryCaptions: ['Sandstone Jharokha', 'Cascading Vines', 'Courtyard Dusk'],
    },
  },
];
