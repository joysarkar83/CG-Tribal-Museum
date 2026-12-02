import { ASSETS, type AssetEntry } from '../config/assets';

export interface TribalGalleryCategory {
  title: string;
  folderKey: keyof typeof ASSETS.tribalGallery;
  coverImage: AssetEntry;
  images: readonly AssetEntry[];
}

export const TRIBAL_GALLERY_HERO = {
  title: 'Tribal Museum Gallery',
  backgroundImage: ASSETS.slideshow1[2], // SlideShow1/3.jpg
};

export const TRIBAL_GALLERY_DESCRIPTION =
  'Explore our curated galleries showcasing the rich cultural heritage of indigenous tribal communities. Each gallery offers a unique perspective on traditional art, craftsmanship, spiritual practices, and daily life of tribal peoples across different regions.';

export const TRIBAL_GALLERY_CATEGORIES: TribalGalleryCategory[] = [
  {
    title: 'Tribal Introduction',
    folderKey: 'Tribal Introduction',
    coverImage: ASSETS.tribalGallery['Tribal Introduction'][0],
    images: ASSETS.tribalGallery['Tribal Introduction'],
  },
  {
    title: 'Life Cycle',
    folderKey: 'Life Cycle',
    coverImage: ASSETS.tribalGallery['Life Cycle'][0],
    images: ASSETS.tribalGallery['Life Cycle'],
  },
  {
    title: 'Housing and Domestic Tools',
    folderKey: 'Housing and Domestic Tools',
    coverImage: ASSETS.tribalGallery['Housing and Domestic Tools'][0],
    images: ASSETS.tribalGallery['Housing and Domestic Tools'],
  },
  {
    title: 'Hunting Tools & Equipment',
    folderKey: 'Hunting Tools and Equipment',
    coverImage: ASSETS.tribalGallery['Hunting Tools and Equipment'][0],
    images: ASSETS.tribalGallery['Hunting Tools and Equipment'],
  },
  {
    title: 'Traditional Clothing & Ornaments',
    folderKey: 'Traditional Clothing and Ornaments',
    coverImage: ASSETS.tribalGallery['Traditional Clothing and Ornaments'][0],
    images: ASSETS.tribalGallery['Traditional Clothing and Ornaments'],
  },
  {
    title: 'Agricultural Implements',
    folderKey: 'Agricultural Implements',
    coverImage: ASSETS.tribalGallery['Agricultural Implements'][0],
    images: ASSETS.tribalGallery['Agricultural Implements'],
  },
  {
    title: 'Tribal Dance',
    folderKey: 'Tribal Dance',
    coverImage: ASSETS.tribalGallery['Tribal Dance'][0],
    images: ASSETS.tribalGallery['Tribal Dance'],
  },
  {
    title: 'Tribal Musical Instruments',
    folderKey: 'Tribal Musical Instruments',
    coverImage: ASSETS.tribalGallery['Tribal Musical Instruments'][0],
    images: ASSETS.tribalGallery['Tribal Musical Instruments'],
  },
  {
    title: 'Religious Beliefs',
    folderKey: 'Religious Beliefs',
    coverImage: ASSETS.tribalGallery['Religious Beliefs'][0],
    images: ASSETS.tribalGallery['Religious Beliefs'],
  },
  {
    title: 'Tribal Festivals',
    folderKey: 'Tribal Festivals',
    coverImage: ASSETS.tribalGallery['Tribal Festivals'][0],
    images: ASSETS.tribalGallery['Tribal Festivals'],
  },
  {
    title: 'Traditional Technologies',
    folderKey: 'Traditional Technologies',
    coverImage: ASSETS.tribalGallery['Traditional Technologies'][0],
    images: ASSETS.tribalGallery['Traditional Technologies'],
  },
  {
    title: 'Cultural Heritage',
    folderKey: 'Cultural Heritage',
    coverImage: ASSETS.tribalGallery['Cultural Heritage'][0],
    images: ASSETS.tribalGallery['Cultural Heritage'],
  },
  {
    title: 'Arts & Crafts',
    folderKey: 'Arts and Crafts',
    coverImage: ASSETS.tribalGallery['Arts and Crafts'][0],
    images: ASSETS.tribalGallery['Arts and Crafts'],
  },
  {
    title: 'Particularly Vulnerable Tribal Groups (PVTGs)',
    folderKey: 'Particularly Vulnerable Tribal Groups',
    coverImage: ASSETS.tribalGallery['Particularly Vulnerable Tribal Groups'][0],
    images: ASSETS.tribalGallery['Particularly Vulnerable Tribal Groups'],
  },
];
