import { ASSETS, buildCloudinaryUrl } from '../../config/assets';

interface PatternStripProps {
  variant?: 'strip' | 'strip2';
}

export function PatternStrip({ variant = 'strip2' }: PatternStripProps) {
  const asset = variant === 'strip' ? ASSETS.others.strip : ASSETS.others.strip2;
  const bgUrl = buildCloudinaryUrl(asset.publicId, { preset: 'HERO' });

  return (
    <div
      aria-hidden="true"
      className="h-[3.5vw] w-full overflow-x-hidden bg-contain bg-center bg-repeat-x"
      style={{ backgroundImage: `url("${bgUrl}")` }}
    />
  );
}
