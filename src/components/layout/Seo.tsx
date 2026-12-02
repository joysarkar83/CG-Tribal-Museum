import { Helmet } from 'react-helmet-async';
import { ASSETS, buildCloudinaryUrl } from '../../config/assets';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  imagePublicId?: string;
}

export function Seo({
  title,
  description,
  path = '/',
  imagePublicId = ASSETS.slideshow1[0].publicId,
}: SeoProps) {
  const ogImage = buildCloudinaryUrl(imagePublicId, { preset: 'HERO' });
  const faviconUrl = buildCloudinaryUrl(ASSETS.logos.favicon.publicId, { raw: true });
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const url = origin ? `${origin}${path}` : path;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="shortcut icon" href={faviconUrl} type="image/x-icon" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
