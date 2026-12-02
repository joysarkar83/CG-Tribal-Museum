import {
  buildCloudinaryUrl,
  buildResponsiveSrcSet,
  type AssetEntry,
  type CloudinaryPreset,
} from '../../config/assets';

interface CloudinaryImageProps {
  asset: AssetEntry;
  alt?: string;
  className?: string;
  preset?: CloudinaryPreset;
  defaultWidth?: number;
  widths?: number[];
  sizes?: string;
  eager?: boolean;
  priority?: boolean;
  raw?: boolean;
}

export function CloudinaryImage({
  asset,
  alt,
  className,
  preset = 'THUMB',
  defaultWidth,
  widths,
  sizes,
  eager = false,
  priority = false,
  raw = false,
}: CloudinaryImageProps) {
  const isSvg = asset.publicId.toLowerCase().endsWith('.svg');
  const src = buildCloudinaryUrl(asset.publicId, {
    preset: isSvg || raw ? undefined : preset,
    width: isSvg || raw ? undefined : defaultWidth,
    raw: raw || isSvg,
  });

  const srcSet =
    !isSvg && !raw && widths && widths.length > 0
      ? buildResponsiveSrcSet(asset.publicId, widths, preset)
      : undefined;

  const isAboveFold = priority || eager;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt ?? asset.alt}
      width={asset.width}
      height={asset.height}
      loading={isAboveFold ? undefined : 'lazy'}
      decoding="async"
      {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
      className={className}
    />
  );
}
