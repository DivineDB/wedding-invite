export type GuestSide = "all" | "bride" | "groom" | "vip";

export type RitualEmblemType = "mehendi" | "sangeet" | "pheras" | "reception";

export interface PaletteSwatch {
  hex: string;
  name: string;
  fabric: string;
  tip: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span: "wide" | "portrait";
  focalPoint?: "top" | "center" | "bottom";
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  isoStart: string;
  isoEnd: string;
  venueName: string;
  venueCity: string;
  venueSnippet: string;
  venueAddress: string;
  mapsUrl: string;
  ritualEmblem: RitualEmblemType;
  dressCodeTitle: string;
  dressCodeNote: string;
  paletteHexes: [PaletteSwatch, PaletteSwatch, PaletteSwatch, PaletteSwatch];
  allowedSides: GuestSide[];
  storyMood: string;
  storyNote: string;
}

export interface WeddingConfig {
  couple: {
    groomFirst: string;
    groomFull: string;
    brideFirst: string;
    brideFull: string;
    monogram: string;
    hashtag: string;
  };
  parents: {
    brideParents: string;
    groomParents: string;
    blessingLine: string;
  };
  sacredPrelude: {
    ganeshInvocation: string;
    auspiciousHeader: string;
    sanskritVerse: string;
    sanskritTranslation: string;
  };
  datesDisplay: string;
  locationsDisplay: string;
  countdownTargetIso: string;
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
  travelConcierge: {
    airportTransfer: {
      title: string;
      contactName: string;
      phone: string;
      note: string;
    };
    hotelCheckIn: {
      property: string;
      checkInTime: string;
      checkOutTime: string;
      code: string;
      note: string;
    };
    hospitalityDesk: {
      name: string;
      phone: string;
      whatsappUrl: string;
      hours: string;
    };
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    groomFirst: "Rishab",
    groomFull: "Rishab Joshi",
    brideFirst: "Pragati",
    brideFull: "Pragati Joshi",
    monogram: "P & R",
    hashtag: "#PragatiWedsRishab",
  },
  parents: {
    brideParents: "Smt. Rekha Joshi & Shri Sunil Kumar Joshi",
    groomParents: "Smt. Sunita & Shri Mahesh Joshi",
    blessingLine:
      "With the blessings of their ancestors and families, joyfully invite you to share in the wedding celebrations of",
  },
  sacredPrelude: {
    ganeshInvocation: "|| श्री गणेशाय नमः ||",
    auspiciousHeader: "Shubh Vivah · Auspicious Union",
    sanskritVerse:
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    sanskritTranslation:
      "May Lord Ganesha illuminate these three days with grace, harmony, and enduring joy.",
  },
  datesDisplay: "February 19 – 21, 2027",
  locationsDisplay: "Shahdol, Madhya Pradesh · Satara, Maharashtra",
  countdownTargetIso: "2027-02-20T17:30:00+05:30",
  events: [
    {
      id: "mehendi-sundowner",
      title: "Mehendi & Sundowner",
      subtitle: "Henna, Marigolds & Acoustic Folk",
      date: "Friday, February 19, 2027",
      time: "1:30 PM – 5:30 PM",
      isoStart: "2027-02-19T13:30:00+05:30",
      isoEnd: "2027-02-19T17:30:00+05:30",
      venueName: "Rajbagh Heritage Lawns",
      venueCity: "Shahdol",
      venueSnippet: "Sun-dappled sandstone lawns framed by neem & marigold canopies",
      venueAddress: "Shahdol, Madhya Pradesh 484001",
      mapsUrl: "https://maps.google.com/?q=Shahdol+Madhya+Pradesh",
      ritualEmblem: "mehendi",
      dressCodeTitle: "Sunlit Botanicals & Handloom",
      dressCodeNote:
        "Breezy Chanderi silks, linen kurtas, or floral organza suited for an afternoon courtyard gathering.",
      paletteHexes: [
        {
          hex: "#6B8E23",
          name: "Mehendi Olive",
          fabric: "Handwoven Chanderi",
          tip: "Pair raw olive silk with antique pearl studs or hand-block borders.",
        },
        {
          hex: "#D99B26",
          name: "Marigold Ochre",
          fabric: "Crinkled Tissue",
          tip: "Warm saffron-gold catches the late-afternoon Shahdol sun.",
        },
        {
          hex: "#8A3B2B",
          name: "Terracotta Rust",
          fabric: "Dabu Block-Print",
          tip: "Ideal for block-printed dupattas, bandis, or tailored kurtas.",
        },
        {
          hex: "#F6EFE2",
          name: "Cotton Ivory",
          fabric: "Mulmul & Kota Doria",
          tip: "Keep the base airy in unbleached cotton or delicate chikankari.",
        },
      ],
      allowedSides: ["all", "bride", "vip"],
      storyMood: "Afternoon Courtyard · Shahdol",
      storyNote:
        "Fresh Sojat henna, cardamom chai in clay kulhads, and folk strings drifting through the neem shade as two families first gather under one sky.",
    },
    {
      id: "sangeet-night",
      title: "Sangeet Night",
      subtitle: "Torchlit Music, Dance & Revelry",
      date: "Friday, February 19, 2027",
      time: "7:30 PM Onwards",
      isoStart: "2027-02-19T19:30:00+05:30",
      isoEnd: "2027-02-19T23:45:00+05:30",
      venueName: "Rajbagh Heritage — Durbar Courtyard",
      venueCity: "Shahdol",
      venueSnippet: "Candlelit colonnade courtyard beneath carved durbar balconies",
      venueAddress: "Shahdol, Madhya Pradesh 484001",
      mapsUrl: "https://maps.google.com/?q=Shahdol+Madhya+Pradesh",
      ritualEmblem: "sangeet",
      dressCodeTitle: "Midnight Indigo & Zari",
      dressCodeNote:
        "Velvet bandhgalas, metallic tissue sarees, or sculpted silhouettes made for dancing under the stars.",
      paletteHexes: [
        {
          hex: "#1E3A8A",
          name: "Cobalt Indigo",
          fabric: "Silk Velvet & Zardozi",
          tip: "Deep royal indigo velvet or silk with antique zardozi embroidery.",
        },
        {
          hex: "#5A1F2E",
          name: "Royal Mulberry",
          fabric: "Crushed Silk Brocade",
          tip: "Rich wine tones glow beside courtyard brass mashals.",
        },
        {
          hex: "#C59B43",
          name: "Antique Gold",
          fabric: "Brushed Zari Tissue",
          tip: "Luminous gold tissue drapes or statement polki accents.",
        },
        {
          hex: "#1C1917",
          name: "Charcoal Ink",
          fabric: "Structured Raw Silk",
          tip: "Tailored obsidian-charcoal achkans or structured evening jackets.",
        },
      ],
      allowedSides: ["all", "bride", "groom", "vip"],
      storyMood: "Starlit Durbar · Shahdol",
      storyNote:
        "As dusk settles over the courtyard pavilions, carved arches awaken to dholak beats, rehearsed family choreographies, and celebratory toasts lasting past midnight.",
    },
    {
      id: "royal-baraat-pheras",
      title: "Royal Baraat & Pheras",
      subtitle: "Sacred Vows Under the Heritage Chhatri",
      date: "Saturday, February 20, 2027",
      time: "5:30 PM – 9:30 PM",
      isoStart: "2027-02-20T17:30:00+05:30",
      isoEnd: "2027-02-20T21:30:00+05:30",
      venueName: "Ajinkyatara Heritage — Mughal Gardens",
      venueCity: "Satara",
      venueSnippet: "Carved sandstone chhatri mandap beside reflection pools",
      venueAddress: "Satara, Maharashtra 415001",
      mapsUrl: "https://maps.google.com/?q=Satara+Maharashtra",
      ritualEmblem: "pheras",
      dressCodeTitle: "Heirloom Heritage",
      dressCodeNote:
        "Traditional Banarasi weaves, Kanjeevaram silks, and classic achkans. Kindly reserve stark black for the evening gala.",
      paletteHexes: [
        {
          hex: "#8A3B2B",
          name: "Sindoor Terracotta",
          fabric: "Banarasi Katan Silk",
          tip: "Classic vermilion and terracotta weaves honouring the sacred agni.",
        },
        {
          hex: "#D4A359",
          name: "Champagne Zari",
          fabric: "Kanjeevaram Silk",
          tip: "Warm champagne gold pairs effortlessly with heirloom jewellery.",
        },
        {
          hex: "#E6B8A2",
          name: "Satara Blush",
          fabric: "Chanderi Brocade",
          tip: "Soft sandstone rose inspired by Satara's heritage stone walls.",
        },
        {
          hex: "#1E3A8A",
          name: "Peacock Cobalt",
          fabric: "Jamawar & Silk Safa",
          tip: "Regal cobalt stoles or safas provide striking contrast beside marigolds.",
        },
      ],
      allowedSides: ["all", "bride", "groom", "vip"],
      storyMood: "Sacred Agni · Satara",
      storyNote:
        "From the joyous baraat procession through Satara's gardens to the quiet hush of Vedic chants around the sacred fire, seven steps bind two journeys into one.",
    },
    {
      id: "grand-reception",
      title: "Grand Reception",
      subtitle: "Black-Tie Royal Banquet & Chamber Strings",
      date: "Sunday, February 21, 2027",
      time: "7:00 PM – 11:00 PM",
      isoStart: "2027-02-21T19:00:00+05:30",
      isoEnd: "2027-02-21T23:00:00+05:30",
      venueName: "Ajinkyatara Heritage — Royal Ballroom",
      venueCity: "Satara",
      venueSnippet: "Gilded frescoed ballroom with crystal chandeliers",
      venueAddress: "Satara, Maharashtra 415001",
      mapsUrl: "https://maps.google.com/?q=Satara+Maharashtra",
      ritualEmblem: "reception",
      dressCodeTitle: "Regal Black Tie",
      dressCodeNote:
        "Tailored tuxedos, Jodhpuris, or floor-length evening gowns and contemporary silk drapes.",
      paletteHexes: [
        {
          hex: "#1C1917",
          name: "Obsidian Charcoal",
          fabric: "Barathea Wool & Silk",
          tip: "Crisp black-tie tailoring with brushed brass or gold cufflinks.",
        },
        {
          hex: "#C59B43",
          name: "Gilded Champagne",
          fabric: "Liquid Satin & Organza",
          tip: "Liquid satin or finely pleated metallic organza under crystal light.",
        },
        {
          hex: "#7A6A53",
          name: "Warm Sandstone",
          fabric: "Matka Silk & Crepe",
          tip: "Understated silent-luxury neutrals in raw silk or crepe.",
        },
        {
          hex: "#F6EFE2",
          name: "Unbleached Ivory",
          fabric: "Ivory Silk & Pearl",
          tip: "Ivory silk shirts, pocket squares, or pearl-embroidered capes.",
        },
      ],
      allowedSides: ["all", "groom", "vip"],
      storyMood: "Royal Banquet · Satara",
      storyNote:
        "Beneath gilded frescoes and crystal chandeliers, a candlelit banquet of heirloom flavours, chamber strings, and unhurried farewells.",
    },
  ],
  gallery: [
    {
      id: "prewedding-glances",
      src: "https://images.unsplash.com/photo-1788952138972-77f923c29a4c?auto=format&fit=crop&w=1000&q=85",
      alt: "Candid pre-wedding portrait of an Indian couple sharing a glance",
      caption: "Shared Glances",
      span: "wide",
      focalPoint: "center",
    },
    {
      id: "bride-solo-lehenga",
      src: "https://images.unsplash.com/photo-1787831082735-4e1beaa13f23?auto=format&fit=crop&w=900&q=85",
      alt: "Solo portrait of an Indian bride in crimson embroidered lehenga",
      caption: "Pragati · Crimson Zardozi",
      span: "portrait",
      focalPoint: "top",
    },
    {
      id: "prewedding-golden-hour",
      src: "https://images.unsplash.com/photo-1767790693205-c9f4df07a234?auto=format&fit=crop&w=900&q=85",
      alt: "Couple embracing outdoors during golden hour",
      caption: "Golden Hour Embrace",
      span: "portrait",
      focalPoint: "center",
    },
    {
      id: "prewedding-heritage",
      src: "https://images.unsplash.com/photo-1767790693521-2f5b9bcbd5dc?auto=format&fit=crop&w=900&q=85",
      alt: "Smiling Indian couple in traditional attire during a pre-wedding shoot",
      caption: "An Afternoon in Heritage",
      span: "portrait",
      focalPoint: "bottom",
    },
    {
      id: "heirloom-silk-details",
      src: "/art/gallery-heirloom-saree.jpg",
      alt: "Emerald and gold Banarasi silk saree with heirloom gold jewellery and bangles",
      caption: "Emerald & Gold Silk",
      span: "portrait",
      focalPoint: "center",
    },
    {
      id: "floral-heirloom-attire",
      src: "https://images.unsplash.com/photo-1783188223242-07c15cabbf18?auto=format&fit=crop&w=1000&q=85",
      alt: "Traditional Indian wedding attire displayed amidst vibrant floral decorations",
      caption: "Floral Heirloom Attire",
      span: "wide",
      focalPoint: "center",
    },
  ],
  travelConcierge: {
    airportTransfer: {
      title: "Chauffeur & Venue Transfers",
      contactName: "Raghavendra Singh (Transport Lead)",
      phone: "+91 98200 41290",
      note: "Complimentary sedans from Shahdol & Satara arrival points, plus curated coach transfers between venues on Feb 20.",
    },
    hotelCheckIn: {
      property: "Rajbagh Heritage (Shahdol) & Ajinkyatara Heritage (Satara)",
      checkInTime: "12:00 PM (Early check-in prioritized)",
      checkOutTime: "11:00 AM",
      code: "PRAGATIRISHAB27",
      note: "Present your Royal Entry Pass or mention code PRAGATIRISHAB27 at the Palace Concierge Desk.",
    },
    hospitalityDesk: {
      name: "Pragati & Rishab Hospitality Desk",
      phone: "+91 98200 55108",
      whatsappUrl:
        "https://wa.me/919820055108?text=Namaste!%20I%20have%20a%20question%20regarding%20%23PragatiWedsRishab.",
      hours: "Daily · 8:00 AM – 10:00 PM IST",
    },
  },
};
