import type { HeroVariantKey } from '../utils/attribution';
import type { ProjectId } from './projects';

export type PropertyCategory =
  | 'Luxury Villas'
  | 'Family Villas'
  | 'Twin Villas'
  | 'Shophouses';

export const PROPERTY_CATEGORIES: Array<'All Properties' | PropertyCategory> = [
  'All Properties',
  'Luxury Villas',
  'Family Villas',
  'Twin Villas',
  'Shophouses',
];

export interface GalleryImage {
  src: string;
  thumbSrc: string;
  alt: string;
  width: number;
  height: number;
  thumbWidth: number;
  thumbHeight: number;
}

export interface GalleryTabData {
  id: string;
  label: string;
  images?: GalleryImage[];
  placeholder?: string;
}

export interface FloorPlanLevel {
  id: 'ground' | 'upper';
  label: string;
  summary: string;
  spaces: string[];
}

export interface RoomShowcaseItem {
  room: 'Living Room' | 'Kitchen' | 'Bedrooms' | 'Bathrooms' | 'Exterior & Backyard';
  details: string;
}

export type VillaId =
  | 'california'
  | 'oasis'
  | 'legacy'
  | 'sky'
  | 'regency'
  | 'berkshire'
  | 'jasmine'
  | 'shophouse';

export interface VillaData {
  id: VillaId;
  name: string;
  category: PropertyCategory;
  projects: ProjectId[];
  descriptor: string;
  builtArea: string;
  buildingDimensions: string;
  lotSize: string;
  lotDimensions: string;
  floors: string;
  bedrooms: number;
  bathrooms: number;
  parking: string;
  price: string;
  availability: string;
  cardImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  walkthrough?: {
    embedUrl: string;
    title: string;
    posterSrc: string;
    posterWidth: number;
    posterHeight: number;
  };
  vrTour: {
    available: boolean;
    status: string;
    note: string;
  };
  floorPlans: FloorPlanLevel[];
  roomHighlights: RoomShowcaseItem[];
  tabs: GalleryTabData[];
  description: string;
}

