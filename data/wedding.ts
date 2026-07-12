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
    weddingDate: string;
    weddingDateISO: string;
    tagline: string;
  };
  family: {
    name: string;
    phoneNumber: string;
    whatsappNumber: string;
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
    weddingDate: '24 November 2026',
    weddingDateISO: '2026-11-24T17:00:00+05:30',
    tagline: 'Two Souls, One Sacred Promise',
  },
  family: {
    name: 'Dankhara Family',
    phoneNumber: '+91 98765 43210',
    whatsappNumber: '919876543210',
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
        title: 'Vakratunda Mahakaya - Soft Instrumental',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      },
      couple: {
        title: 'Kesariya - Instrumental',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      },
      timeline: {
        title: 'Shehnai + Santoor Instrumental',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      },
      thanks: {
        title: 'Perfect - Piano Instrumental',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      },
    },
  },
  intro: {
    shloka: 'Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarva-Kaaryeshu Sarvada.',
    meaning:
      'हे गणेश जी, हमारे हर शुभ कार्य में आने वाली बाधाओं को दूर करें और बुद्धि, शांति तथा समृद्धि का आशीर्वाद दें।',
    ganeshaImage: [
      '/wedding/ganpati-bapa.jpg',
    ],
    riddhiSiddhiImage: [
      '/wedding/ganpati-bapa.jpg',
    ],
  },
  blessings: [
    {
      title: 'Ma Khodiyar',
      image: [
        '/wedding/ma-khodiyar.jpg',
        'https://images.unsplash.com/photo-1512229423846-ec5f0f5e2f8e?auto=format&fit=crop&w=1200&q=80',
      ],
      message: 'Ma Khodiyar na aashirvad thi aa navi yatra ma sahas, shanti ane khushi sadaiv bani rahe.',
    },
    {
      title: 'Ma Meldi',
      image: [
        '/wedding/ma-meldi.jpg',
        'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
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
        'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg?auto=compress&cs=tinysrgb&w=1200',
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
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=1200',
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
        'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/3280150/pexels-photo-3280150.jpeg?auto=compress&cs=tinysrgb&w=1200',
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
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        'https://images.pexels.com/photos/1779413/pexels-photo-1779413.jpeg?auto=compress&cs=tinysrgb&w=1200',
      ],
      icon: 'heart',
      accent: 'from-gold/35 via-white/15 to-transparent',
      extra: ['Hastmelap', 'Dinner celebration'],
    },
  ],
  gallery: {
    couple: [
      '/wedding/couple-shweta-jigar.jpg',
    ],
    family: [
      '/wedding/couple-shweta-jigar.jpg',
    ],
  },
  brand: {
    invitationTitle: 'Shweta and Jigar Wedding Invitation',
    seoTitle: 'Shweta and Jigar Wedding Invitation | Luxury Digital Invite',
    seoDescription:
      'A cinematic royal Indian wedding invitation with animated blessings, elegant timing, premium mobile-first layout, and complete editable wedding details for Shweta and Jigar.',
  },
};
