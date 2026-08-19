export type TimelineEvent = {
  name: string;
  date: string;
  time: string;
  dressCode: string[];
  venueName: string;
  venueCity: string;
  mapLink: string;
  description: string;
  image: string[];
  icon: string;
  accent: string;
  extra?: string[];
};

export type Blessing = {
  title: string;
  image: string[];
  message: string;
};

export type WeddingData = {
  couple: {
    brideName: string;
    groomName: string;
    brideFullName: string;
    groomFullName: string;
    weddingDate: string;
    weddingDateISO: string;
    tagline: string;
  };
  family: {
    name: string;
    hometown: string;
    phoneNumber: string;
    whatsappNumber: string;
    brideFather: string;
    brideMother: string;
    groomFather: string;
    groomMother: string;
    /** Paternal uncles (kaka) of the bride, listed on the invitation. */
    elders: string[];
  };
  venue: {
    name: string;
    city: string;
    fullAddress: string;
    mapLink: string;
  };
  music: {
    tracks: {
      intro: {
        title: string;
        src: string;
      };
      couple: {
        title: string;
        src: string;
      };
      timeline: {
        title: string;
        src: string;
      };
      thanks: {
        title: string;
        src: string;
      };
    };
  };
  intro: {
    shloka: string;
    meaning: string;
    ganeshaImage: string[];
    riddhiSiddhiImage: string[];
  };
  blessings: Blessing[];
  timeline: TimelineEvent[];
  gallery: {
    couple: string[];
    family: string[];
  };
  brand: {
    invitationTitle: string;
    seoTitle: string;
    seoDescription: string;
  };
};

