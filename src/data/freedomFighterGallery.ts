import { ASSETS, type AssetEntry } from '../config/assets';

export interface FreedomFighterExhibit {
  title: string;
  description: string;
  image: AssetEntry;
  imageAlign: 'left' | 'right';
}

export const FREEDOM_FIGHTER_GALLERY_HERO = {
  title: 'Freedom Fighters Museum Gallery',
  backgroundImage: ASSETS.slideshow1[5], // SlideShow1/6.jpg
};

export const FREEDOM_FIGHTER_GALLERY_INTRO =
  'Our specialized galleries chronicle pivotal moments in tribal resistance history, showcasing the extraordinary courage and determination of indigenous communities in their fight for freedom, dignity, and autonomy. Each carefully curated exhibit combines historical artifacts, documentary evidence, and personal testimonies to reveal these powerful yet often overlooked chapters in the struggle against colonialism.';

export const FREEDOM_FIGHTER_EXHIBITS: FreedomFighterExhibit[] = [
  {
    title: 'Tribal Life and Atrocity',
    description:
      'Once known as Dakshin Kosal, Chhattisgarh is home to tribes like Gond, Halba, Muria, Madia, and Baiga, who have preserved their distinct culture and traditions. Deeply rooted in their natural habitats, these tribes faced severe disruptions under colonial and feudal rule, as British control over land, forests, and resources led to exploitation, sparking tribal resistance and revolution.',
    image: ASSETS.freedomFighterGallery[0],
    imageAlign: 'left',
  },
  {
    title: 'Halba Rebellion (1774-1779)',
    description:
      "The Halba Rebellion (1774-1779) emerged from power struggles among feudal lords. After Duriyav Dev's treacherous attack killed Ajmer Singh, the Halba community revolted. Many Halbas and their chiefs were thrown from waterfalls during the suppression. The conflict drew in both the Marathas and East India Company, ultimately leading to Maratha dominance in Bastar by 1779.",
    image: ASSETS.freedomFighterGallery[1],
    imageAlign: 'right',
  },
  {
    title: 'Surguja Rebellion (1792)',
    description:
      "The Surguja Rebellion highlights the tribes' struggle against British oppression until 1905. During Raja Kulyan Singh's rule (1818-1830), the British arrested him on false charges. By 1858, over 800 Kol Magat tribals from Surguja and Palamu regions united in revolt against British dominance.",
    image: ASSETS.freedomFighterGallery[2],
    imageAlign: 'left',
  },
  {
    title: 'Bhopalpatnam Rebellion (1795)',
    description:
      "The Bhopalpatnam Rebellion (1795) erupted when Captain Blunt, sent by Bengal's governor, attempted to assess East India Company's prospects in Bastar. His entry attempts through Rajnandgaon, Chanda, and Ahiri Zamindari sparked tribal resistance to protect their cultural sovereignty.",
    image: ASSETS.freedomFighterGallery[3],
    imageAlign: 'right',
  },
  {
    title: 'Parlakot Rebellion (1824-1825)',
    description:
      'The Parlakot Rebellion (1824-1825) began when British officers and Murads exploited tribal communities. Zamindar Gaind Singh opposed this exploitation, gathering Abujhmadia tribals in Parlakot. The uprising ended tragically with his execution on January 20, 1825, after British and Murad forces surrounded Parlakot.',
    image: ASSETS.freedomFighterGallery[4],
    imageAlign: 'left',
  },
  {
    title: 'Tarapur Rebellion (1842-1854)',
    description:
      "The Tarapur Rebellion in Bastar's Bakawand tehsil arose from Bhonsla encroachment and oppressive Takoli taxation. Diwan Dalganjan Singh's opposition and subsequent replacement by Jagbandhu sparked widespread tribal unrest, leading to armed resistance by Muria, Madia, and Gond tribes.",
    image: ASSETS.freedomFighterGallery[5],
    imageAlign: 'right',
  },
  {
    title: 'Meria Rebellion (1842-1863)',
    description:
      "The Meria Rebellion (1842-1863) was a prolonged 21-year struggle in Chhattisgarh. The conflict began when Nagpur's raja sent forces to end the Meria practice, leading to resistance by Maria tribals under Hidma Manjhi's leadership against British intervention in their customs.",
    image: ASSETS.freedomFighterGallery[6],
    imageAlign: 'left',
  },
  {
    title: 'Koi Rebellion (1859)',
    description:
      "The Koi Rebellion (1859) erupted after British influence grew following King Bhopal Dev's death. Local resistance intensified when a Hyderabad trader's timber contract led to tribal exploitation. Leaders like Juga Raju organized armed resistance against British economic policies.",
    image: ASSETS.freedomFighterGallery[7],
    imageAlign: 'right',
  },
  {
    title: 'Lingagiri Rebellion (1856)',
    description:
      'The Lingagiri Rebellion (1856-1860) exemplified tribal resistance against British oppression. Under leaders like Dhurwarav and Telanga, Maria and Gond tribes fought from Chintalar hills. The British response was brutal, with 480 women and children captured and tribal leaders executed.',
    image: ASSETS.freedomFighterGallery[8],
    imageAlign: 'left',
  },
  {
    title: 'Rani-Cho-Ris Rebellion (1878-1882)',
    description:
      'The Rani-Cho-Ris Rebellion (1878-1882) was a unique uprising led by tribal women against both the Raja and British authorities. The conflict arose when Raja Bhairamdev was forced to marry Jawa Bai, leading to widespread protests by local tribal women.',
    image: ASSETS.freedomFighterGallery[9],
    imageAlign: 'right',
  },
  {
    title: 'Bhumkal Rebellion (1910)',
    description:
      'The Bhumkal Rebellion (1910) aimed to establish Muria rule in Bastar and protect regional identity. Led by Diwan Lal Kalindra Singh and Queen Subran Kunwar, the uprising began with closing Puspal Bazaar and included a 12-day siege of Jagdalpur.',
    image: ASSETS.freedomFighterGallery[10],
    imageAlign: 'left',
  },
  {
    title: 'Sonakhan Rebellion (1857)',
    description:
      "The Sonakhan Rebellion (1857) emerged from conflicts over Takoli collection between Zamindar Ramray and the Marathas. After Ramray's death, his successor Narayan Singh actively addressed public grievances, leading to British persecution and his eventual execution in December 1857.",
    image: ASSETS.freedomFighterGallery[11],
    imageAlign: 'right',
  },
  {
    title: 'Jhanda Satyagrah (1923)',
    description:
      'The Jhanda Satyagraha of 1923 spread from Nagpur into the forests of Chhattisgarh. In Bhelwapani, Sukhdev Patar, with Indru Kenvat and Kanglu Kumhar, led non-violent resistance against rising rents and British policies. After hearing Gandhi in Dhamtari, they walked to Nagpur, brought back the tricolor, and urged villagers to refuse taxes. Sukhdev was later arrested in 1942. Their movement remains a powerful symbol of tribal freedom consciousness.',
    image: ASSETS.freedomFighterGallery[12],
    imageAlign: 'left',
  },
  {
    title: 'Jungal Satyagraha (1939)',
    description:
      'Jungle Satyagraha opposed British forest laws that stripped tribes of their rights over water, forests, and land. On 21 January 1939, thousands gathered at Badratola under Tulsiram Mishra and Budhram Sahu. Tehsildar Sukdev Dewangan arrived with armed troops, and firing began when the crowd stood firm. Young Ramadhin Gond was shot in the chest, dying with “Vande Mataram” on his lips. His martyrdom became a lasting symbol of tribal courage and resistance.',
    image: ASSETS.freedomFighterGallery[13],
    imageAlign: 'right',
  },
  {
    title: 'Muria Rebellion (1876)',
    description:
      'The Muria Rebellion (1876) emerged from exploitative systems and the Bisaha practice. Under increased pressure, tribals faced imprisonment and forced collections. Raja Bhairamdev increased palace security while rebels prepared to confront British forces along the Indravati River.',
    image: ASSETS.freedomFighterGallery[14],
    imageAlign: 'left',
  },
];
