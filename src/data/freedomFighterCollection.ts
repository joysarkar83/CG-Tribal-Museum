import { ASSETS, type AssetEntry } from '../config/assets';

export interface CollectionItem {
  id: string;
  title: string;
  summary: string;
  fullText: string;
  image: AssetEntry;
  filterCategories: string[];
  chips: string[];
  origin: string;
  age: string;
  materials: string;
  categoryDisplay: string;
}

export const COLLECTION_HERO = {
  title: 'Freedom Fighter Collection',
  backgroundImage: ASSETS.freedomFighterGallery[3], // Freedom-Fighter-Museum-Gallery/3.jpg
};

export const COLLECTION_INTRO =
  "Our collection features authentic artifacts from tribal freedom struggles across India, each telling a powerful story of resistance, sacrifice, and determination. These objects provide tangible connections to indigenous communities' fight for dignity, autonomy, and justice throughout history—from early rebellions against colonial powers to modern movements for self-determination and environmental justice.";

export const COLLECTION_FILTER_TABS = [
  { id: 'all', label: 'All Categories' },
  { id: 'Historical', label: 'Historical' },
  { id: 'Symbolic', label: 'Symbolic' },
  { id: 'Weapons', label: 'Weapons' },
  { id: 'Documents', label: 'Documents' },
  { id: 'Protest Items', label: 'Protest Items' },
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'revolutionary-flag',
    title: 'Revolutionary Flag',
    summary:
      'Handcrafted flags carried by tribal freedom fighters during resistance movements against colonial rule.',
    fullText:
      'This flag was carried by tribal warriors during the Bhumkal Revolt of 1910. The distinctive red color represents the blood shed for freedom, while the triangular shape symbolizes the mountains that sheltered rebel forces. It served both as a rallying symbol and a means of communication during coordinated attacks against colonial outposts.',
    image: ASSETS.freedomFighterCollection.flag,
    filterCategories: ['Historical', 'Symbolic', 'Protest Items'],
    chips: ['Historical', 'Symbolic'],
    origin: 'Bastar Region',
    age: 'Circa 1910',
    materials: 'Hand-spun cotton, natural dyes',
    categoryDisplay: 'Historical, Symbolic',
  },
  {
    id: 'war-drum',
    title: 'War Drum',
    summary:
      'Ceremonial drum used to rally tribal communities and coordinate resistance movements during uprisings.',
    fullText:
      'These drums played a crucial role in tribal uprisings, serving as a sophisticated communication system that could relay messages across vast distances. Each rhythm pattern conveyed specific information: calls to assemble, warnings of approaching enemy forces, or signals to begin coordinated attacks. Colonial authorities frequently confiscated and destroyed these drums, recognizing their strategic importance to resistance movements.',
    image: ASSETS.freedomFighterCollection.drum,
    filterCategories: ['Communication', 'Cultural'],
    chips: ['Communication', 'Cultural'],
    origin: 'Multiple tribal regions',
    age: '19th century',
    materials: 'Hollowed tree trunk, animal hide, natural fibers',
    categoryDisplay: 'Communication, Cultural',
  },
  {
    id: 'revolutionary-correspondence',
    title: 'Revolutionary Correspondence',
    summary:
      'Rare letters exchanged between tribal leaders planning resistance strategies against colonial oppression.',
    fullText:
      'This collection of letters reveals the sophisticated organizational networks that tribal resistance leaders developed. Written in indigenous languages and often using coded language to avoid detection, these documents detail planned uprisings, resource distribution, and alliance-building between different tribal communities. They provide crucial evidence that tribal resistance was strategically coordinated rather than spontaneous.',
    image: ASSETS.freedomFighterCollection.lipi,
    filterCategories: ['Documents', 'Historical'],
    chips: ['Documents', 'Historical'],
    origin: 'Central India',
    age: 'Early 20th Century',
    materials: 'Handmade paper, natural inks',
    categoryDisplay: 'Documents, Historical',
  },
];
