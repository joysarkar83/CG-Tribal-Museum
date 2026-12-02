export type MuseumTabId = 'tribal' | 'freedom';

export interface MuseumStat {
  target: number;
  plus?: boolean;
  label: string;
  icon: 'alert' | 'pin' | 'clock' | 'star' | 'exhibit' | 'info';
}

export interface MuseumTabContent {
  id: MuseumTabId;
  tabLabel: string;
  description: string;
  galleryRoute: string;
  stats: MuseumStat[];
}

export interface ComparisonRow {
  category: string;
  tribal: string;
  freedom: string;
}

export const MUSEUM_TABS: MuseumTabContent[] = [
  {
    id: 'tribal',
    tabLabel: 'Tribal Museum',
    description:
      'The Tribal Museum showcases the rich cultural heritage and traditions of indigenous communities of Chhattisgarh. Through artifacts, artwork, and interactive displays, we highlight the unique cultural expressions, customs, and historical struggles of tribal communities.',
    galleryRoute: '/tribal-gallery',
    stats: [
      { target: 50, plus: true, label: 'Artifacts & Cultural Items', icon: 'alert' },
      { target: 7, plus: false, label: 'Tribal Communities Represented', icon: 'pin' },
      { target: 150, plus: true, label: 'Years of Preserved History', icon: 'clock' },
    ],
  },
  {
    id: 'freedom',
    tabLabel: 'Freedom Fighters Museum',
    description:
      "The Freedom Fighters Museum honors the brave men and women who fought for India's independence. Through historical displays, personal artifacts, and compelling narratives, we tell the story of the struggle against colonial rule and the birth of independent India.",
    galleryRoute: '/freedom-fighter-gallery',
    stats: [
      { target: 75, plus: true, label: 'Freedom Fighters Honored', icon: 'star' },
      { target: 38, plus: false, label: 'Historical Exhibitions', icon: 'exhibit' },
      { target: 24, plus: false, label: 'Significant Historical Events', icon: 'info' },
    ],
  },
];

export const TRIBAL_HIGHLIGHTS: string[] = [
  "Immersive dioramas recreating authentic tribal villages with traditional housing, tools, and daily activities of Chhattisgarh's indigenous communities.",
  'Extensive collection of rare tribal musical instruments with interactive audio stations allowing visitors to experience traditional sounds and rhythms.',
  'Detailed exhibits on traditional medicinal practices, sustainable farming techniques, and ecological knowledge systems preserved for generations.',
  'Gallery dedicated to tribal art forms including paintings, sculptures, pottery, and textiles, showcasing the artistic traditions of various communities.',
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Main Focus',
    tribal: 'Indigenous cultures, traditions, and lifestyle',
    freedom: 'Independence movement, rebellions, and resistance',
  },
  {
    category: 'Time Period',
    tribal: 'Pre-historic to contemporary tribal life',
    freedom: '1857 to 1947 with emphasis on regional movements',
  },
  {
    category: 'Key Exhibits',
    tribal: 'Artifacts, tools, handicrafts, art, clothing',
    freedom: 'Historical documents, photographs, weapons, personal items',
  },
  {
    category: 'Visitor Experience',
    tribal: 'Immersive cultural displays with audio-visual components',
    freedom: 'Chronological journey through the independence struggle',
  },
];
