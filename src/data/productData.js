// Realistic fictional product data for the Pulse X1 wireless headphones landing page

export const productInfo = {
  brand: 'PULSE',
  name: 'Pulse X1 Wireless',
  tagline: 'Feel Every Beat. Silence Everything Else.',
  rotatingPhrases: [
    'Silence Everything Else.',
    'Studio Spatial Audio.',
    '45 Hours Non-Stop.',
    'Pure Neon Immersion.',
  ],
  description:
    'Engineered with custom 45mm titanium drivers, adaptive hybrid noise cancellation, and plush cloud-foam ear cushions for all-day immersion.',
  price: '$299',
  originalPrice: '$349',
  rating: '4.9',
  reviewCount: '2,400+',
  finishes: [
    {
      id: 'violet',
      name: 'Cosmic Violet',
      swatch: '#7c3aed',
      glow: 'rgba(124, 58, 237, 0.45)',
      image: '/images/hero-headphones.jpg',
      imageAlt: 'Pulse X1 Wireless Over-Ear Headphones in Cosmic Violet under neon studio lighting',
    },
    {
      id: 'coral',
      name: 'Electric Coral',
      swatch: '#ff2e93',
      glow: 'rgba(255, 46, 147, 0.45)',
      image: '/images/headphones-pink.jpg',
      imageAlt: 'Pulse X1 Wireless Over-Ear Headphones in Electric Coral pink studio showcase',
    },
    {
      id: 'cyan',
      name: 'Neon Cyan',
      swatch: '#00e5ff',
      glow: 'rgba(0, 229, 255, 0.4)',
      image: '/images/headphones-studio-dark.jpg',
      imageAlt: 'Pulse X1 Wireless Over-Ear Headphones in matte stealth studio lighting',
    },
  ],
};

export const features = [
  {
    id: 'anc',
    title: 'Active Noise Cancellation',
    subtitle: 'Up to 48dB Quiet',
    description:
      'Six beam-forming microphones continuously analyze and cancel cabin rumble, street traffic, and office chatter in real time.',
    accent: 'linear-gradient(135deg, #ff2e93, #7c3aed)',
    icon: 'anc',
  },
  {
    id: 'battery',
    title: 'Long Battery Life',
    subtitle: '45 Hours Non-Stop',
    description:
      'Power through an entire week of commutes and flights on one charge, plus get 6 hours of playback from a quick 10-minute USB-C boost.',
    accent: 'linear-gradient(135deg, #ff7a3d, #ffbe0b)',
    icon: 'battery',
  },
  {
    id: 'sound',
    title: 'Premium Sound',
    subtitle: '45mm Titanium Drivers',
    description:
      'Custom acoustic chambers deliver deep, punchy bass, crisp vocals, and studio-grade spatial audio certified for Hi-Res Wireless.',
    accent: 'linear-gradient(135deg, #7c3aed, #00e5ff)',
    icon: 'sound',
  },
  {
    id: 'bluetooth',
    title: 'Bluetooth Connectivity',
    subtitle: 'Bluetooth 5.4 Multipoint',
    description:
      'Instant pairing and ultra-low latency with seamless dual-device switching between your laptop, phone, and tablet.',
    accent: 'linear-gradient(135deg, #00e5ff, #22c55e)',
    icon: 'bluetooth',
  },
];

export const galleryImages = [
  {
    id: 'neon-close',
    src: '/images/headphones-neon.jpg',
    alt: 'Close-up of wireless headphones earcups under vibrant neon blue and magenta lighting',
    tag: 'Neon Studio',
    title: 'Sculpted Acoustic Shells',
    span: 'md:col-span-2',
  },
  {
    id: 'pink-edition',
    src: '/images/headphones-pink.jpg',
    alt: 'Over-ear wireless headphones against a bold coral-pink studio backdrop',
    tag: 'Color Pop',
    title: 'Electric Coral Finish',
    span: '',
  },
  {
    id: 'yellow-flatlay',
    src: '/images/headphones-yellow.jpg',
    alt: 'Wireless over-ear headphones styled on a vibrant amber-yellow background',
    tag: 'Bold Design',
    title: 'Featherweight Ergonomics',
    span: '',
  },
  {
    id: 'dark-studio',
    src: '/images/headphones-studio-dark.jpg',
    alt: 'Matte black wireless headphones resting on a dark studio surface',
    tag: 'Precision Craft',
    title: 'Anodized Aluminum Frame',
    span: '',
  },
  {
    id: 'lifestyle-listen',
    src: '/images/headphones-lifestyle.jpg',
    alt: 'Close-up lifestyle view of over-ear headphones ready for everyday listening',
    tag: 'All-Day Comfort',
    title: 'Plush Cloud-Foam Cushions',
    span: '',
  },
  {
    id: 'travel-case',
    src: '/images/headphones-case.jpg',
    alt: 'Wireless headphones nestled inside their hard-shell protective travel case',
    tag: 'Travel Ready',
    title: 'Velvet Hard-Shell Case',
    span: 'md:col-span-2',
  },
];

export const specifications = [
  { label: 'Driver Unit', value: '45mm Custom Titanium Dynamic' },
  { label: 'Frequency Response', value: '10 Hz – 40,000 Hz (Hi-Res Audio)' },
  { label: 'Noise Cancellation', value: 'Adaptive Hybrid ANC (up to -48 dB)' },
  { label: 'Battery Life', value: '45 hrs (ANC On) / 60 hrs (ANC Off)' },
  { label: 'Fast Charging', value: '10 min charge = 6 hrs playback (USB-C)' },
  { label: 'Wireless Connectivity', value: 'Bluetooth 5.4 with Dual-Device Multipoint' },
  { label: 'Supported Codecs', value: 'LDAC, AAC, SBC, LC3' },
  { label: 'Weight & Comfort', value: '254g • Memory Foam & Anodized Aluminum' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Maya Lin',
    role: 'Music Producer',
    rating: 5,
    quote:
      'The soundstage on the Pulse X1 is unreal for wireless headphones. Crisp highs, tight bass, and zero ear fatigue even after six-hour studio sessions.',
    avatarColor: 'linear-gradient(135deg, #ff2e93, #ff7a3d)',
    initials: 'ML',
  },
  {
    id: 2,
    name: 'Jordan Brooks',
    role: 'Frequent Flyer & Designer',
    rating: 5,
    quote:
      'Took these on a 14-hour flight to Tokyo and the noise cancellation completely erased engine roar. I landed with over 65% battery still left.',
    avatarColor: 'linear-gradient(135deg, #7c3aed, #00e5ff)',
    initials: 'JB',
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'Software Engineer',
    rating: 5,
    quote:
      'Multipoint Bluetooth works effortlessly between my MacBook and phone. Plus the Cosmic Violet finish looks like a piece of art on my desk.',
    avatarColor: 'linear-gradient(135deg, #00e5ff, #22c55e)',
    initials: 'PP',
  },
];
