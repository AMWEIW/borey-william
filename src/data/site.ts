export const company = {
  name: 'Borey Williams',
  email: 'info@boreywilliams.com',
  phones: ['+(855) 085 200 909', '+(855) 069 32 82 02'],
  address: 'Angkor Chey Village, Snao District, Phnom Penh, Cambodia',
  bookingUrl: (import.meta.env.VITE_BOOKING_URL || '').trim() || '/contact',
} as const;

export const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/villas', label: 'Villas' },
  { href: '/lifestyle', label: 'Lifestyle' },
  { href: '/location', label: 'Location' },
  { href: '/contact', label: 'Contact' },
] as const;

export const INTRO_STATS = [
  { value: '8', label: 'years building' },
  { value: '640', label: 'homes sold' },
  { value: '521', label: 'homes delivered' },
  { value: 'K-12', label: 'international school on site' },
] as const;

export const WHY_REASONS = [
  {
    num: '01',
    title: 'A US dollar economy.',
    body: 'Cambodia runs on US dollars—buy, pay bills, and hold value in USD.',
  },
  {
    num: '02',
    title: 'Legal house ownership.',
    body: 'Under the 2019 Trust Law, a licensed trustee holds title in a registered trust with you named as owner—for a landed villa, not only a condo.',
  },
  {
    num: '03',
    title: 'Your money goes further.',
    body: 'A 4-bedroom, 5-bathroom villa starts at $224,000—far more space than Phuket, Bali, or home.',
  },
  {
    num: '04',
    title: 'A capital city, not a resort town.',
    body: 'Phnom Penh offers international schools, private hospitals, malls, and an international airport.',
  },
] as const;

export interface TravelTimeItem {
  label: string;
  mapQuery: string;
  note?: string;
  value?: string;
  toValue?: string;
  unit?: string;
  onsite?: boolean;
}

export const TRAVEL_TIMES: TravelTimeItem[] = [
  { label: 'Techo International Airport', mapQuery: 'Techo International Airport, Cambodia', value: '40', unit: 'mins' },
  {
    label: 'Central Phnom Penh (Independence Monument, 24 km)',
    mapQuery: 'Independence Monument, Phnom Penh, Cambodia',
    note: 'depending on traffic',
    value: '40',
    toValue: ' to 60',
    unit: 'mins',
  },
  { label: 'Techo National Hospital', mapQuery: 'Techo National Hospital, Cambodia', value: '15', unit: 'mins' },
  { label: 'Aeon Mall 2', mapQuery: 'AEON Mall 2, Phnom Penh, Cambodia', value: '30', unit: 'mins' },
  { label: 'Lucky Supermarket', mapQuery: 'Lucky Supermarket, Phnom Penh, Cambodia', value: '10', unit: 'mins' },
  { label: 'ABA Bank', mapQuery: 'ABA Bank, Phnom Penh, Cambodia', value: '10', unit: 'mins' },
  { label: 'Royal Phnom Penh Golf Club', mapQuery: 'Royal Phnom Penh Golf Club, Cambodia', value: '15', unit: 'mins' },
  {
    label: 'Paññāsāstra International School, Borey Williams Branch',
    mapQuery: 'Borey Williams Angkor Chey, Angkor Chey Village, Snao District, Phnom Penh, Cambodia',
    onsite: true,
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
    q: 'Can I sell it later?',
    a: 'Yes. Your ownership can be transferred to another buyer, Cambodian or foreign.',
  },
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
    consent: 'Please tick the box so we can contact you.',
    tooFast: 'Please take a moment and try again.',
    generic:
      'Our email registration service is temporarily unavailable. Your details are still here—please reach our team directly by phone or email.',
  },
  sending: 'SENDING',
} as const;
