export const company = {
  name: 'Borey Williams',
  legalName: 'Borey Williams Co., Ltd.',
  email: 'info@boreywilliams.com',
  phones: ['+(855) 085 200 909', '+(855) 069 32 82 02'],
  address: 'Angkor Chey Village, Snao District, Phnom Penh, Cambodia',
  bookingUrl: (import.meta.env.VITE_BOOKING_URL || '').trim() || '/contact',
} as const;

export const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/villas', label: 'Homes' },
  { href: '/lifestyle', label: 'Lifestyle' },
  { href: '/location', label: 'Location' },
  { href: '/contact', label: 'Contact' },
] as const;

export const INTRO_STATS = [
  { value: '8+', label: 'Years building in Cambodia' },
  { value: '640', label: 'Homes sold' },
  { value: '521', label: 'Homes delivered' },
  { value: 'K–12', label: 'International school on site' },
] as const;

export const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'American-Style Architecture',
    body: 'Spacious layouts, modern design, and private gardens.',
  },
  {
    num: '02',
    title: 'Master-Planned Communities',
    body: 'Secure neighborhoods with green spaces and family amenities.',
  },
  {
    num: '03',
    title: 'Trusted Home Delivery',
    body: 'Completed homes and milestone-based payments.',
  },
  {
    num: '04',
    title: 'Ownership Options',
    body: 'International buyers can explore legally structured ownership options.',
  },
] as const;

export const WHY_REASONS = [
  {
    num: '01',
    title: 'A US dollar economy.',
    body: 'Cambodia operates widely in US dollars—buy, pay bills, and hold property value in USD.',
  },
  {
    num: '02',
    title: 'Legal house ownership.',
    body: 'Under the 2019 Trust Law, a licensed trustee holds title in a registered trust with you named as owner—for a landed villa, not only a condo.',
  },
  {
    num: '03',
    title: 'Your money goes further.',
    body: 'Verified flagship villas begin at $224,000 for a 4-bedroom, 5-bathroom Legacy Villa on a 300 m² lot—far more space than regional resort markets.',
  },
  {
    num: '04',
    title: 'A capital city, not a resort town.',
    body: 'Phnom Penh offers international schools, private hospitals, shopping malls, and Techo International Airport.',
  },
] as const;

export type ConnectivityCategory =
  | 'All'
  | 'Schools'
  | 'Hospitals & Clinics'
  | 'Shopping Centers'
  | 'Main Roads & Airport'
  | 'Landmarks';

export interface TravelTimeItem {
  label: string;
  category: Exclude<ConnectivityCategory, 'All'>;
  mapQuery: string;
  note?: string;
  value?: string;
  toValue?: string;
  unit?: string;
  onsite?: boolean;
}

export const TRAVEL_TIMES: TravelTimeItem[] = [
  {
    label: 'Paññāsāstra International School, Borey Williams Branch',
    category: 'Schools',
    mapQuery:
      'Borey Williams Angkor Chey, Angkor Chey Village, Snao District, Phnom Penh, Cambodia',
    onsite: true,
    note: 'Located inside Borey Williams Angkor Chey',
  },
  {
    label: 'Williams Plaza & Mini Mart',
    category: 'Shopping Centers',
    mapQuery:
      'Borey Williams Angkor Chey, Angkor Chey Village, Snao District, Phnom Penh, Cambodia',
    onsite: true,
    note: 'On-site commercial hub at Angkor Chey',
  },
  {
    label: 'Lucky Supermarket',
    category: 'Shopping Centers',
    mapQuery: 'Lucky Supermarket, Phnom Penh, Cambodia',
    value: '10',
    unit: 'mins',
  },
  {
    label: 'Aeon Mall 2',
    category: 'Shopping Centers',
    mapQuery: 'AEON Mall 2, Phnom Penh, Cambodia',
    value: '30',
    unit: 'mins',
  },
  {
    label: 'Techo National Hospital',
    category: 'Hospitals & Clinics',
    mapQuery: 'Techo National Hospital, Cambodia',
    value: '15',
    unit: 'mins',
  },
  {
    label: 'Techo International Airport',
    category: 'Main Roads & Airport',
    mapQuery: 'Techo International Airport, Cambodia',
    value: '40',
    unit: 'mins',
  },
  {
    label: 'Central Phnom Penh (Independence Monument, 24 km)',
    category: 'Main Roads & Airport',
    mapQuery: 'Independence Monument, Phnom Penh, Cambodia',
    note: 'Depending on traffic via National Road 4 & main corridors',
    value: '40',
    toValue: ' to 60',
    unit: 'mins',
  },
  {
    label: 'ABA Bank',
    category: 'Landmarks',
    mapQuery: 'ABA Bank, Phnom Penh, Cambodia',
    value: '10',
    unit: 'mins',
  },
  {
    label: 'Royal Phnom Penh Golf Club',
    category: 'Landmarks',
    mapQuery: 'Royal Phnom Penh Golf Club, Cambodia',
    value: '15',
    unit: 'mins',
  },
];