export const VILLAS: VillaData[] = [
  {
    id: 'california',
    name: 'California Villa',
    category: 'Luxury Villas',
    projects: ['angkor-chey'],
    descriptor:
      'Resort-style estate living with a private pool. The largest residence in the collection.',
    builtArea: '598 m²',
    buildingDimensions: '16m × 24m',
    lotSize: '600 m²',
    lotDimensions: '20m × 30m',
    floors: '2 Floors (Ground & Upper Floor)',
    bedrooms: 4,
    bathrooms: 5,
    parking: 'Multi-car covered garage & private driveway',
    price: '$750,000',
    availability: 'Available · Selected Plots & Build-to-Order',
    cardImage: {
      src: '/_astro/california-villa-exterior-01.webp',
      alt: 'California Villa exterior with private landscaped yard and swimming pool',
      width: 1200,
      height: 701,
    },
    walkthrough: {
      embedUrl:
        'https://www.youtube-nocookie.com/embed/h6vs3Rybf50?autoplay=1&rel=0&modestbranding=1&playsinline=1&start=14',
      title: 'California Villa walkthrough',
      posterSrc: '/_astro/california-villa-interior-01.webp',
      posterWidth: 1600,
      posterHeight: 1066,
    },
    vrTour: {
      available: false,
      status: 'Available on Request',
      note: 'Live 1-on-1 guided video walkthroughs and virtual tour links can be arranged with our sales team.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Expansive entertaining and family living zones opening directly to the private swimming pool and garden terrace.',
        spaces: [
          'Grand Living & Formal Dining Room',
          'Dual Show & Service Kitchens',
          'Dedicated Home Office & Game Room',
          'Laundry Room & Guest Powder Bath',
          'Multi-Car Garage, Private Pool & Landscaped Yard',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Private bedroom suites with walk-in closets, en-suite bathrooms, and upper-level views over the grounds.',
        spaces: [
          'Primary Master Suite with Walk-In Closet & En-Suite Bath',
          '3 Additional Bedrooms with Walk-In Closets',
          'En-Suite & Shared Upper Bathrooms',
          'Upper Family Hallway & Terrace Overlook',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Generous double-zone living and dining areas with wide terrace glazing.',
      },
      {
        room: 'Kitchen',
        details: 'Dual-kitchen arrangement pairing an open entertainment kitchen with a practical prep kitchen.',
      },
      {
        room: 'Bedrooms',
        details: '4 spacious bedrooms, each appointed with its own walk-in closet.',
      },
      {
        room: 'Bathrooms',
        details: '5 full bathrooms finished with contemporary vanity and shower fittings.',
      },
      {
        room: 'Exterior & Backyard',
        details: 'Private swimming pool, landscaped 600 m² estate plot, and multi-car garage.',
      },
    ],
    tabs: [
      {
        id: 'exterior',
        label: 'Exterior & Backyard',
        images: [
          {
            src: '/_astro/california-villa-exterior-01.webp',
            thumbSrc: '/_astro/california-villa-exterior-01-thumb.webp',
            alt: 'California Villa exterior, photo 1',
            width: 1400,
            height: 818,
            thumbWidth: 240,
            thumbHeight: 140,
          },
          {
            src: '/_astro/california-villa-exterior-02.webp',
            thumbSrc: '/_astro/california-villa-exterior-02-thumb.webp',
            alt: 'California Villa exterior, photo 2',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-exterior-03.webp',
            thumbSrc: '/_astro/california-villa-exterior-03-thumb.webp',
            alt: 'California Villa exterior, photo 3',
            width: 1400,
            height: 890,
            thumbWidth: 240,
            thumbHeight: 153,
          },
          {
            src: '/_astro/california-villa-exterior-04.webp',
            thumbSrc: '/_astro/california-villa-exterior-04-thumb.webp',
            alt: 'California Villa exterior, photo 4',
            width: 1400,
            height: 1211,
            thumbWidth: 240,
            thumbHeight: 208,
          },
          {
            src: '/_astro/california-villa-exterior-05.webp',
            thumbSrc: '/_astro/california-villa-exterior-05-thumb.webp',
            alt: 'California Villa exterior, photo 5',
            width: 1400,
            height: 914,
            thumbWidth: 240,
            thumbHeight: 157,
          },
          {
            src: '/_astro/california-villa-exterior-06.webp',
            thumbSrc: '/_astro/california-villa-exterior-06-thumb.webp',
            alt: 'California Villa exterior, photo 6',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-exterior-07.webp',
            thumbSrc: '/_astro/california-villa-exterior-07-thumb.webp',
            alt: 'California Villa exterior, photo 7',
            width: 1400,
            height: 793,
            thumbWidth: 240,
            thumbHeight: 136,
          },
          {
            src: '/_astro/california-villa-exterior-08.webp',
            thumbSrc: '/_astro/california-villa-exterior-08-thumb.webp',
            alt: 'California Villa exterior, photo 8',
            width: 1400,
            height: 884,
            thumbWidth: 240,
            thumbHeight: 152,
          },
        ],
      },
      {
        id: 'interior',
        label: 'Interior Spaces',
        images: [
          {
            src: '/_astro/california-villa-interior-01.webp',
            thumbSrc: '/_astro/california-villa-interior-01-thumb.webp',
            alt: 'California Villa interior — living and entertaining space',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-interior-02.webp',
            thumbSrc: '/_astro/california-villa-interior-02-thumb.webp',
            alt: 'California Villa interior, photo 2',
            width: 1400,
            height: 888,
            thumbWidth: 240,
            thumbHeight: 152,
          },
          {
            src: '/_astro/california-villa-interior-03.webp',
            thumbSrc: '/_astro/california-villa-interior-03-thumb.webp',
            alt: 'California Villa interior, photo 3',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-interior-04.webp',
            thumbSrc: '/_astro/california-villa-interior-04-thumb.webp',
            alt: 'California Villa interior, photo 4',
            width: 1400,
            height: 921,
            thumbWidth: 240,
            thumbHeight: 158,
          },
          {
            src: '/_astro/california-villa-interior-05.webp',
            thumbSrc: '/_astro/california-villa-interior-05-thumb.webp',
            alt: 'California Villa interior, photo 5',
            width: 1400,
            height: 954,
            thumbWidth: 240,
            thumbHeight: 164,
          },
          {
            src: '/_astro/california-villa-interior-06.webp',
            thumbSrc: '/_astro/california-villa-interior-06-thumb.webp',
            alt: 'California Villa interior, photo 6',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-interior-07.webp',
            thumbSrc: '/_astro/california-villa-interior-07-thumb.webp',
            alt: 'California Villa interior, photo 7',
            width: 1400,
            height: 1017,
            thumbWidth: 240,
            thumbHeight: 174,
          },
          {
            src: '/_astro/california-villa-interior-08.webp',
            thumbSrc: '/_astro/california-villa-interior-08-thumb.webp',
            alt: 'California Villa interior, photo 8',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-interior-09.webp',
            thumbSrc: '/_astro/california-villa-interior-09-thumb.webp',
            alt: 'California Villa interior, photo 9',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/california-villa-interior-10.webp',
            thumbSrc: '/_astro/california-villa-interior-10-thumb.webp',
            alt: 'California Villa interior, photo 10',
            width: 1400,
            height: 927,
            thumbWidth: 240,
            thumbHeight: 159,
          },
          {
            src: '/_astro/california-villa-interior-11.webp',
            thumbSrc: '/_astro/california-villa-interior-11-thumb.webp',
            alt: 'California Villa interior, photo 11',
            width: 1400,
            height: 2142,
            thumbWidth: 240,
            thumbHeight: 367,
          },
        ],
      },
    ],
    description:
      'The California Villa pairs resort-style American residential design with a private swimming pool, home office, game room, and dual kitchens. Spanning 598 m² of living space on a 600 m² (20m × 30m) estate lot, it is the flagship home of Borey Williams Angkor Chey.',
  },
  {
    id: 'oasis',
    name: 'Oasis Villa',
    category: 'Luxury Villas',
    projects: ['angkor-chey'],
    descriptor: 'A signature uplit facade with expansive multi-level living.',
    builtArea: '418 m²',
    buildingDimensions: '12.1m × 15.7m',
    lotSize: '400 m²',
    lotDimensions: '20m × 20m',
    floors: '3 Levels (Ground, 1st Floor & 2nd Floor Loft)',
    bedrooms: 4,
    bathrooms: 4,
    parking: 'Multi-car private driveway & setback yard',
    price: '$418,000',
    availability: 'Available · Completed & Milestone Lots',
    cardImage: {
      src: '/_astro/oasis-villa-exterior-01.webp',
      alt: 'Oasis Villa exterior showing signature architectural lighting and landscaped lot',
      width: 1200,
      height: 787,
    },
    walkthrough: {
      embedUrl:
        'https://www.youtube-nocookie.com/embed/JUgZHShPi1o?autoplay=1&rel=0&modestbranding=1&playsinline=1',
      title: 'Oasis Villa walkthrough',
      posterSrc: '/_astro/oasis-villa-interior-01.webp',
      posterWidth: 1600,
      posterHeight: 1066,
    },
    vrTour: {
      available: false,
      status: 'Available on Request',
      note: 'Schedule a live video walkthrough or request available virtual tour materials from our sales team.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Open-concept main living floor designed for seamless entertaining across living, dining, kitchen, and front/rear gardens.',
        spaces: [
          'Open Living & Entertaining Salon',
          'Modern Kitchen & Dining Area',
          'Ground-Level Guest Bathroom',
          'Wide Private Driveway & Landscaped Garden Perimeter',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floors & Loft Plan',
        summary:
          'Two upper levels combining private en-suite bedrooms, an elevated loft space, and up to three outdoor balconies.',
        spaces: [
          '4 Spacious Bedrooms across Upper Levels',
          'En-Suite & Family Bathrooms (4 Total)',
          'Elevated 2nd-Floor Loft Space',
          'Multiple Private Balconies (Up to 3)',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Bright open-concept living room with generous floor-to-ceiling proportions.',
      },
      {
        room: 'Kitchen',
        details: 'Contemporary kitchen layout with expansive counter worktops and dining flow.',
      },
      {
        room: 'Bedrooms',
        details: '4 well-proportioned bedrooms complemented by an upper loft level.',
      },
      {
        room: 'Bathrooms',
        details: '4 full modern bathrooms across ground and upper floors.',
      },
      {
        room: 'Exterior & Backyard',
        details: 'Up-lit architectural facade, balconies, private driveway, and landscaped green space.',
      },
    ],
    tabs: [
      {
        id: 'exterior',
        label: 'Exterior & Backyard',
        images: [
          {
            src: '/_astro/oasis-villa-exterior-01.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-01-thumb.webp',
            alt: 'Oasis Villa exterior, photo 1',
            width: 1400,
            height: 918,
            thumbWidth: 240,
            thumbHeight: 157,
          },
          {
            src: '/_astro/oasis-villa-exterior-02.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-02-thumb.webp',
            alt: 'Oasis Villa exterior, photo 2',
            width: 1400,
            height: 953,
            thumbWidth: 240,
            thumbHeight: 163,
          },
          {
            src: '/_astro/oasis-villa-exterior-03.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-03-thumb.webp',
            alt: 'Oasis Villa exterior, photo 3',
            width: 1400,
            height: 1042,
            thumbWidth: 240,
            thumbHeight: 179,
          },
          {
            src: '/_astro/oasis-villa-exterior-04.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-04-thumb.webp',
            alt: 'Oasis Villa exterior, photo 4',
            width: 1400,
            height: 956,
            thumbWidth: 240,
            thumbHeight: 164,
          },
          {
            src: '/_astro/oasis-villa-exterior-05.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-05-thumb.webp',
            alt: 'Oasis Villa exterior, photo 5',
            width: 1400,
            height: 914,
            thumbWidth: 240,
            thumbHeight: 157,
          },
          {
            src: '/_astro/oasis-villa-exterior-06.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-06-thumb.webp',
            alt: 'Oasis Villa exterior, photo 6',
            width: 1400,
            height: 753,
            thumbWidth: 240,
            thumbHeight: 129,
          },
          {
            src: '/_astro/oasis-villa-exterior-07.webp',
            thumbSrc: '/_astro/oasis-villa-exterior-07-thumb.webp',
            alt: 'Oasis Villa exterior, photo 7',
            width: 1400,
            height: 922,
            thumbWidth: 240,
            thumbHeight: 158,
          },
        ],
      },
      {
        id: 'interior',
        label: 'Interior Spaces',
        images: [
          {
            src: '/_astro/oasis-villa-interior-01.webp',
            thumbSrc: '/_astro/oasis-villa-interior-01-thumb.webp',
            alt: 'Oasis Villa interior, photo 1',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/oasis-villa-interior-02.webp',
            thumbSrc: '/_astro/oasis-villa-interior-02-thumb.webp',
            alt: 'Oasis Villa interior, photo 2',
            width: 1400,
            height: 883,
            thumbWidth: 240,
            thumbHeight: 151,
          },
          {
            src: '/_astro/oasis-villa-interior-03.webp',
            thumbSrc: '/_astro/oasis-villa-interior-03-thumb.webp',
            alt: 'Oasis Villa interior, photo 3',
            width: 1400,
            height: 848,
            thumbWidth: 240,
            thumbHeight: 145,
          },
          {
            src: '/_astro/oasis-villa-interior-04.webp',
            thumbSrc: '/_astro/oasis-villa-interior-04-thumb.webp',
            alt: 'Oasis Villa interior, photo 4',
            width: 1400,
            height: 953,
            thumbWidth: 240,
            thumbHeight: 163,
          },
          {
            src: '/_astro/oasis-villa-interior-05.webp',
            thumbSrc: '/_astro/oasis-villa-interior-05-thumb.webp',
            alt: 'Oasis Villa interior, photo 5',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/oasis-villa-interior-06.webp',
            thumbSrc: '/_astro/oasis-villa-interior-06-thumb.webp',
            alt: 'Oasis Villa interior, photo 6',
            width: 1400,
            height: 996,
            thumbWidth: 240,
            thumbHeight: 171,
          },
          {
            src: '/_astro/oasis-villa-interior-07.webp',
            thumbSrc: '/_astro/oasis-villa-interior-07-thumb.webp',
            alt: 'Oasis Villa interior, photo 7',
            width: 1400,
            height: 973,
            thumbWidth: 240,
            thumbHeight: 167,
          },
        ],
      },
    ],
    description:
      'A signature up-lit facade and multi-level layout distinguish the Oasis Villa. Across 418 m² on a 400 m² (20m × 20m) lot, it offers four bedrooms, four bathrooms, a loft level, and multiple private balconies.',
  },
  {
    id: 'legacy',
    name: 'Legacy Villa',
    category: 'Family Villas',
    projects: ['angkor-chey', 'pka-romdul'],
    descriptor: 'Clean-lined American family architecture, timeless and refined.',
    builtArea: '224 m²',
    buildingDimensions: '10m × 10.5m',
    lotSize: '300 m²',
    lotDimensions: '15m × 20m',
    floors: '2 Floors (Ground & 1st Floor)',
    bedrooms: 4,
    bathrooms: 5,
    parking: 'Multi-car private driveway',
    price: '$224,000',
    availability: 'Available · Angkor Chey & Pka Romdul Inquiries',
    cardImage: {
      src: '/_astro/legacy-villa-card.webp',
      alt: 'Legacy Villa exterior framed by landscaped front garden',
      width: 1200,
      height: 830,
    },
    walkthrough: {
      embedUrl:
        'https://www.youtube-nocookie.com/embed/c-EOyijWOEQ?autoplay=1&rel=0&modestbranding=1&playsinline=1',
      title: 'Legacy Villa walkthrough',
      posterSrc: '/_astro/legacy-villa-interior-01.webp',
      posterWidth: 1600,
      posterHeight: 1332,
    },
    vrTour: {
      available: false,
      status: 'Available on Request',
      note: 'Interactive 360° tour links and live video walkthroughs can be requested through our sales team.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Welcoming family ground floor with grand living space, island kitchen, laundry utility, and generous outdoor lawn.',
        spaces: [
          'Grand Living & Dining Area',
          'American Kitchen with Center Island',
          'Laundry / Utility Room & Ground Bathroom',
          'Multi-Car Driveway & Private Front/Side Green Space',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Private upper sanctuary featuring spacious bedrooms, en-suite baths, and balcony outlook.',
        spaces: [
          'Spacious Master Suite with En-Suite Bath',
          'Family Bedrooms (4 Bedrooms Total)',
          'Private Upper Bathrooms (5 Bathrooms Total)',
          'Outdoor Balcony & Upper Landing',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Grand open-concept living room crafted for everyday family gatherings.',
      },
      {
        room: 'Kitchen',
        details: 'Spacious kitchen featuring an island counter and direct laundry access.',
      },
      {
        room: 'Bedrooms',
        details: '4 comfortable bedrooms including a generous master suite.',
      },
      {
        room: 'Bathrooms',
        details: '5 well-appointed bathrooms across both levels.',
      },
      {
        room: 'Exterior & Backyard',
        details: '300 m² (15m × 20m) lot with private green space, balcony, and multi-car parking.',
      },
    ],
    tabs: [
      {
        id: 'exterior',
        label: 'Exterior & Backyard',
        images: [
          {
            src: '/_astro/legacy-villa-exterior-01.webp',
            thumbSrc: '/_astro/legacy-villa-exterior-01-thumb.webp',
            alt: 'Legacy Villa exterior, photo 1',
            width: 1400,
            height: 969,
            thumbWidth: 240,
            thumbHeight: 166,
          },
          {
            src: '/_astro/legacy-villa-exterior-02.webp',
            thumbSrc: '/_astro/legacy-villa-exterior-02-thumb.webp',
            alt: 'Legacy Villa exterior, photo 2',
            width: 1400,
            height: 927,
            thumbWidth: 240,
            thumbHeight: 159,
          },
          {
            src: '/_astro/legacy-villa-exterior-03.webp',
            thumbSrc: '/_astro/legacy-villa-exterior-03-thumb.webp',
            alt: 'Legacy Villa exterior, photo 3',
            width: 1400,
            height: 1328,
            thumbWidth: 240,
            thumbHeight: 228,
          },
          {
            src: '/_astro/legacy-villa-exterior-04.webp',
            thumbSrc: '/_astro/legacy-villa-exterior-04-thumb.webp',
            alt: 'Legacy Villa exterior, photo 4',
            width: 1400,
            height: 1046,
            thumbWidth: 240,
            thumbHeight: 179,
          },
        ],
      },
      {
        id: 'interior',
        label: 'Interior Spaces',
        images: [
          {
            src: '/_astro/legacy-villa-interior-01.webp',
            thumbSrc: '/_astro/legacy-villa-interior-01-thumb.webp',
            alt: 'Legacy Villa interior, photo 1',
            width: 1400,
            height: 1166,
            thumbWidth: 240,
            thumbHeight: 200,
          },
          {
            src: '/_astro/legacy-villa-interior-02.webp',
            thumbSrc: '/_astro/legacy-villa-interior-02-thumb.webp',
            alt: 'Legacy Villa interior, photo 2',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/legacy-villa-interior-03.webp',
            thumbSrc: '/_astro/legacy-villa-interior-03-thumb.webp',
            alt: 'Legacy Villa interior, photo 3',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/legacy-villa-interior-04.webp',
            thumbSrc: '/_astro/legacy-villa-interior-04-thumb.webp',
            alt: 'Legacy Villa interior, photo 4',
            width: 1400,
            height: 2104,
            thumbWidth: 240,
            thumbHeight: 361,
          },
          {
            src: '/_astro/legacy-villa-interior-05.webp',
            thumbSrc: '/_astro/legacy-villa-interior-05-thumb.webp',
            alt: 'Legacy Villa interior, photo 5',
            width: 1400,
            height: 652,
            thumbWidth: 240,
            thumbHeight: 112,
          },
          {
            src: '/_astro/legacy-villa-interior-06.webp',
            thumbSrc: '/_astro/legacy-villa-interior-06-thumb.webp',
            alt: 'Legacy Villa interior, photo 6',
            width: 1400,
            height: 1773,
            thumbWidth: 240,
            thumbHeight: 304,
          },
          {
            src: '/_astro/legacy-villa-interior-07.webp',
            thumbSrc: '/_astro/legacy-villa-interior-07-thumb.webp',
            alt: 'Legacy Villa interior, photo 7',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/legacy-villa-interior-08.webp',
            thumbSrc: '/_astro/legacy-villa-interior-08-thumb.webp',
            alt: 'Legacy Villa interior, photo 8',
            width: 1400,
            height: 2039,
            thumbWidth: 240,
            thumbHeight: 350,
          },
          {
            src: '/_astro/legacy-villa-interior-09.webp',
            thumbSrc: '/_astro/legacy-villa-interior-09-thumb.webp',
            alt: 'Legacy Villa interior, photo 9',
            width: 1400,
            height: 1780,
            thumbWidth: 240,
            thumbHeight: 305,
          },
        ],
      },
    ],
    description:
      'Clean lines and timeless American proportions define the Legacy Villa. This 224 m² residence offers four bedrooms, five bathrooms, a kitchen with an island, and private green space on a 300 m² (15m × 20m) lot.',
  },
  {
    id: 'sky',
    name: 'Sky Villa',
    category: 'Family Villas',
    projects: ['angkor-chey'],
    descriptor: 'Contemporary architecture with double-height glazing.',
    builtArea: '246 m²',
    buildingDimensions: '8.5m × 15.4m',
    lotSize: '200 m²',
    lotDimensions: '10m × 20m',
    floors: '2+ Floors (Multi-Level Contemporary)',
    bedrooms: 3,
    bathrooms: 4,
    parking: 'Private driveway parking',
    price: '$246,000',
    availability: 'Available · Borey Williams Angkor Chey',
    cardImage: {
      src: '/_astro/sky-villa-exterior-01.webp',
      alt: 'Sky Villa exterior with contemporary facade and double-height windows',
      width: 1200,
      height: 889,
    },
    walkthrough: {
      embedUrl:
        'https://www.youtube-nocookie.com/embed/9Kxf-wyt5oI?autoplay=1&rel=0&modestbranding=1&playsinline=1',
      title: 'Sky Villa walkthrough',
      posterSrc: '/_astro/sky-villa-walkthrough-poster.webp',
      posterWidth: 1600,
      posterHeight: 1022,
    },
    vrTour: {
      available: false,
      status: 'Available on Request',
      note: 'Request our guided virtual tour or schedule a live video walkthrough with our team.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Light-filled ground floor anchored by double-height glazing, open living room, kitchen, and private garden setback.',
        spaces: [
          'Double-Height Living Room & Dining Area',
          'Modern Open Kitchen',
          'Ground-Floor Bathroom',
          'Private Driveway & Dedicated Green Space',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Airy upper bedrooms overlooking the double-height living void, plus private balcony access.',
        spaces: [
          '3 Bedrooms with Natural Light & Ventilation',
          'En-Suite & Shared Upper Bathrooms (4 Total)',
          'Private Balcony & Gallery Overlook',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Signature double-height glazing bringing expansive daylight indoors.',
      },
      {
        room: 'Kitchen',
        details: 'Clean modern kitchen connected seamlessly to dining and living.',
      },
      {
        room: 'Bedrooms',
        details: '3 comfortable bedrooms arranged across the upper levels.',
      },
      {
        room: 'Bathrooms',
        details: '4 contemporary bathrooms serving bedrooms and guests.',
      },
      {
        room: 'Exterior & Backyard',
        details: '200 m² (10m × 20m) lot with modern facade, balcony, parking, and green space.',
      },
    ],
    tabs: [
      {
        id: 'exterior',
        label: 'Exterior & Backyard',
        images: [
          {
            src: '/_astro/sky-villa-exterior-01.webp',
            thumbSrc: '/_astro/sky-villa-exterior-01-thumb.webp',
            alt: 'Sky Villa exterior, photo 1',
            width: 1400,
            height: 1037,
            thumbWidth: 240,
            thumbHeight: 178,
          },
          {
            src: '/_astro/sky-villa-exterior-02.webp',
            thumbSrc: '/_astro/sky-villa-exterior-02-thumb.webp',
            alt: 'Sky Villa exterior, photo 2',
            width: 1400,
            height: 959,
            thumbWidth: 240,
            thumbHeight: 164,
          },
          {
            src: '/_astro/sky-villa-exterior-03.webp',
            thumbSrc: '/_astro/sky-villa-exterior-03-thumb.webp',
            alt: 'Sky Villa exterior, photo 3',
            width: 1400,
            height: 1074,
            thumbWidth: 240,
            thumbHeight: 184,
          },
          {
            src: '/_astro/sky-villa-exterior-04.webp',
            thumbSrc: '/_astro/sky-villa-exterior-04-thumb.webp',
            alt: 'Sky Villa exterior, photo 4',
            width: 1400,
            height: 842,
            thumbWidth: 240,
            thumbHeight: 144,
          },
        ],
      },
      {
        id: 'interior',
        label: 'Interior Spaces',
        images: [
          {
            src: '/_astro/sky-villa-interior-01.webp',
            thumbSrc: '/_astro/sky-villa-interior-01-thumb.webp',
            alt: 'Sky Villa interior, photo 1',
            width: 1400,
            height: 894,
            thumbWidth: 240,
            thumbHeight: 153,
          },
          {
            src: '/_astro/sky-villa-interior-02.webp',
            thumbSrc: '/_astro/sky-villa-interior-02-thumb.webp',
            alt: 'Sky Villa interior, photo 2',
            width: 1400,
            height: 931,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/sky-villa-interior-03.webp',
            thumbSrc: '/_astro/sky-villa-interior-03-thumb.webp',
            alt: 'Sky Villa interior, photo 3',
            width: 1400,
            height: 1070,
            thumbWidth: 240,
            thumbHeight: 183,
          },
          {
            src: '/_astro/sky-villa-interior-04.webp',
            thumbSrc: '/_astro/sky-villa-interior-04-thumb.webp',
            alt: 'Sky Villa interior, photo 4',
            width: 1400,
            height: 899,
            thumbWidth: 240,
            thumbHeight: 154,
          },
          {
            src: '/_astro/sky-villa-interior-05.webp',
            thumbSrc: '/_astro/sky-villa-interior-05-thumb.webp',
            alt: 'Sky Villa interior, photo 5',
            width: 1400,
            height: 998,
            thumbWidth: 240,
            thumbHeight: 171,
          },
          {
            src: '/_astro/sky-villa-interior-06.webp',
            thumbSrc: '/_astro/sky-villa-interior-06-thumb.webp',
            alt: 'Sky Villa interior, photo 6',
            width: 1400,
            height: 933,
            thumbWidth: 240,
            thumbHeight: 160,
          },
          {
            src: '/_astro/sky-villa-interior-07.webp',
            thumbSrc: '/_astro/sky-villa-interior-07-thumb.webp',
            alt: 'Sky Villa interior, photo 7',
            width: 1400,
            height: 905,
            thumbWidth: 240,
            thumbHeight: 155,
          },
          {
            src: '/_astro/sky-villa-interior-08.webp',
            thumbSrc: '/_astro/sky-villa-interior-08-thumb.webp',
            alt: 'Sky Villa interior, photo 8',
            width: 1400,
            height: 1056,
            thumbWidth: 240,
            thumbHeight: 181,
          },
          {
            src: '/_astro/sky-villa-interior-09.webp',
            thumbSrc: '/_astro/sky-villa-interior-09-thumb.webp',
            alt: 'Sky Villa interior, photo 9',
            width: 1400,
            height: 986,
            thumbWidth: 240,
            thumbHeight: 169,
          },
          {
            src: '/_astro/sky-villa-interior-10.webp',
            thumbSrc: '/_astro/sky-villa-interior-10-thumb.webp',
            alt: 'Sky Villa interior, photo 10',
            width: 1400,
            height: 1009,
            thumbWidth: 240,
            thumbHeight: 173,
          },
        ],
      },
    ],
    description:
      'The Sky Villa pairs contemporary architecture with dramatic double-height glazing. It offers three bedrooms and four bathrooms across 246 m² of interior space on a 200 m² (10m × 20m) lot.',
  },
  {
    id: 'regency',
    name: 'Regency Villa',
    category: 'Family Villas',
    projects: ['angkor-chey', 'pka-romdul'],
    descriptor: 'Balanced single-villa comfort with open-plan living and private green space.',
    builtArea: '8m × 10.5m footprint',
    buildingDimensions: '8m × 10.5m',
    lotSize: '200 m²',
    lotDimensions: '10m × 20m',
    floors: '2 Floors (Ground & 1st Floor)',
    bedrooms: 3,
    bathrooms: 3,
    parking: 'Private driveway & car parking space',
    price: 'Contact Us for Details',
    availability: 'Contact Us for Details',
    cardImage: {
      src: '/_astro/regency-villa-exterior-official.jpg',
      alt: 'Regency Villa exterior at Borey Williams',
      width: 1536,
      height: 1035,
    },
    vrTour: {
      available: false,
      status: 'Contact Us for Details',
      note: 'Request official Regency Villa photography, current pricing, and tour scheduling from our sales team.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Functional ground level combining open living, kitchen, parking frontage, and private yard space.',
        spaces: [
          'Open-Concept Living Room',
          'Kitchen & Dining Area',
          'Ground-Floor Bathroom',
          'Car Parking Space & Surrounding Green Space',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Private upper level with three bedrooms, bathrooms, and residential balcony.',
        spaces: [
          'Master Bedroom & Family Bedrooms (3 Total)',
          'Upper Bathrooms (3 Total across Ground & 1st Floor)',
          'Private Balcony',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Open-plan American-inspired living area designed for family comfort.',
      },
      {
        room: 'Kitchen',
        details: 'Practical kitchen layout connected to the main living and dining zone.',
      },
      {
        room: 'Bedrooms',
        details: '3 comfortable bedrooms located for quiet family privacy.',
      },
      {
        room: 'Bathrooms',
        details: '3 full bathrooms distributed across the ground and upper floors.',
      },
      {
        room: 'Exterior & Backyard',
        details: '10m × 20m land plot with private parking, balcony, and green yard space.',
      },
    ],
    tabs: [],
    description:
      'The Regency Villa is a balanced two-story single villa on a 10m × 20m (200 m²) lot with an 8m × 10.5m footprint, offering three bedrooms, three bathrooms, open living and kitchen spaces, a balcony, parking, and private green space.',
  },
  {
    id: 'berkshire',
    name: 'Berkshire Villa',
    category: 'Twin Villas',
    projects: ['angkor-chey', 'pka-romdul'],
    descriptor: 'Bright twin-villa architecture optimized for modern family living.',
    builtArea: '5.5m × 10.5m footprint',
    buildingDimensions: '5.5m × 10.5m',
    lotSize: '126 m²',
    lotDimensions: '7m × 18m',
    floors: '2 Floors (Ground & 1st Floor)',
    bedrooms: 2,
    bathrooms: 3,
    parking: '1 private car parking space',
    price: 'Contact Us for Details',
    availability: 'Contact Us for Details',
    cardImage: {
      src: '/_astro/berkshire-villa-exterior-official.jpg',
      alt: 'Berkshire Villa exterior at Borey Williams',
      width: 1536,
      height: 864,
    },
    vrTour: {
      available: false,
      status: 'Contact Us for Details',
      note: 'Contact our sales team for current Berkshire Villa unit availability, photos, and live tour scheduling.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Bright open-concept living and kitchen floor paired with private parking and green setback.',
        spaces: [
          'Open-Concept Living Room',
          'Functional Kitchen & Dining Zone',
          'Ground-Floor Bathroom',
          'Private Car Parking & Yard Space',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Two upper-level bedrooms with dedicated bathrooms for comfortable family living.',
        spaces: [
          '2 Private Bedrooms',
          'Upper Bathrooms (3 Bathrooms Total)',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Airy open-concept living area maximizing natural light.',
      },
      {
        room: 'Kitchen',
        details: 'Efficient modern kitchen integrated with ground-floor dining.',
      },
      {
        room: 'Bedrooms',
        details: '2 well-proportioned bedrooms on the upper level.',
      },
      {
        room: 'Bathrooms',
        details: '3 bathrooms across the ground and first floors.',
      },
      {
        room: 'Exterior & Backyard',
        details: 'Twin-villa design on a 7m × 18m (126 m²) plot with private parking and green space.',
      },
    ],
    tabs: [],
    description:
      'Structured as a thoughtful twin-villa design on a 7m × 18m (126 m²) land plot with a 5.5m × 10.5m house footprint, the Berkshire Villa pairs two bedrooms and three bathrooms with an open-concept living room, kitchen, private parking, and green space.',
  },
  {
    id: 'jasmine',
    name: 'Jasmine Villa',
    category: 'Family Villas',
    projects: ['angkor-chey', 'pka-romdul'],
    descriptor: 'A cozy standalone villa crafted for smaller families and first-time homeowners.',
    builtArea: '10m × 7m footprint',
    buildingDimensions: '10m × 7m',
    lotSize: '180 m²',
    lotDimensions: '12m × 15m (phase-dependent)',
    floors: 'Contact Us for Details',
    bedrooms: 2,
    bathrooms: 2,
    parking: 'Private parking & yard space',
    price: 'Contact Us for Details',
    availability: 'Contact Us for Details',
    cardImage: {
      src: '/_astro/jasmine-villa-exterior-official.png',
      alt: 'Jasmine Villa exterior at Borey Williams',
      width: 1200,
      height: 800,
    },
    vrTour: {
      available: false,
      status: 'Contact Us for Details',
      note: 'Reach out to our team for current Jasmine Villa floor plans, photography, and plot availability.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Standalone villa layout centered on an inviting living room, functional kitchen, and private garden yard.',
        spaces: [
          'Main Living Room',
          'Functional Kitchen & Dining Area',
          'Private Parking & Yard Green Space',
        ],
      },
      {
        id: 'upper',
        label: 'Private Quarters Overview',
        summary:
          'Comfortable two-bedroom, two-bathroom configuration tailored for couples and small families.',
        spaces: [
          '2 Bedrooms',
          '2 Bathrooms',
          'Contact sales for phase-specific floor layout drawings',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Inviting main living room proportioned for everyday comfort.',
      },
      {
        room: 'Kitchen',
        details: 'Practical kitchen layout designed for daily family meals.',
      },
      {
        room: 'Bedrooms',
        details: '2 private bedrooms suited for couples, small families, or retirees.',
      },
      {
        room: 'Bathrooms',
        details: '2 full bathrooms serving both living and sleeping quarters.',
      },
      {
        room: 'Exterior & Backyard',
        details: 'Standalone villa footprint (10m × 7m) with private parking and green yard.',
      },
    ],
    tabs: [],
    description:
      'Designed for privacy and ease of living, the Jasmine Villa offers a compact 10m × 7m standalone footprint with two bedrooms, two bathrooms, a welcoming living room, kitchen, parking, and private green space.',
  },
  {
    id: 'shophouse',
    name: 'Shophouse',
    category: 'Shophouses',
    projects: ['angkor-chey', 'pka-romdul'],
    descriptor: 'Dual-purpose commercial frontage and residential living inside gated communities.',
    builtArea: '5m × 14m footprint',
    buildingDimensions: '5m × 14m',
    lotSize: '100 m²',
    lotDimensions: '5m × 20m',
    floors: 'Multi-Level Commercial & Residential',
    bedrooms: 2,
    bathrooms: 3,
    parking: 'Frontage customer & resident parking',
    price: 'Contact Us for Details',
    availability: 'Contact Us for Details',
    cardImage: {
      src: '/_astro/shophouse-exterior-official.jpg',
      alt: 'Borey Williams Shophouse exterior',
      width: 1536,
      height: 1024,
    },
    vrTour: {
      available: false,
      status: 'Contact Us for Details',
      note: 'Contact our sales team for Shophouse frontage availability, floor plans, and investment details.',
    },
    floorPlans: [
      {
        id: 'ground',
        label: 'Ground Floor Plan',
        summary:
          'Street-facing commercial storefront and open business floor with rear kitchen and customer parking.',
        spaces: [
          'Commercial Storefront / Office Space',
          'Rear Kitchen & Service Area',
          'Ground-Floor Bathroom',
          'Frontage Customer & Resident Parking',
        ],
      },
      {
        id: 'upper',
        label: 'Upper Floor Plan',
        summary:
          'Private upper residential living quarters separated from ground-level retail activity.',
        spaces: [
          '2 Residential Bedrooms',
          'Private Upper Bathrooms (3 Bathrooms Total)',
          'Resident Living Space',
        ],
      },
    ],
    roomHighlights: [
      {
        room: 'Living Room',
        details: 'Flexible commercial-grade ground frontage paired with private upper living.',
      },
      {
        room: 'Kitchen',
        details: 'Dedicated kitchen space supporting household and business operations.',
      },
      {
        room: 'Bedrooms',
        details: '2 private upper-floor bedrooms.',
      },
      {
        room: 'Bathrooms',
        details: '3 bathrooms across commercial and residential levels.',
      },
      {
        room: 'Exterior & Backyard',
        details: '5m × 20m (100 m²) lot with prominent retail frontage and customer parking.',
      },
    ],
    tabs: [],
    description:
      'Built for business owners and investors along active community corridors, the Borey Williams Shophouse pairs a 5m × 14m footprint on a 5m × 20m lot with street-facing retail utility, two bedrooms, and three bathrooms.',
  },
];

export const CUSTOM_HOME_SERVICE = {
  eyebrow: 'BESPOKE RESIDENCES · BOREY WILLIAMS ANGKOR CHEY',
  title: 'Custom Home Service',
  subtitle:
    'Design a residence tailored to your lot, family size, and lifestyle—built by the Borey Williams engineering team.',
  description:
    'Beyond our eight signature models, Borey Williams offers a dedicated Custom Home service at Angkor Chey. Buyers can expand standard floor plans, combine residential plots, add private swimming pools, home offices, game rooms, or dual kitchens, and personalize interior finishes early in the build cycle.',
  highlights: [
    'Flexible lot configurations and expanded footprint options',
    'Tailored room layouts (home office, multi-generational suites, dual kitchens)',
    'Personalized cabinetry, stonework, fixtures, and smart-home readiness',
    'Same transparent milestone payment schedule and 2019 Trust Law eligibility',
  ],
  image: {
    src: '/_astro/california-villa-exterior-02.webp',
    alt: 'Custom-finished American-style Borey Williams residence',
  },
} as const;

export const HERO_VARIANTS: Record<
  HeroVariantKey,
  {
    headline: string;
    subline: string;
    posterSrc: string;
    posterAlt: string;
    width: number;
    height: number;
  }
> = {
  a: {
    headline: 'American-Style Residences, Built in Phnom Penh.',
    subline:
      'Master-planned gated communities in Cambodia featuring signature villas, wide planted streets, an on-site K–12 school, and 521 homes already delivered.',
    posterSrc: '/_astro/hero-variant-a.webp',
    posterAlt:
      'Oasis Villa exterior on a planted street at Borey Williams, Phnom Penh',
    width: 2000,
    height: 1312,
  },
  b: {
    headline: 'The Home You Would Have Built Back Home.',
    subline:
      'American-style architecture, spacious floor plans, and timeless finishes in gated residential communities in Phnom Penh, Cambodia.',
    posterSrc: '/_astro/hero-variant-b.webp',
    posterAlt: 'Sky Villa exterior at dusk at Borey Williams, Phnom Penh',
    width: 2400,
    height: 1777,
  },
  c: {
    headline: 'Master-Planned Gated Living in Phnom Penh.',
    subline:
      'Explore eight Borey Williams home designs and custom residences across established and active communities in Cambodia.',
    posterSrc: '/_astro/hero-variant-c.webp',
    posterAlt:
      'The Borey Williams community in Phnom Penh at sunset, seen from the air',
    width: 2048,
    height: 1365,
  },
};

export const COMMUNITY_TABS: GalleryTabData[] = [
  {
    id: 'streets',
    label: 'Streets',
    images: [
      {
        src: '/_astro/community-streets-01.webp',
        thumbSrc: '/_astro/community-streets-01-thumb.webp',
        alt: 'A completed Borey Williams villa from the air, with its driveway, lawn, and neighbouring homes',
        width: 1400,
        height: 933,
        thumbWidth: 240,
        thumbHeight: 160,
      },
      {
        src: '/_astro/community-streets-02.webp',
        thumbSrc: '/_astro/community-streets-02-thumb.webp',
        alt: 'Homes, gardens, and a shaded terrace inside the Borey Williams community, seen from above',
        width: 1400,
        height: 933,
        thumbWidth: 240,
        thumbHeight: 160,
      },
      {
        src: '/_astro/oasis-villa-exterior-06.webp',
        thumbSrc: '/_astro/oasis-villa-exterior-06-thumb.webp',
        alt: 'Borey Williams residential street view',
        width: 1400,
        height: 753,
        thumbWidth: 240,
        thumbHeight: 129,
      },
      {
        src: '/_astro/oasis-villa-exterior-07.webp',
        thumbSrc: '/_astro/oasis-villa-exterior-07-thumb.webp',
        alt: 'Landscaped avenues and villas inside Borey Williams',
        width: 1400,
        height: 922,
        thumbWidth: 240,
        thumbHeight: 158,
      },
      {
        src: '/_astro/sky-villa-exterior-03.webp',
        thumbSrc: '/_astro/sky-villa-exterior-03-thumb.webp',
        alt: 'Contemporary streetscape at Borey Williams Angkor Chey',
        width: 1400,
        height: 1074,
        thumbWidth: 240,
        thumbHeight: 184,
      },
      {
        src: '/_astro/california-villa-exterior-08.webp',
        thumbSrc: '/_astro/california-villa-exterior-08-thumb.webp',
        alt: 'Estate villa avenue at Borey Williams',
        width: 1400,
        height: 884,
        thumbWidth: 240,
        thumbHeight: 152,
      },
      {
        src: '/_astro/sky-villa-exterior-04.webp',
        thumbSrc: '/_astro/sky-villa-exterior-04-thumb.webp',
        alt: 'Completed villas along tree-lined roads',
        width: 1400,
        height: 842,
        thumbWidth: 240,
        thumbHeight: 144,
      },
    ],
  },
  {
    id: 'aerial',
    label: 'From Above',
    images: [
      {
        src: '/_astro/community-aerial-01.webp',
        thumbSrc: '/_astro/community-aerial-01-thumb.webp',
        alt: 'The Borey Williams community from the air, surrounded by green fields on the west side of Phnom Penh',
        width: 1400,
        height: 933,
        thumbWidth: 240,
        thumbHeight: 160,
      },
      {
        src: '/_astro/community-aerial-02.webp',
        thumbSrc: '/_astro/community-aerial-02-thumb.webp',
        alt: 'Looking straight down on the streets and homes of the Borey Williams community',
        width: 1400,
        height: 933,
        thumbWidth: 240,
        thumbHeight: 160,
      },
    ],
  },
  {
    id: 'school',
    label: 'School',
    images: [
      {
        src: '/_astro/community-school-01.webp',
        thumbSrc: '/_astro/community-school-01-thumb.webp',
        alt: 'Students at morning assembly outside the school building at Paññāsāstra International School, Borey Williams Branch',
        width: 1400,
        height: 1050,
        thumbWidth: 240,
        thumbHeight: 180,
      },
      {
        src: '/_astro/community-school-02.webp',
        thumbSrc: '/_astro/community-school-02-thumb.webp',
        alt: 'Children playing on the shaded lawn of the school campus inside the community',
        width: 1400,
        height: 1050,
        thumbWidth: 240,
        thumbHeight: 180,
      },
      {
        src: '/_astro/community-school-03.webp',
        thumbSrc: '/_astro/community-school-03-thumb.webp',
        alt: 'A kindergarten class outdoors under the trees, with Borey Williams homes behind',
        width: 1400,
        height: 1050,
        thumbWidth: 240,
        thumbHeight: 180,
      },
      {
        src: '/_astro/community-school-04.webp',
        thumbSrc: '/_astro/community-school-04-thumb.webp',
        alt: 'Teachers at the school receiving Cambridge English certificates',
        width: 1400,
        height: 933,
        thumbWidth: 240,
        thumbHeight: 160,
      },
    ],
  },
  {
    id: 'amenities',
    label: 'Amenities',
    images: [
      {
        src: '/_astro/community-amenities-01.webp',
        thumbSrc: '/_astro/community-amenities-01-thumb.webp',
        alt: 'Borey Williams Angkor Chey resident clubhouse and leisure facilities',
        width: 1400,
        height: 873,
        thumbWidth: 240,
        thumbHeight: 150,
      },
      {
        src: '/_astro/community-amenities-02.webp',
        thumbSrc: '/_astro/community-amenities-02-thumb.webp',
        alt: 'Borey Williams Angkor Chey landscaped parks and recreation space',
        width: 1400,
        height: 812,
        thumbWidth: 240,
        thumbHeight: 139,
      },
      {
        src: '/_astro/community-amenities-03.webp',
        thumbSrc: '/_astro/community-amenities-03-thumb.webp',
        alt: 'Borey Williams Angkor Chey community lifestyle facilities',
        width: 1400,
        height: 942,
        thumbWidth: 240,
        thumbHeight: 162,
      },
    ],
  },
];

export const DELIVERED_IMAGES: GalleryImage[] = [
  {
    src: '/_astro/california-villa-exterior-01.webp',
    thumbSrc: '/_astro/california-villa-exterior-01-thumb.webp',
    alt: 'Delivered California Villa residence at Borey Williams',
    width: 1400,
    height: 818,
    thumbWidth: 240,
    thumbHeight: 140,
  },
  {
    src: '/_astro/oasis-villa-exterior-01.webp',
    thumbSrc: '/_astro/oasis-villa-exterior-01-thumb.webp',
    alt: 'Delivered Oasis Villa residence at Borey Williams',
    width: 1400,
    height: 918,
    thumbWidth: 240,
    thumbHeight: 157,
  },
  {
    src: '/_astro/sky-villa-exterior-01.webp',
    thumbSrc: '/_astro/sky-villa-exterior-01-thumb.webp',
    alt: 'Delivered Sky Villa residence at Borey Williams',
    width: 1400,
    height: 1037,
    thumbWidth: 240,
    thumbHeight: 178,
  },
  {
    src: '/_astro/legacy-villa-exterior-01.webp',
    thumbSrc: '/_astro/legacy-villa-exterior-01-thumb.webp',
    alt: 'Delivered Legacy Villa residence at Borey Williams',
    width: 1400,
    height: 969,
    thumbWidth: 240,
    thumbHeight: 166,
  },
  {
    src: '/_astro/oasis-villa-exterior-02.webp',
    thumbSrc: '/_astro/oasis-villa-exterior-02-thumb.webp',
    alt: 'Completed Oasis Villa street frontage',
    width: 1400,
    height: 953,
    thumbWidth: 240,
    thumbHeight: 163,
  },
  {
    src: '/_astro/sky-villa-exterior-02.webp',
    thumbSrc: '/_astro/sky-villa-exterior-02-thumb.webp',
    alt: 'Completed Sky Villa facade and lawn',
    width: 1400,
    height: 959,
    thumbWidth: 240,
    thumbHeight: 164,
  },
  {
    src: '/_astro/legacy-villa-exterior-02.webp',
    thumbSrc: '/_astro/legacy-villa-exterior-02-thumb.webp',
    alt: 'Completed Legacy Villa front lawn and entrance',
    width: 1400,
    height: 927,
    thumbWidth: 240,
    thumbHeight: 159,
  },
  {
    src: '/_astro/delivered-home-08.webp',
    thumbSrc: '/_astro/delivered-home-08-thumb.webp',
    alt: 'Delivered Borey Williams family residence',
    width: 1400,
    height: 933,
    thumbWidth: 240,
    thumbHeight: 160,
  },
];
