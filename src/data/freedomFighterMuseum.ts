import { ASSETS, type AssetEntry } from '../config/assets';
import type { FeatureBlock } from './tribalMuseum';

export interface TimelineSlide {
  image: AssetEntry;
  year: string;
  title: string;
  text: string;
}

export const FREEDOM_FIGHTER_HERO = {
  title: 'Shaheed Veer Narayan Singh Tribal Freedom Fighters Museum',
  subtitle: 'A Temple of Tribal Freedom fighters and A Reminder of their struggles.',
  backgroundImage: ASSETS.slideshow1[1], // SlideShow1/2.jpg (inherited from tribal_main.css)
};

export const FREEDOM_FIGHTER_ABOUT: FeatureBlock = {
  title: 'About the Museum',
  description:
    "The National Tribal Freedom Fighter Museum in Naya Raipur honors the courage, sacrifices, and unwavering spirit of tribal freedom fighters who fought for India's independence. This state-of-the-art museum, inaugurated in 2023, preserves and showcases the powerful stories of tribal communities' significant contributions to the freedom struggle against colonial rule. Our exhibits document the remarkable contributions of tribal leaders who led resistance movements across different parts of India. Through original artifacts, historical documents, photographs, and interactive displays, visitors can explore how tribal identity and resistance movements shaped our nation's journey to freedom.",
  image: ASSETS.slideshow1[4],
  imagePosition: 'right',
};

export const FREEDOM_FIGHTER_VISITING: FeatureBlock = {
  title: 'Visiting Experience',
  description:
    'Our Tribal Freedom Fighter Museum offers an immersive journey through the courageous struggles of tribal communities fighting for sovereignty and dignity. Through artifacts, historical documents, photographs, and first-hand accounts, we honor the sacrifices made in the pursuit of independence.',
  image: ASSETS.slideshow1[6],
  imagePosition: 'right',
};

export const UPRISING_TIMELINE_SLIDES: TimelineSlide[] = [
  {
    image: ASSETS.freedomFighterGallery[0],
    year: '1830',
    title: 'Halba Rebellion',
    text: 'The Halba Rebellion (1774–1779) arose from intense power struggles among Bastar’s feudal chiefs. After Duriyav Dev launched a treacherous attack that killed the influential leader Ajmer Singh, the Halba community united in open revolt against the ruling forces. The retaliation was brutal, with many Halbas and their local chiefs reportedly thrown from waterfalls. The uprising eventually drew in both the Marathas and the East India Company, and by 1779 the conflict concluded with firm Maratha control over Bastar.',
  },
  {
    image: ASSETS.freedomFighterGallery[1],
    year: '1910',
    title: 'Bhumkal Revolt',
    text: 'The Bhumkal Revolt of 1910, known as the Bastar Rebellion, was a major tribal uprising against British rule. Led by the influential Gunda Dhur, the movement brought together several Bastar tribes who resisted exploitative taxes, forced labor, and the loss of forest rights. The revolt spread quickly as tribal warriors attacked colonial posts and briefly disrupted British authority. Although eventually crushed with harsh military force, the Bhumkal Revolt endures as a symbol of tribal unity, identity, and resistance.',
  },
  {
    image: ASSETS.freedomFighterGallery[2],
    year: '1942',
    title: 'Quit India Movement',
    text: 'In 1942, during the Quit India Movement, tribal communities of present-day Chhattisgarh played a meaningful role in the nationwide struggle against British rule. Inspired by the call for immediate independence, many tribal leaders and villagers organized protests, sheltered freedom fighters, and disrupted colonial administration. Though their participation is less documented than in urban centers, these communities contributed through acts of resistance, refusal of cooperation, and protection of local resources. Their involvement reflects the widespread desire for freedom across all sections of society.',
  },
];