export const TRACK_RINGS = [
  { value: 8, max: 10, label: 'years' },
  { value: 640, max: 640, label: 'sold' },
  { value: 521, max: 640, label: 'delivered' },
] as const;

export const COMPARE_ROWS = [
  {
    market: 'Cambodia',
    gets: '100% foreign ownership of a landed home, through a registered trust',
    isOurs: true,
  },
  {
    market: 'Thailand',
    gets: 'A 49% company structure, or a 30-year lease',
    isOurs: false,
  },
  {
    market: 'Vietnam',
    gets: 'A 50-year leasehold',
    isOurs: false,
  },
  {
    market: 'Indonesia',
    gets: 'Use rights, not ownership',
    isOurs: false,
  },
  {
    market: 'Malaysia',
    gets: 'Price floors from RM1 million, plus state approval',
    isOurs: false,
  },
  {
    market: 'Philippines',
    gets: 'Condominiums only, and no landed property',
    isOurs: false,
  },
] as const;

export const OWNERSHIP_PILLARS = [
  {
    title: 'A licensed trustee holds the title.',
    body: 'Phillip Trust, part of the Phillip Capital group, holds the hard title inside a trust created for you. It acts on your instructions and has no right to use, sell, or benefit from your home.',
  },
  {
    title: 'It is not a nominee arrangement.',
    body: "A nominee is a private individual holding property informally, which is risky and unenforceable. Your trust is registered with the government's Trust Regulator, and the certificate naming you is issued in your own name.",
  },
  {
    title: 'You keep every right.',
    body: 'Live in it, lease it, sell it to a Cambodian or a foreign buyer, or leave it to your heirs. The trust renews at the end of its term as a routine administrative step.',
  },
] as const;

export const BUYING_STEPS = [
  {
    num: '1',
    title: 'Register.',
    body: 'We send floor plans, prices, and the ownership guide the same day.',
  },
  {
    num: '2',
    title: 'See it.',
    body: 'Visit us in Phnom Penh, or take a live video tour from home.',
  },
  {
    num: '3',
    title: 'Reserve and sign.',
    body: 'Choose your villa and lot. Sign the sales agreement and pay 30%. Your price is fixed.',
  },
  {
    num: '4',
    title: 'We build. You pay by milestone.',
    body: '20% at pilings, 20% at roof, 20% at tile work, 10% at handover. Your money follows the construction, not the calendar. Typical build time is 18 to 24 months.',
  },
  {
    num: '5',
    title: 'Handover.',
    body: 'Your villa is complete, the title moves into your trust, and you are registered as the owner.',
  },
] as const;

export const HOMEOWNER_EXPERIENCE_PILLARS = [
  {
    num: '01',
    title: 'Spacious Lots & True Privacy',
    detail:
      'Residents highlight having private driveways, side setbacks, and landscaped yards rarely available at comparable price points in Phnom Penh.',
  },
  {
    num: '02',
    title: 'Lived-In Neighborhood Confidence',
    detail:
      'With 521 homes delivered across completed phases, prospective buyers can walk finished streets and inspect real build quality before committing.',
  },
  {
    num: '03',
    title: 'On-Site Daily Convenience',
    detail:
      'Families benefit from Paññāsāstra International School inside Angkor Chey, alongside Williams Plaza, parks, pool, and 24/7 gated entry.',
  },
] as const;

