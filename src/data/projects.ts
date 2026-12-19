export type ProjectId = 'angkor-chey' | 'pka-romdul';

export interface ProjectFacility {
  id: string;
  name: string;
  category: 'Recreation' | 'Retail & Dining' | 'Education & Health' | 'Community & Security';
  description: string;
}

export interface MasterPlanZone {
  zone: string;
  title: string;
  detail: string;
}

export interface ProjectData {
  id: ProjectId;
  name: string;
  shortName: string;
  location: string;
  district: string;
  status: string;
  statusTone: 'active' | 'established';
  tagline: string;
  overview: string;
  mapQuery: string;
  heroImage: {
    src: string;
    alt: string;
  };
  gallery: {
    src: string;
    thumbSrc: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  houseIds: string[];
  hasCustomHome: boolean;
  facilities: ProjectFacility[];
  masterPlanZones: MasterPlanZone[];
  masterPlanNote: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: 'angkor-chey',
    name: 'Borey Williams Angkor Chey',
    shortName: 'Angkor Chey',
    location: 'Angkor Chey Village, Sangkat Snor, Khan Kambol, Phnom Penh',
    district: 'Khan Kambol · West Phnom Penh',
    status: 'Active Community · Completed Phases & Ongoing Builds',
    statusTone: 'active',
    tagline:
      'Flagship American-style gated residential community with full resort-inspired amenities and an on-site K–12 international school.',
    overview:
      'Borey Williams Angkor Chey brings suburban American residential architecture to a master-planned gated community on the west side of Phnom Penh. Wide planted avenues, solar street lighting, generous private lots, and lived-in neighborhoods sit alongside Williams Plaza, parks, sports courts, and Paññāsāstra International School.',
    mapQuery: 'Borey Williams Angkor Chey, Kambol, Phnom Penh, Cambodia',
    heroImage: {
      src: '/_astro/community-aerial-01.webp',
      alt: 'Aerial view of Borey Williams Angkor Chey in west Phnom Penh',
    },
    gallery: [
      {
        src: '/_astro/community-aerial-01.webp',
        thumbSrc: '/_astro/community-aerial-01-thumb.webp',
        alt: 'Aerial view of Borey Williams Angkor Chey surrounded by open greenery',
        caption: 'Master-planned layout in west Phnom Penh',
        width: 1400,
        height: 933,
      },
      {
        src: '/_astro/community-streets-01.webp',
        thumbSrc: '/_astro/community-streets-01-thumb.webp',
        alt: 'Tree-lined street and completed villa driveway at Borey Williams Angkor Chey',
        caption: 'Completed avenues with private driveways and landscaped yards',
        width: 1400,
        height: 933,
      },
      {
        src: '/_astro/community-amenities-01.webp',
        thumbSrc: '/_astro/community-amenities-01-thumb.webp',
        alt: 'Borey Williams Angkor Chey community recreational amenities',
        caption: 'Resident clubhouse, pool, and recreational spaces',
        width: 1400,
        height: 873,
      },
      {
        src: '/_astro/community-school-01.webp',
        thumbSrc: '/_astro/community-school-01-thumb.webp',
        alt: 'Paññāsāstra International School, Borey Williams Branch campus',
        caption: 'Paññāsāstra International School inside the community gates',
        width: 1400,
        height: 1050,
      },
      {
        src: '/_astro/community-amenities-02.webp',
        thumbSrc: '/_astro/community-amenities-02-thumb.webp',
        alt: 'Landscaped community grounds and leisure facilities at Borey Williams Angkor Chey',
        caption: 'Manicured gardens and outdoor lifestyle zones',
        width: 1400,
        height: 812,
      },
    ],
    houseIds: [
      'california',
      'oasis',
      'legacy',
      'sky',
      'regency',
      'berkshire',
      'jasmine',
      'shophouse',
    ],
    hasCustomHome: true,
    facilities: [
      {
        id: 'pool',
        name: 'Swimming Pool',
        category: 'Recreation',
        description:
          'Resort-style resident swimming pool and deck designed for family relaxation and daily exercise.',
      },
      {
        id: 'tennis',
        name: 'Tennis Court',
        category: 'Recreation',
        description:
          'Dedicated outdoor tennis court within the community sports and recreation precinct.',
      },
      {
        id: 'gym',
        name: 'Fitness Center & Sports Areas',
        category: 'Recreation',
        description:
          'Resident fitness facilities and open recreational courts for active everyday living.',
      },
      {
        id: 'playground',
        name: "Children's Playground",
        category: 'Recreation',
        description:
          'Safe, neighborhood play areas nestled within shaded community parkland.',
      },
      {
        id: 'parks',
        name: 'Green Spaces, Gardens & Walking Paths',
        category: 'Recreation',
        description:
          'Tree-lined sidewalks, manicured gardens, BBQ picnic zones, and landscaped green corridors.',
      },
      {
        id: 'williams-plaza',
        name: 'Williams Plaza',
        category: 'Retail & Dining',
        description:
          'Integrated commercial and lifestyle hub featuring retail shops, dining, and neighborhood services.',
      },
      {
        id: 'minimart',
        name: 'Mini Mart & Commercial Spaces',
        category: 'Retail & Dining',
        description:
          'Convenient daily essentials, shophouse retail frontage, and neighborhood conveniences.',
      },
      {
        id: 'school',
        name: 'Paññāsāstra International School (K–12)',
        category: 'Education & Health',
        description:
          'Operating K–12 international school branch located directly inside the community gates.',
      },
      {
        id: 'security-parking',
        name: '24/7 Gated Security & Parking Facilities',
        category: 'Community & Security',
        description:
          'Controlled gatehouse access, CCTV monitoring, solar street lighting, and resident/visitor parking.',
      },
    ],
    masterPlanZones: [
      {
        zone: 'Zone 01',
        title: 'Estate & Luxury Villa Enclaves',
        detail:
          'Generous 400 m² to 600 m² plots accommodating California Villa, Oasis Villa, and Custom Home residences.',
      },
      {
        zone: 'Zone 02',
        title: 'Family & Twin Villa Neighborhoods',
        detail:
          'Tree-lined residential avenues featuring Legacy, Sky, Regency, Jasmine, and Berkshire villa streets.',
      },
      {
        zone: 'Zone 03',
        title: 'Williams Plaza & Shophouse Corridor',
        detail:
          'Commercial-residential shophouses, Mini Mart, dining, and 30+ retail spaces near the community frontage.',
      },
      {
        zone: 'Zone 04',
        title: 'Education, Parks & Recreation Hub',
        detail:
          'Paññāsāstra International School campus, swimming pool, tennis court, playground, and walking paths.',
      },
    ],
    masterPlanNote:
      'Individual lot release availability changes as construction milestones progress. Contact our sales team for the current Angkor Chey site release map.',
  },
  {
    id: 'pka-romdul',
    name: 'Borey Williams Pka Romdul',
    shortName: 'Pka Romdul',
    location: 'Romdul Village, Khan Kambol, Phnom Penh',
    district: 'Khan Kambol · Phnom Penh',
    status: 'Established Residential Community · 330+ Homes',
    statusTone: 'established',
    tagline:
      'Our foundational landmark community of over 330 single-family homes, complete with school, health clinic, and Romdul Market.',
    overview:
      'Borey Williams Pka Romdul established Borey Williams’s reputation for American-inspired family housing in Phnom Penh. Spanning over 330 completed single-family residences in Kambol District, the neighborhood centers daily life around its own private school, on-site health clinic, parks, and Romdul Market.',
    mapQuery: 'Kambol District, Phnom Penh, Cambodia',
    heroImage: {
      src: '/_astro/community-streets-02.webp',
      alt: 'Completed Borey Williams residential neighborhood streets and gardens',
    },
    gallery: [
      {
        src: '/_astro/community-streets-02.webp',
        thumbSrc: '/_astro/community-streets-02-thumb.webp',
        alt: 'Completed Borey Williams residences, gardens, and paved neighborhood streets',
        caption: 'Established neighborhood streets and private yards',
        width: 1400,
        height: 933,
      },
      {
        src: '/_astro/delivered-home-08.webp',
        thumbSrc: '/_astro/delivered-home-08-thumb.webp',
        alt: 'Completed Borey Williams single-family home',
        caption: 'Delivered family residences in Kambol District',
        width: 1400,
        height: 933,
      },
      {
        src: '/_astro/community-aerial-02.webp',
        thumbSrc: '/_astro/community-aerial-02-thumb.webp',
        alt: 'Overhead view of completed Borey Williams residential blocks',
        caption: 'Full-scale completed residential blocks',
        width: 1400,
        height: 933,
      },
    ],
    houseIds: ['legacy', 'regency', 'jasmine'],
    hasCustomHome: false,
    facilities: [
      {
        id: 'romdul-school',
        name: 'Private Neighborhood School',
        category: 'Education & Health',
        description:
          'On-site private schooling established within the community for resident families.',
      },
      {
        id: 'romdul-clinic',
        name: 'On-Site Health Clinic',
        category: 'Education & Health',
        description:
          'Dedicated community health clinic providing convenient local medical care for residents.',
      },
      {
        id: 'romdul-market',
        name: 'Romdul Market & Retail Spaces',
        category: 'Retail & Dining',
        description:
          'Everyday fresh market, shophouse storefronts, and neighborhood retail services.',
      },
      {
        id: 'romdul-parks',
        name: 'Green Spaces & Community Parks',
        category: 'Recreation',
        description:
          'Landscaped neighborhood green areas and calm residential streets.',
      },
      {
        id: 'romdul-security',
        name: 'Gated Community Security & Parking',
        category: 'Community & Security',
        description:
          'Controlled neighborhood entry, paved residential roads, and private off-street home parking.',
      },
    ],
    masterPlanZones: [
      {
        zone: 'Zone 01',
        title: '330+ Single-Family Home Lanes',
        detail:
          'Established residential streets featuring Legacy, Regency, Jasmine, and Berkshire villa designs.',
      },
      {
        zone: 'Zone 02',
        title: 'Romdul Market & Shophouse Frontage',
        detail:
          'Active neighborhood commercial hub serving daily groceries, retail, and local businesses.',
      },
      {
        zone: 'Zone 03',
        title: 'School, Clinic & Park Precinct',
        detail:
          'Integrated private school, health clinic, and landscaped green areas within walking distance.',
      },
    ],
    masterPlanNote:
      'Borey Williams Pka Romdul is an established, lived-in community. Contact our sales team regarding any current availability or resale opportunities.',
  },
];
