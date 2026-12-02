export interface VisionSectionBlock {
  title: string;
  paragraphs?: string[];
  quote?: string;
  quotePosition?: 'middle' | 'end';
  points?: string[];
}

export const VISION_SECTIONS: VisionSectionBlock[] = [
  {
    title: 'Vision Statement',
    paragraphs: [
      'Our vision is to create a dynamic cultural institution that preserves, celebrates, and promotes the rich heritage of tribal communities and freedom fighters, fostering understanding and appreciation across generations and cultures.',
      'We envision a museum that not only preserves artifacts but also serves as a living cultural center where traditions are kept alive, stories are shared, and new generations can connect with their roots while building a more inclusive future.',
    ],
    quote:
      'To be a world-class museum that serves as a cultural bridge between past and future, honoring indigenous wisdom and the spirit of freedom through engaging experiences that educate, inspire, and transform.',
    quotePosition: 'middle',
  },
  {
    title: 'Mission',
    paragraphs: [
      'Our mission is to collect, preserve, research, exhibit, and interpret the material culture and historical narratives of tribal communities and freedom fighters, creating meaningful connections between our heritage and contemporary society.',
      'We are committed to:',
    ],
    points: [
      'Preserving the tangible and intangible heritage of indigenous communities',
      'Documenting and honoring the legacy of freedom fighters who shaped our nation',
      'Creating inclusive and accessible educational experiences for diverse audiences',
      'Fostering dialogue and understanding across cultures and generations',
      'Supporting research that enhances knowledge about tribal history and independence movements',
      'Engaging with communities to ensure authentic representation and shared authority',
    ],
  },
  {
    title: 'Core Values',
    points: [
      'Respect: Honoring the diversity and dignity of all cultures, perspectives, and individuals',
      'Authenticity: Ensuring truthful and accurate representation of historical narratives and cultural practices',
      'Community: Working collaboratively with indigenous communities and stakeholders',
      'Innovation: Embracing new ideas and technologies to enhance the visitor experience',
      'Accessibility: Making our collections and programs available to all people',
      'Stewardship: Responsibly caring for cultural heritage for future generations',
    ],
  },
  {
    title: 'Strategic Objectives',
    paragraphs: [
      'To fulfill our vision and mission, we have established the following strategic objectives:',
    ],
    points: [
      'Expand and diversify our collections to ensure comprehensive representation of tribal cultures and freedom movements',
      'Develop innovative exhibition strategies that engage visitors through immersive and interactive experiences',
      'Strengthen educational programs that promote cultural understanding and historical awareness',
      'Build sustainable partnerships with communities, educational institutions, and cultural organizations',
      'Enhance digital presence to reach broader audiences and create virtual access to collections',
      'Establish the museum as a center for research and scholarship in tribal studies and freedom movement history',
    ],
  },
  {
    title: 'Future Direction',
    paragraphs: [
      'Looking ahead, our museum aims to become a globally recognized cultural institution that sets new standards in presenting indigenous heritage and historical narratives. We envision expanding our physical and digital footprint, developing innovative community engagement programs, and establishing a robust research center.',
      'Through these efforts, we hope to inspire future generations to value cultural diversity, understand the complexities of history, and apply the wisdom of the past to create a more inclusive and equitable future for all.',
    ],
    quote:
      'A museum is not just a collection of artifacts; it is a living testament to human creativity, resilience, and aspiration. Our role is to ensure that these stories continue to inspire and educate for generations to come.',
    quotePosition: 'end',
  },
];