export const AFTER_SALES_SERVICES = [
  {
    title: 'Dedicated Pre-Handover & Key Inspection',
    description:
      'Every residence undergoes a formal walkthrough inspection with our engineering and customer service team prior to key handover.',
  },
  {
    title: 'Community & Property Management',
    description:
      'Ongoing care of gated security, common landscaping, solar street lighting, waste collection, and recreational amenities.',
  },
  {
    title: 'Title & Trust Registration Coordination',
    description:
      'Full coordination for hard title transfer and, for international buyers, licensed trust registration under the 2019 Trust Law.',
  },
  {
    title: 'Cambodia & US Customer Support',
    description:
      'Direct assistance through our Phnom Penh sales and customer care office as well as Borey Williams USA LLC for overseas buyers.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'Can a foreigner really own a villa in Cambodia?',
    a: 'Yes. Cambodia is the only market in Southeast Asia that allows 100% foreign ownership of a landed home. Under the 2019 Trust Law a licensed trustee holds the title in a registered trust, and you are registered as the owner, with the right to live in, lease, sell, or pass on the villa. Have your own lawyer review it. We welcome that.',
  },
  {
    q: 'Is this a nominee arrangement?',
    a: "No. A nominee is a private individual holding property informally, which is risky and unenforceable. A trust is held by a licensed, regulated trustee and registered with the government's Trust Regulator.",
  },
  {
    q: 'Which Borey Williams projects are available?',
    a: 'Borey Williams has developed Borey Williams Pka Romdul (an established 330+ home community in Kambol District) and Borey Williams Angkor Chey (our flagship gated community in Sangkat Snor, Khan Kambol with active phases, Custom Home options, Williams Plaza, and Paññāsāstra International School).',
  },
  {
    q: 'Can I customize my house design or request a Custom Home?',
    a: 'Yes. At Borey Williams Angkor Chey, buyers can select customization and upgrade options early in construction—or work directly with our architectural team through our Custom Home service on standard or expanded lots.',
  },
  {
    q: 'What does it cost beyond the villa price?',
    a: 'A five-year trust package (from $5,775, depending on the villa), one-time government transfer fees at handover, and VAT where it applies. We give you every cost in writing before you sign.',
  },
  {
    q: 'How do I pay from overseas?',
    a: 'By international wire in US dollars, against an invoice for each construction milestone. Buyers in the United States can also pay by ACH, Zelle, or check through Borey Williams USA LLC, our wholly owned US subsidiary.',
  },
  {
    q: 'Do I have to fly to Cambodia to buy?',
    a: 'No, but we hope you will. Many buyers start with a live video tour. If you visit, we will show you finished homes, the school, and homes under construction.',
  },
  {
    q: 'How long does it take to build?',
    a: 'Typically 18 to 24 months from signing. Some homes are already under construction and finish sooner.',
  },
  {
    q: 'What after-sales support is provided after handover?',
    a: 'Our customer support and estate management teams remain on site to assist with community maintenance, security, utility setup, and ongoing homeowner inquiries.',
  },
  {
    q: 'Can I sell my home later?',
    a: 'Yes. Your ownership can be transferred to another buyer, Cambodian or foreign.',
  },
] as const;

export const PREFERRED_PROJECT_OPTIONS = [
  'Borey Williams Angkor Chey',
  'Borey Williams Pka Romdul',
  'Custom Home Consultation',
  'Not sure yet',
] as const;

export const VISITOR_TYPE_OPTIONS = [
  'Visiting Alone',
  'With Friends',
  'With Colleagues',
  'With Family',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Under $250,000',
  '$250,000 to $450,000',
  '$450,000 to $750,000',
  'Over $750,000',
  'Not sure yet',
] as const;

export const PURPOSE_OPTIONS = [
  'A home to live in',
  'A home to retire to',
  'A second home',
  'An investment property',
  'Just exploring',
] as const;

export const FORM_COPY = {
  errors: {
    required: 'Please fill this in.',
    email: 'That email address does not look right.',
    phone: 'Please enter a mobile number with digits only.',
    visitors: 'Please enter at least 1 visitor.',
    consent: 'Please tick the box so we can contact you.',
    tooFast: 'Please take a moment and try again.',
    generic:
      'Something went wrong. Your details are still here, please try again or reach us directly by phone or email.',
  },
  sending: 'SENDING',
} as const;