export const weddingData: WeddingData = {
  couple: {
    brideName: 'શ્વેતા',
    groomName: 'જીગર',
    brideFullName: 'શ્વેતા જીતુભાઈ ડાંખરા',
    groomFullName: 'જીગરકુમાર તુલસીભાઈ ગોલકિયા',
    weddingDate: '24 નવેમ્બર 2026',
    weddingDateISO: '2026-11-24T17:00:00+05:30',
    tagline: 'બે આત્મા, એક પવિત્ર વચન',
  },
  family: {
    name: 'ડાંખરા પરિવાર',
    hometown: 'તારસમિયા',
    phoneNumber: '+91 98249 67251',
    whatsappNumber: '919824967251',
    brideFather: 'જીતુભાઈ નાગજીભાઈ ડાંખરા',
    brideMother: 'હીરાબેન જીતુભાઈ ડાંખરા',
    groomFather: 'તુલસીભાઈ ગોલકિયા',
    groomMother: 'કસ્તુરબેન તુલસીભાઈ ગોલકિયા',
    elders: [
      'રમેશભાઈ રણછોડભાઈ ડાંખરા',
      'સુરેશભાઈ શામજીભાઈ ડાંખરા',
      'હસમુખભાઈ જીવરાજભાઈ ડાંખરા',
      'રમેશભાઈ ડુંગરશીભાઈ ડાંખરા',
      'હિંમતભાઈ મકોડભાઈ ડાંખરા',
      'જીતુભાઈ વલ્લભભાઈ ડાંખરા',
    ],
  },
  venue: {
    name: 'શિવ ફાર્મ',
    city: 'સુરત',
    fullAddress: 'શિવ ફાર્મ, સુરત, ગુજરાત, ભારત',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
  },
  music: {
    tracks: {
      intro: {
        title: 'વક્રતુંડ મહાકાય - સૌમ્ય વાદ્યસંગીત',
        src: '/music/intro-ganesh.mp3?v=inst3',
      },
      couple: {
        title: 'કેસરિયા વાદ્યસંગીત',
        src: '/music/couple-romance.mp3?v=inst3',
      },
      timeline: {
        title: 'શરણાઈ + સંતૂર વાદ્યસંગીત',
        src: '/music/timeline-celebration.mp3?v=inst3',
      },
      thanks: {
        title: 'પિયાનો વાદ્યસંગીત',
        src: '/music/thanks-blessing.mp3?v=inst3',
      },
    },
  },
  intro: {
    shloka: 'વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ, નિર્વિઘ્નં કુરુ મે દેવ સર્વ-કાર્યેષુ સર્વદા.',
    meaning:
      'હે ગણેશજી, અમારા દરેક શુભ કાર્યમાં આવતી બાધાઓ દૂર કરો અને બુદ્ધિ, શાંતિ તથા સમૃદ્ધિના આશીર્વાદ આપો.',
    ganeshaImage: ['/wedding/ganpati-bapa.jpg'],
    riddhiSiddhiImage: ['/wedding/ganpati-bapa.jpg'],
  },
  blessings: [
    {
      title: 'મા ખોડિયાર',
      image: ['/wedding/ma-khodiyar.jpg?v=2'],
      message: 'મા ખોડિયારના આશીર્વાદથી આ નવી યાત્રામાં સાહસ, શાંતિ અને ખુશી સદૈવ બની રહે.',
    },
    {
      title: 'મા મેલડી',
      image: ['/wedding/ma-meldi.jpg?v=2'],
      message: 'મા મેલડીના કૃપા-આશીર્વાદથી ઘરમાં સમૃદ્ધિ, સક્ષમતા અને લગાતાર પ્રેમ વરસતો રહે.',
    },
  ],
  timeline: [
    {
      name: 'મંડપ મુહૂર્ત',
      date: '23 નવેમ્બર 2026',
      time: 'સવારે',
      dressCode: ['પરંપરાગત કુર્તા', 'સાડી'],
      venueName: 'શિવ ફાર્મ',
      venueCity: 'સુરત',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'આશીર્વાદના સુવર્ણ છત્ર હેઠળ પવિત્ર શરૂઆત.',
      image: ['/wedding/ganpati-bapa.jpg', '/wedding/1C4A8309.JPG'],
      icon: 'mandap',
      accent: 'from-gold/30 via-maroon/25 to-transparent',
    },
    {
      name: 'હળદી વિધિ',
      date: '23 નવેમ્બર 2026',
      time: 'બપોરે 2:00 વાગ્યે',
      dressCode: ['પીળો કુર્તો', 'પીળી ચોળી'],
      venueName: 'શિવ ફાર્મ',
      venueCity: 'સુરત',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'હળદી, હાસ્ય અને ઉજ્જવળ આશીર્વાદથી ભરપૂર જીવંત વિધિ.',
      image: ['/wedding/ma-meldi.jpg', '/wedding/ma-khodiyar.jpg'],
      icon: 'sun',
      accent: 'from-gold/35 via-gold-light/25 to-transparent',
    },
    {
      name: 'રાસ ગરબા રાત્રિ',
      date: '23 નવેમ્બર 2026',
      time: 'રાત્રે 8:00 વાગ્યે',
      dressCode: ['પરંપરાગત ચણિયા ચોળી', 'કુર્તા'],
      venueName: 'શિવ ફાર્મ',
      venueCity: 'સુરત',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'સંગીત, દાંડિયા અને અવિરત ઉજવણીની શાહી રાત્રિ.',
      image: ['/wedding/couple-shweta-jigar.jpg', '/wedding/1C4A8309.JPG'],
      icon: 'sparkles',
      accent: 'from-maroon/45 via-gold-light/15 to-transparent',
      extra: ['દાંડિયા', 'જીવંત સંગીત'],
    },
    {
      name: 'લગ્ન વિધિ',
      date: '24 નવેમ્બર 2026',
      time: 'હસ્તમેળાપ સાંજે 5:00 વાગ્યે | ભોજન રાત્રે 10:00 વાગ્યે',
      dressCode: ['પરંપરાગત ચોળી', 'કુર્તી', 'કુર્તા'],
      venueName: 'શિવ ફાર્મ',
      venueCity: 'સુરત',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'મંડપ નીચે પવિત્ર મિલન, આશીર્વાદ અને ઉજવણીથી ઘેરાયેલું.',
      image: ['/wedding/1C4A8309.JPG', '/wedding/couple-shweta-jigar.jpg'],
      icon: 'heart',
      accent: 'from-gold/35 via-white/15 to-transparent',
      extra: ['હસ્તમેળાપ', 'ભોજન સમારંભ'],
    },
  ],
  gallery: {
    couple: ['/wedding/couple-shweta-jigar.jpg', '/wedding/1C4A8309.JPG'],
    family: ['/wedding/1C4A8309.JPG', '/wedding/couple-shweta-jigar.jpg'],
  },
  brand: {
    invitationTitle: 'શ્વેતા અને જીગર લગ્ન નિમંત્રણ',
    seoTitle: 'શ્વેતા અને જીગર લગ્ન નિમંત્રણ | ડાંખરા × ગોલકિયા',
    seoDescription:
      'શ્વેતા જીતુભાઈ ડાંખરા અને જીગરકુમાર તુલસીભાઈ ગોલકિયા માટે ડિજિટલ લગ્ન નિમંત્રણ — દરેક પગલે આશીર્વાદ, કાર્યક્રમો અને સંગીત સાથે.',
  },
};
