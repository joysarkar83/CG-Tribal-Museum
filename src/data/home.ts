import { ASSETS, type AssetEntry } from '../config/assets';

export interface LeaderHighlight {
  name: string;
  designation: string;
  quote: string;
  image: AssetEntry;
}

export interface ImpactMetric {
  target: number;
  plus?: boolean;
  title: string;
  info: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_SLIDESHOW: readonly AssetEntry[] = ASSETS.slideshow1;

export const DUAL_BANNER = {
  background: ASSETS.others.finalBanner,
  tribalLabelLine1: 'Chhattisgarh Tribal',
  tribalLabelLine2: 'Museum',
  tribalTo: '/tribal-museum',
  freedomLabelLine1: 'Tribal Freedom',
  freedomLabelLine2: 'Fighter Museum',
  freedomTo: '/freedom-fighter-museum',
};

export const HOME_LEADERS: LeaderHighlight[] = [
  {
    name: 'Smt. Droupadi Murmu',
    designation: 'Hon’ble President of India',
    quote:
      '"The tribal heritage of India reflects our deep connection with nature and our respect for every form of life. Preserving it is preserving our identity."',
    image: ASSETS.logos.president,
  },
  {
    name: 'Shri Narendra Modi',
    designation: 'Hon’ble Prime Minister of India',
    quote:
      '"India\'s tribal communities embody the spirit of courage, self-reliance, and harmony with nature. Their contribution to the nation\'s progress is invaluable."',
    image: ASSETS.logos.pm,
  },
];

export const VISITOR_TICKET = {
  title: 'Information For Visitors',
  desktopImage: ASSETS.others.ticket,
  mobileImage: ASSETS.others.ticketHalf,
  background: ASSETS.others.ticketBg,
};

export const MUSEUM_IMPACT: ImpactMetric[] = [
  {
    target: 500,
    plus: true,
    title: 'Artifacts Preserved',
    info: 'Carefully curated artifacts representing the rich heritage of indigenous communities.',
  },
  {
    target: 43,
    plus: false,
    title: 'Tribal Communities',
    info: 'Representing the diverse cultures and traditions of indigenous peoples.',
  },
  {
    target: 2000,
    plus: true,
    title: 'Annual Visitors',
    info: 'Engaging with our exhibits, workshops, and educational programs.',
  },
  {
    target: 15,
    plus: true,
    title: 'Educational Programs',
    info: 'Workshops, seminars, and outreach initiatives conducted annually.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Can I take photographs inside the museum?',
    answer: 'Yes, you can take photographs inside the Museum.',
  },
  {
    question: 'Is the museum accessible for visitors with disabilities?',
    answer: 'Yes, the museum is accessible for visitors with disabilities.',
  },
  {
    question: 'Do you offer any discount for group visits?',
    answer: 'Yes, we do offer a discount for group visits.',
  },
  {
    question: 'Are tour guides available?',
    answer: 'Yes, tour guides are available.',
  },
];
