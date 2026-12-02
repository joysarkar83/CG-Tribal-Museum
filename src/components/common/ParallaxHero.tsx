import { buildCloudinaryUrl, type AssetEntry } from '../../config/assets';
import { useParallax } from '../../hooks/useParallax';

interface ParallaxHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: AssetEntry;
  variant?: 'centered' | 'bottom' | 'bottom-main';
  enableScrollParallax?: boolean;
}

export function ParallaxHero({
  title,
  subtitle,
  backgroundImage,
  variant = 'bottom',
  enableScrollParallax = false,
}: ParallaxHeroProps) {
  const { bgPosY, contentTranslateY } = useParallax(enableScrollParallax);
  const bgUrl = buildCloudinaryUrl(backgroundImage.publicId, { preset: 'HERO' });

  const alignmentClasses =
    variant === 'centered'
      ? 'justify-center items-center text-center'
      : 'justify-center items-end text-center pb-[2.5vh]';

  return (
    <section
      className={`relative flex h-screen min-h-[460px] w-full overflow-hidden bg-cover bg-fixed bg-center bg-no-repeat text-white max-[768px]:bg-scroll ${alignmentClasses}`}
      style={{
        backgroundImage: `url("${bgUrl}")`,
        ...(enableScrollParallax
          ? {
              backgroundPosition: `center ${bgPosY}%`,
              willChange: 'background-position',
            }
          : {}),
      }}
    >
      {variant === 'centered' && (
        <div className="relative top-[12%] px-4 text-white sm:top-[22%]">
          <h1 className="text-[3rem] leading-tight font-bold max-[850px]:text-[2rem] max-[580px]:text-[1.6rem] max-[400px]:text-[1.35rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-[1.5rem] max-[850px]:text-[1rem] max-[580px]:text-[0.95rem] max-[400px]:text-[0.85rem]">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {variant === 'bottom-main' && (
        <div
          className="px-4 py-6 text-[1.3rem] max-[600px]:text-[1rem]"
          style={
            enableScrollParallax ? { transform: `translateY(${contentTranslateY}px)` } : undefined
          }
        >
          <h1 className="p-2 font-semibold leading-tight max-[480px]:text-2xl sm:p-4">{title}</h1>
          {subtitle && <p className="text-lg max-[600px]:text-sm">{subtitle}</p>}
        </div>
      )}

      {variant === 'bottom' && (
        <h1 className="px-4 pb-12 text-[40px] leading-tight font-bold max-[1000px]:text-[2rem] max-[600px]:pb-8 max-[600px]:text-[1.5rem]">
          {title}
        </h1>
      )}
    </section>
  );
}
