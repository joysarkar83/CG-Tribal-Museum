import { ASSETS, type AssetEntry } from '../config/assets';

export interface FeatureBlock {
  title: string;
  description: string;
  image: AssetEntry;
  imagePosition: 'left' | 'right';
}

export interface InfoCardData {
  title: string;
  icon: AssetEntry;
  lines?: string[];
  note: string;
  mapEmbedUrl?: string;
}

export const TRIBAL_MUSEUM_HERO = {
  title: 'Chhattisgarh Tribal Museum',
  subtitle: 'A place of Tribal Culture, Tradition and Heritage.',
  backgroundImage: ASSETS.slideshow1[1], // SlideShow1/2.jpg
};

export const TRIBAL_MUSEUM_SECTIONS: FeatureBlock[] = [
  {
    title: 'About the Museum',
    description:
      'Step into a world where ancient traditions come alive. Our Tribal Heritage Museum celebrates the rich cultural Heritage of indigenous communities, preserving their wisdom, art, and stories for future generations. Through carefully collected exhibitions, we invite you to explore the profound connection between tribal peoples and their natural environment, their spiritual beliefs, and their unique artistic expressions.',
    image: ASSETS.slideshow1[4], // SlideShow1/5.jpg
    imagePosition: 'right',
  },
  {
    title: 'Our Collection',
    description:
      'Our collection features over 10,000 carefully preserved artifacts, each telling a unique story of indigenous heritage. From intricately crafted ceremonial masks and traditional weapons to healing herbs and musical instruments, every item represents the ingenuity, spirituality, and artistic expression of tribal communities. Special exhibits highlight the sustainable practices that have allowed these cultures to thrive in harmony with nature for thousands of years.',
    image: ASSETS.slideshow1[5], // SlideShow1/6.jpg
    imagePosition: 'left',
  },
  {
    title: 'Visiting Experience',
    description:
      'Immerse yourself in the vibrant traditions of tribal peoples through our interactive exhibits, cultural demonstrations, and educational programs. Witness traditional crafting techniques, participate in storytelling sessions, and experience the rhythmic power of tribal music. Our knowledgeable guides, many from tribal communities themselves, offer insights that bring each artifact and story to life.',
    image: ASSETS.slideshow1[6], // SlideShow1/7.jpg
    imagePosition: 'right',
  },
];

export const SHARED_MUSEUM_INFO_CARDS: InfoCardData[] = [
  {
    title: 'Admission Fees',
    icon: ASSETS.icons.rupeeSymbol,
    lines: [
      '₹20 - Adults',
      '₹10 - Students & Seniors Citizens',
      'Free - Physically challenged & Children under 12',
      '₹150 - Foreigners',
    ],
    note: 'Special discounts available for groups of 10 or more, please inquire at the ticket counter.',
  },
  {
    title: 'Museum Hours',
    icon: ASSETS.icons.clock,
    lines: ['Tuesday - Sunday: 10:30AM - 6PM', 'Monday: Closed'],
    note: 'Museum is closed on Holi, Dussehra, and Diwali.',
  },
  {
    title: 'Location',
    icon: ASSETS.icons.location,
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.7634658522675!2d81.75928696990009!3d21.12901032778747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28c5001609da89%3A0x2907ae361d533fef!2sTribal%20Freedom%20Fighter%20Museum%2C%20Naya%20Raipur!5e1!3m2!1sen!2sin!4v1757140682743!5m2!1sen!2sin',
    note: 'Tribal Freedom Fighter Museum, Naya Raipur',
  },
];
