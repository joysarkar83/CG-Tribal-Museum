export interface AssetEntry {
  publicId: string;
  width: number;
  height: number;
  alt: string;
}

export type CloudinaryPreset = 'LOGO' | 'THUMB' | 'HERO' | 'FULL';

export const CLOUDINARY_PRESETS: Record<CloudinaryPreset, string> = {
  LOGO: 'f_auto,q_auto:best,dpr_auto,w_240,c_limit',
  THUMB: 'f_auto,q_auto:good,dpr_auto,w_600,c_limit,e_sharpen:40',
  HERO: 'f_auto,q_auto:best,dpr_auto,w_1600,c_limit',
  FULL: 'f_auto,q_auto:best,w_2400,c_limit',
};

export interface CloudinaryOptions {
  preset?: CloudinaryPreset;
  width?: number;
  quality?: string;
  format?: string;
  raw?: boolean;
}

const RAW_BASE_URL =
  import.meta.env.VITE_CLOUDINARY_BASE_URL ||
  'https://res.cloudinary.com/your-cloud-name/image/upload';

export const CLOUDINARY_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

const CLOUDINARY_FOLDER_PREFIX = 'cg-tribal-museum';

function normalizeFilename(filename: string): string {
  const lastDot = filename.lastIndexOf('.');
  if (lastDot === -1) {
    return filename
      .replace(/[\s()]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '');
  }

  const baseName = filename.slice(0, lastDot);
  const ext = filename.slice(lastDot).toLowerCase();
  const normalizedBase = baseName
    .replace(/[\s()]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');

  return `${normalizedBase}${ext}`;
}

function normalizeAndEncodePath(publicId: string): string {
  const segments = publicId.split('/').filter(Boolean);
  if (segments.length === 0) return '';

  const folderSegments = segments.slice(0, -1).map((segment) => encodeURIComponent(segment));
  const filename = encodeURIComponent(normalizeFilename(segments[segments.length - 1]));

  return [...folderSegments, filename].join('/');
}

/**
 * Builds a Cloudinary delivery URL from VITE_CLOUDINARY_BASE_URL using a tiered
 * transformation preset (or custom width/quality) immediately after /image/upload/
 * and before cg-tribal-museum/.
 * Folder spaces are preserved while the filename segment is normalized for Cloudinary.
 */
export function buildCloudinaryUrl(publicId: string, options: CloudinaryOptions = {}): string {
  const { preset, width, quality = 'auto:good', format = 'auto', raw = false } = options;
  const normalizedPath = normalizeAndEncodePath(publicId);

  if (raw) {
    return `${CLOUDINARY_BASE_URL}/${CLOUDINARY_FOLDER_PREFIX}/${normalizedPath}`;
  }

  let transformSegment: string;
  if (preset && !width) {
    transformSegment = CLOUDINARY_PRESETS[preset];
  } else {
    const transforms = [`f_${format}`, `q_${quality}`, 'dpr_auto'];
    if (width) {
      transforms.push(`w_${width}`, 'c_limit');
    }
    if (!preset || preset === 'THUMB') {
      transforms.push('e_sharpen:40');
    }
    transformSegment = transforms.join(',');
  }

  return `${CLOUDINARY_BASE_URL}/${transformSegment}/${CLOUDINARY_FOLDER_PREFIX}/${normalizedPath}`;
}

export function buildResponsiveSrcSet(
  publicId: string,
  widths: number[] = [480, 600, 900],
  preset: CloudinaryPreset = 'THUMB',
): string {
  const quality = preset === 'THUMB' ? 'auto:good' : 'auto:best';
  return widths
    .map((w) => `${buildCloudinaryUrl(publicId, { preset, width: w, quality })} ${w}w`)
    .join(', ');
}

export const ASSETS = {
  logos: {
    favicon: {
      publicId: 'Logos/favicon.ico',
      width: 64,
      height: 64,
      alt: 'Chhattisgarh Tribal Museum Favicon',
    },
    horseWarrior: {
      publicId: 'Logos/horse_warrior.png',
      width: 512,
      height: 512,
      alt: 'Chhattisgarh Tribal Museum Horse Warrior Logo',
    },
    cgGovt: {
      publicId: 'Logos/cg_logo.png',
      width: 512,
      height: 512,
      alt: 'Chhattisgarh State Govt. Logo',
    },
    trti: {
      publicId: 'Logos/TRTI CG english logo curve.png',
      width: 512,
      height: 512,
      alt: 'TRTI Logo',
    },
    president: {
      publicId: 'Logos/president.jpg',
      width: 600,
      height: 600,
      alt: 'Smt. Droupadi Murmu',
    },
    pm: {
      publicId: 'Logos/PM.png',
      width: 600,
      height: 600,
      alt: 'Shri Narendra Modi',
    },
    governor: {
      publicId: 'Logos/Govener.jpg',
      width: 600,
      height: 600,
      alt: 'Shri Ramen Deka',
    },
    jualOram: {
      publicId: 'Logos/Jual_Oram.jpg',
      width: 600,
      height: 600,
      alt: 'Shri Jual Oram',
    },
    cmCg: {
      publicId: 'Logos/CM_CG.jpg',
      width: 600,
      height: 600,
      alt: 'Shri Vishnu Deo Sai',
    },
    tribalMinister: {
      publicId: 'Logos/Tribal Minister.jpg',
      width: 600,
      height: 600,
      alt: 'Shri Ramvichar Netam',
    },
    sonmoniBorah: {
      publicId: 'Logos/sonmoni_borah.jpeg',
      width: 600,
      height: 600,
      alt: 'Shri Sonmoni Borah',
    },
    saranshMittar: {
      publicId: 'Logos/Saransh Mittar.png',
      width: 600,
      height: 600,
      alt: 'Dr. Saransh Mittar',
    },
    director: {
      publicId: 'Logos/Director.jpeg',
      width: 600,
      height: 600,
      alt: 'Hina Animesh Netam',
    },
  },
  icons: {
    facebook: {
      publicId: 'Icons/facebook.svg',
      width: 24,
      height: 24,
      alt: 'Facebook Icon',
    },
    x: {
      publicId: 'Icons/x.svg',
      width: 24,
      height: 24,
      alt: 'X Icon',
    },
    instagram: {
      publicId: 'Icons/instagram.svg',
      width: 24,
      height: 24,
      alt: 'Instagram Icon',
    },
    youtube: {
      publicId: 'Icons/youtube.svg',
      width: 24,
      height: 24,
      alt: 'YouTube Icon',
    },
    hamburgerMenu: {
      publicId: 'Icons/hamburger_menu.svg',
      width: 32,
      height: 32,
      alt: 'Menu Button',
    },
    rupeeSymbol: {
      publicId: 'Icons/rupee-symbol.png',
      width: 64,
      height: 64,
      alt: 'Rupee symbol',
    },
    clock: {
      publicId: 'Icons/clock.png',
      width: 64,
      height: 64,
      alt: 'Clock Icon',
    },
    location: {
      publicId: 'Icons/location.png',
      width: 64,
      height: 64,
      alt: 'Location Icon',
    },
    calendarCross: {
      publicId: 'Icons/calendar-cross.png',
      width: 64,
      height: 64,
      alt: 'Closed calendar icon',
    },
    calendarTick: {
      publicId: 'Icons/calendar-tick.png',
      width: 64,
      height: 64,
      alt: 'Open calendar icon',
    },
    downChevron: {
      publicId: 'Icons/down-chevron.png',
      width: 32,
      height: 32,
      alt: 'Down chevron icon',
    },
  },
  others: {
    background: {
      publicId: 'Others/background.png',
      width: 1920,
      height: 1080,
      alt: 'Traditional tribal background pattern',
    },
    backgroundYellowish: {
      publicId: 'Others/background-yellowish.png',
      width: 1920,
      height: 1080,
      alt: 'Warm yellowish tribal pattern background',
    },
    finalBanner: {
      publicId: 'Others/final.png',
      width: 1680,
      height: 989,
      alt: 'Chhattisgarh Tribal Museum and Freedom Fighter Museum banner',
    },
    floralDesignRight: {
      publicId: 'Others/floral_design_right.png',
      width: 363,
      height: 532,
      alt: 'Decorative tribal floral motif',
    },
    leadersBg: {
      publicId: 'Others/leaders-bg.png',
      width: 1920,
      height: 1080,
      alt: 'Leaders decorative background',
    },
    placeholder: {
      publicId: 'Others/placeholder.png',
      width: 800,
      height: 600,
      alt: 'Placeholder image',
    },
    strip: {
      publicId: 'Others/strip.png',
      width: 1920,
      height: 120,
      alt: 'Decorative tribal border strip',
    },
    strip2: {
      publicId: 'Others/strip2.png',
      width: 1920,
      height: 120,
      alt: 'Decorative tribal border strip',
    },
    ticketBg: {
      publicId: 'Others/ticket-bg.png',
      width: 1920,
      height: 1080,
      alt: 'Ticket section pattern background',
    },
    ticketHalf: {
      publicId: 'Others/ticket-half.png',
      width: 900,
      height: 1200,
      alt: 'Information for Visitors (mobile)',
    },
    ticket: {
      publicId: 'Others/ticket.png',
      width: 1600,
      height: 900,
      alt: 'Information for Visitors',
    },
  },
  slideshow1: [
    { publicId: 'SlideShow1/1.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 1' },
    { publicId: 'SlideShow1/2.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 2' },
    { publicId: 'SlideShow1/3.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 3' },
    { publicId: 'SlideShow1/4.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 4' },
    { publicId: 'SlideShow1/5.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 5' },
    { publicId: 'SlideShow1/6.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 6' },
    { publicId: 'SlideShow1/7.jpg', width: 1920, height: 1080, alt: 'Museum heritage showcase 7' },
  ],
  artifactsGallery: Array.from({ length: 28 }, (_, index): AssetEntry => {
    const num = index + 1;
    return {
      publicId: `Gallery/IMG (${num}).JPG`,
      width: 1200,
      height: 900,
      alt: `Tribal ornament artifact ${num}`,
    };
  }),
  tribalGallery: {
    'Tribal Introduction': [
      {
        publicId: 'Tribal Gallery/Tribal Introduction/1.jpg',
        width: 1200,
        height: 900,
        alt: 'Tribal Introduction exhibit 1',
      },
    ],
    'Life Cycle': [
      {
        publicId: 'Tribal Gallery/Life Cycle/1.jpg',
        width: 1200,
        height: 900,
        alt: 'Life Cycle exhibit 1',
      },
      {
        publicId: 'Tribal Gallery/Life Cycle/2.jpg',
        width: 1200,
        height: 900,
        alt: 'Life Cycle exhibit 2',
      },
    ],
    'Housing and Domestic Tools': [1, 2, 3, 4].map((n) => ({
      publicId: `Tribal Gallery/Housing and Domestic Tools/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Housing and Domestic Tools exhibit ${n}`,
    })),
    'Hunting Tools and Equipment': [1, 2].map((n) => ({
      publicId: `Tribal Gallery/Hunting Tools and Equipment/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Hunting Tools and Equipment exhibit ${n}`,
    })),
    'Traditional Clothing and Ornaments': [1, 2, 3, 4, 5].map((n) => ({
      publicId: `Tribal Gallery/Traditional Clothing and Ornaments/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Traditional Clothing and Ornaments exhibit ${n}`,
    })),
    'Agricultural Implements': [1, 2].map((n) => ({
      publicId: `Tribal Gallery/Agricultural Implements/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Agricultural Implements exhibit ${n}`,
    })),
    'Tribal Dance': [1, 2].map((n) => ({
      publicId: `Tribal Gallery/Tribal Dance/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Tribal Dance exhibit ${n}`,
    })),
    'Tribal Musical Instruments': [1, 2, 3, 4].map((n) => ({
      publicId: `Tribal Gallery/Tribal Musical Instruments/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Tribal Musical Instruments exhibit ${n}`,
    })),
    'Religious Beliefs': [
      {
        publicId: 'Tribal Gallery/Religious Beliefs/1.jpg',
        width: 1200,
        height: 900,
        alt: 'Religious Beliefs exhibit 1',
      },
    ],
    'Tribal Festivals': [1, 2, 3, 4].map((n) => ({
      publicId: `Tribal Gallery/Tribal Festivals/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Tribal Festivals exhibit ${n}`,
    })),
    'Traditional Technologies': [1, 2].map((n) => ({
      publicId: `Tribal Gallery/Traditional Technologies/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Traditional Technologies exhibit ${n}`,
    })),
    'Cultural Heritage': [1, 2].map((n) => ({
      publicId: `Tribal Gallery/Cultural Heritage/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Cultural Heritage exhibit ${n}`,
    })),
    'Arts and Crafts': [1, 2, 3].map((n) => ({
      publicId: `Tribal Gallery/Arts and Crafts/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Arts and Crafts exhibit ${n}`,
    })),
    'Particularly Vulnerable Tribal Groups': [1, 2, 3, 4, 5, 6, 7].map((n) => ({
      publicId: `Tribal Gallery/Particularly Vulnerable Tribal Groups/${n}.jpg`,
      width: 1200,
      height: 900,
      alt: `Particularly Vulnerable Tribal Groups exhibit ${n}`,
    })),
  },
  freedomFighterGallery: Array.from({ length: 15 }, (_, index): AssetEntry => ({
    publicId: `Freedom-Fighter-Museum-Gallery/${index}.jpg`,
    width: 1200,
    height: 900,
    alt: `Freedom Fighter Museum Gallery exhibit ${index}`,
  })),
  freedomFighterCollection: {
    flag: {
      publicId: 'Freedom-Fighter-Collection/flag.jpeg',
      width: 800,
      height: 600,
      alt: 'Revolutionary Flag',
    },
    drum: {
      publicId: 'Freedom-Fighter-Collection/drum.jpeg',
      width: 800,
      height: 600,
      alt: 'War Drum',
    },
    lipi: {
      publicId: 'Freedom-Fighter-Collection/lipi.jpeg',
      width: 800,
      height: 600,
      alt: 'Revolutionary Correspondence',
    },
    tools: {
      publicId: 'Freedom-Fighter-Collection/tools.jpeg',
      width: 800,
      height: 600,
      alt: 'Traditional resistance tools',
    },
  },
} as const;
