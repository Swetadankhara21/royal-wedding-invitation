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
    phoneNumber: string;
    whatsappNumber: string;
    brideFather: string;
    brideMother: string;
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
    brideName: 'Shweta',
    groomName: 'Jigar',
    brideFullName: 'Shweta Jitubhai Dankhara',
    groomFullName: 'Jigarkumar Tulsibhai Golakiya',
    weddingDate: '24 November 2026',
    weddingDateISO: '2026-11-24T17:00:00+05:30',
    tagline: 'Two Souls, One Sacred Promise',
  },
  family: {
    name: 'Dankhara Family',
    phoneNumber: '+91 98765 43210',
    whatsappNumber: '919876543210',
    brideFather: 'Jitubhai Nagjibhai Dankhara',
    brideMother: 'Hiraben Jitubhai Dankhara',
  },
  venue: {
    name: 'Shiv Farm',
    city: 'Surat',
    fullAddress: 'Shiv Farm, Surat, Gujarat, India',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
  },
  music: {
    tracks: {
      intro: {
        title: 'Vakratunda Mahakaya – Soft Instrumental',
        src: '/music/intro-ganesh.mp3?v=inst3',
      },
      couple: {
        title: 'Kesariya Instrumental',
        src: '/music/couple-romance.mp3?v=inst3',
      },
      timeline: {
        title: 'Shehnai + Santoor Instrumental',
        src: '/music/timeline-celebration.mp3?v=inst3',
      },
      thanks: {
        title: 'Perfect Piano Instrumental',
        src: '/music/thanks-blessing.mp3?v=inst3',
      },
    },
  },
  intro: {
    shloka: 'Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarva-Kaaryeshu Sarvada.',
    meaning:
      'हे गणेश जी, हमारे हर शुभ कार्य में आने वाली बाधाओं को दूर करें और बुद्धि, शांति तथा समृद्धि का आशीर्वाद दें।',
    ganeshaImage: [
      '/wedding/ganpati-bapa.jpg',
      '/wedding/Ganpati Bappa 🙏.jpg',
    ],
    riddhiSiddhiImage: [
      '/wedding/ganpati-bapa.jpg',
      '/wedding/Ganpati Bappa 🙏.jpg',
    ],
  },
  blessings: [
    {
      title: 'Ma Khodiyar',
      image: [
        '/wedding/ma-khodiyar.jpg',
        '/wedding/Jai Maa Khodiyar – Divine Power and Blessings.jpg',
      ],
      message: 'Ma Khodiyar na aashirvad thi aa navi yatra ma sahas, shanti ane khushi sadaiv bani rahe.',
    },
    {
      title: 'Ma Meldi',
      image: [
        '/wedding/ma-meldi.jpg',
        '/wedding/New Meldi Ma 8K HD quality photo.jpg',
      ],
      message: 'Ma Meldi na krupa-aashirvad thi ghar ma samruddhi, sakshamta ane lagaatar prem varasato rahe.',
    },
  ],
  timeline: [
    {
      name: 'Mandap Muhurat',
      date: '23 November 2026',
      time: 'Morning',
      dressCode: ['Traditional Kurta', 'Saree'],
      venueName: 'Shiv Farm',
      venueCity: 'Surat',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'The sacred beginning under the golden canopy of blessings.',
      image: [
        '/wedding/ganpati-bapa.jpg',
        '/wedding/1C4A8309.JPG',
      ],
      icon: 'mandap',
      accent: 'from-gold/30 via-maroon/25 to-transparent',
    },
    {
      name: 'Haldi Ceremony',
      date: '23 November 2026',
      time: '2:00 PM',
      dressCode: ['Yellow Kurta', 'Yellow Choli'],
      venueName: 'Shiv Farm',
      venueCity: 'Surat',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'A vibrant ritual filled with turmeric, laughter, and bright blessings.',
      image: [
        '/wedding/ma-meldi.jpg',
        '/wedding/ma-khodiyar.jpg',
      ],
      icon: 'sun',
      accent: 'from-gold/35 via-amber-200/25 to-transparent',
    },
    {
      name: 'Raas Garba Night',
      date: '23 November 2026',
      time: '8:00 PM',
      dressCode: ['Traditional Chaniya Choli', 'Kurta'],
      venueName: 'Shiv Farm',
      venueCity: 'Surat',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'A royal night of music, dandiya, and endless celebration.',
      image: [
        '/wedding/couple-shweta-jigar.jpg',
        '/wedding/1C4A8309.JPG',
      ],
      icon: 'sparkles',
      accent: 'from-maroon/45 via-fuchsia-200/15 to-transparent',
      extra: ['Dandiya sticks', 'Live music'],
    },
    {
      name: 'Wedding Ceremony',
      date: '24 November 2026',
      time: 'Hastmelap 5:00 PM | Dinner 10:00 PM',
      dressCode: ['Traditional Choli', 'Kurti', 'Kurta'],
      venueName: 'Shiv Farm',
      venueCity: 'Surat',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Shiv%20Farm%20Surat',
      description: 'The sacred union beneath the mandap, wrapped in blessings and celebration.',
      image: [
        '/wedding/1C4A8309.JPG',
        '/wedding/couple-shweta-jigar.jpg',
      ],
      icon: 'heart',
      accent: 'from-gold/35 via-white/15 to-transparent',
      extra: ['Hastmelap', 'Dinner celebration'],
    },
  ],
  gallery: {
    couple: [
      '/wedding/couple-shweta-jigar.jpg',
      '/wedding/1C4A8309.JPG',
    ],
    family: [
      '/wedding/1C4A8309.JPG',
      '/wedding/couple-shweta-jigar.jpg',
    ],
  },
  brand: {
    invitationTitle: 'Shweta and Jigar Wedding Invitation',
    seoTitle: 'Shweta & Jigar Wedding Invitation | Dankhara × Golakiya',
    seoDescription:
      'Digital wedding invitation for Shweta Jitubhai Dankhara and Jigarkumar Tulsibhai Golakiya — with blessings, functions, and music for every step.',
  },
};
