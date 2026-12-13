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
    title: 'Indigo Forest',
    category: 'Twilight Suite · Mumbai',
    year: '2026',
    tagline:
      'Deep twilight indigo and midnight violet layered with warm marigold gold and a hint of vermilion.',
    coverImage: '/collections/harsheel-and-simran/gallery-01.jpg',
    coverVideo: '/collections/harsheel-and-simran/cover.mp4',
    emergingSheets: [
      '/collections/harsheel-and-simran/gallery-03.jpg',
      '/collections/harsheel-and-simran/gallery-04.jpg',
      '/collections/harsheel-and-simran/gallery-05.jpg',
    ],
    galleryImages: [
      '/collections/harsheel-and-simran/gallery-01.jpg',
      '/collections/harsheel-and-simran/gallery-02.jpg',
      '/collections/harsheel-and-simran/gallery-03.jpg',
      '/collections/harsheel-and-simran/gallery-04.jpg',
      '/collections/harsheel-and-simran/gallery-05.jpg',
      '/collections/harsheel-and-simran/harsheel-01.jpg',
      '/collections/harsheel-and-simran/harsheel-02.jpg',
      '/collections/harsheel-and-simran/harsheel-03.jpg',
      '/collections/harsheel-and-simran/harsheel-04.jpg',
      '/collections/harsheel-and-simran/harsheel-05.jpg',
      '/collections/harsheel-and-simran/harsheel-06.jpg',
      '/collections/harsheel-and-simran/harsheel-07.jpg',
      '/collections/harsheel-and-simran/harsheel-08.jpg',
      '/collections/harsheel-and-simran/harsheel-09.jpg',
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
    slug: 'haveli-courtyard',
    indexLabel: '02',
    title: 'Haveli Courtyard',
    category: 'Fairmont · Jaipur',
    year: '2026',
    tagline:
      'Deep emerald night-sky and antique sandstone framed by miniature haveli arches with hints of rosewood and gold.',
    coverImage: '/collections/kartik-and-urvashi/haveli-01.jpg',
    coverVideo: '/collections/kartik-and-urvashi/cover.mp4',
    emergingSheets: [
      '/collections/kartik-and-urvashi/haveli-02.jpg',
      '/collections/kartik-and-urvashi/haveli-04.jpg',
      '/collections/kartik-and-urvashi/haveli-06.jpg',
    ],
    galleryImages: [
      '/collections/kartik-and-urvashi/haveli-01.jpg',
      '/collections/kartik-and-urvashi/haveli-02.jpg',
      '/collections/kartik-and-urvashi/haveli-03.jpg',
      '/collections/kartik-and-urvashi/haveli-04.jpg',
      '/collections/kartik-and-urvashi/haveli-05.jpg',
      '/collections/kartik-and-urvashi/haveli-06.jpg',
      '/collections/kartik-and-urvashi/haveli-07.jpg',
      '/collections/kartik-and-urvashi/cover-06.jpg',
      '/collections/kartik-and-urvashi/cover-03.jpg',
      '/collections/kartik-and-urvashi/event-mehendi.png',
      '/collections/kartik-and-urvashi/event-reception.png',
      '/collections/kartik-and-urvashi/haveli-hero.png',
    ],
    inkColor: '#1a2b28',
    paperColor: '#1a2b28',
    paperTextColor: '#f2e8d5',
    paperMutedColor: '#d4a848',
    accentColor: '#8c4a47',
    discColor: '#1a2b28',
    discInkColor: '#f2e8d5',
    highlights: ['01 Welcome & Mehendi', '02 Sangeet & Puja', '03 Wedding & After Party'],
    svgTheme: 'kintsugi-lines',
    details: {
      date: 'July 6 – 8, 2026',
      time: 'Three-Day Celebration',
      venue: 'Fairmont Jaipur',
      city: 'Jaipur, Rajasthan',
      address: '2 Riico, Kukas, Jaipur 302028',
      dressCode: 'Emerald, Rosewood & Antique Sandstone',
      linerNotes:
        'Hand-painted Rajasthani haveli arches and miniature courtyard portraits celebrate Kartik and Urvashi across three days at Fairmont Jaipur.',
      schedule: [
        { time: 'WED 20:00', title: 'Welcome Dinner', location: 'Aasma, Fairmont' },
        { time: 'THU 12:30', title: 'Poolside Mehendi & Sangeet', location: 'The Grand Ballroom' },
        { time: 'FRI 17:00', title: 'Wedding & After Party', location: 'Grand Ballroom & Avi' },
      ],
      mapNote: 'Private valet & royal courtyard welcome at Fairmont Jaipur.',
      galleryCaptions: [
        'Kartik & Urvashi · Cover',
        'Welcome Dinner · Aasma, Fairmont',
        'Mehendi · By the Pool',
        'Sangeet · The Grand Ballroom',
        'Puja · Gold Lounge Patio',
        'Wedding · The Grand Ballroom',
        'After Party · Avi, Fairmont',
        'Sandstone Jharokha',
        'Cascading Vines',
        'Afternoon Mehendi',
        'Evening Reception',
        'Haveli Courtyard',
      ],
    },
  },
  {
    slug: 'jaipur-jharokha',
    indexLabel: '03',
    title: 'Jaipur Palace',
    category: 'Jharokha · Jaipur',
    year: '2026',
    tagline:
      'Regal indigo washes and carved sandstone arches softened with dusty rose and hints of antique gold.',
    coverImage: '/collections/jaipur-palace/cover-02.jpg',
    emergingSheets: [
      '/collections/jaipur-palace/cover-02.jpg',
      '/collections/jaipur-palace/cover-04.jpg',
      '/collections/jaipur-palace/event-wedding.png',
    ],
    galleryImages: [
      '/collections/jaipur-palace/cover-02.jpg',
      '/collections/jaipur-palace/cover-04.jpg',
      '/collections/jaipur-palace/event-sangeet.png',
      '/collections/jaipur-palace/event-wedding.png',
      '/collections/jaipur-palace/jharokha-footer.png',
      '/collections/jaipur-palace/envelope-liner.png',
    ],
    inkColor: '#1a3354',
    paperColor: '#1a3354',
    paperTextColor: '#f6f1e6',
    paperMutedColor: '#d4a848',
    accentColor: '#2d4b73',
    discColor: '#1a3354',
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
    slug: 'abbhi-and-tarunika',
    indexLabel: '04',
    title: 'Abbhi & Tarunika',
    category: 'Kanjivaram · Mylapore',
    year: '2026',
    tagline:
      'Warm cotton ivory and temple terracotta accented with botanical sage and a touch of burnished gold.',
    coverImage: '/collections/abbhi-and-tarunika/cover-01.jpg',
    emergingSheets: [
      '/collections/abbhi-and-tarunika/cover-01.jpg',
      '/collections/abbhi-and-tarunika/haveli-hero.png',
      '/collections/abbhi-and-tarunika/ritual-kalash-lamp.png',
    ],
    galleryImages: [
      '/collections/abbhi-and-tarunika/cover-01.jpg',
      '/collections/abbhi-and-tarunika/cover-05.jpg',
      '/collections/abbhi-and-tarunika/cover-06.jpg',
      '/collections/abbhi-and-tarunika/haveli-hero.png',
      '/collections/abbhi-and-tarunika/editorial-margins.png',
      '/collections/abbhi-and-tarunika/ritual-kalash-lamp.png',
      '/collections/abbhi-and-tarunika/card-toile-back.png',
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
];
