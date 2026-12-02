import { useCallback, useMemo, useState } from 'react';
import { CloudinaryImage } from '../components/common/CloudinaryImage';
import { MuseumCarousel } from '../components/common/MuseumCarousel';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import {
  FREEDOM_FIGHTER_EXHIBITS,
  FREEDOM_FIGHTER_GALLERY_HERO,
  FREEDOM_FIGHTER_GALLERY_INTRO,
} from '../data/freedomFighterGallery';

export function FreedomFighterGalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

  const slides = useMemo(
    () =>
      FREEDOM_FIGHTER_EXHIBITS.map((exhibit) => ({
        asset: exhibit.image,
        title: exhibit.title,
        caption: exhibit.description,
      })),
    [],
  );

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + FREEDOM_FIGHTER_EXHIBITS.length) % FREEDOM_FIGHTER_EXHIBITS.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % FREEDOM_FIGHTER_EXHIBITS.length,
    );
  }, []);

  return (
    <Layout
      backgroundStyle={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Freedom Fighters Museum Gallery | Chhattisgarh Tribal Museum"
        description="Chronicle pivotal moments in Chhattisgarh's tribal resistance history from the Halba and Bhumkal Rebellions to Jhanda and Jungle Satyagraha."
        path="/freedom-fighter-gallery"
        imagePublicId={FREEDOM_FIGHTER_GALLERY_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={FREEDOM_FIGHTER_GALLERY_HERO.title}
          backgroundImage={FREEDOM_FIGHTER_GALLERY_HERO.backgroundImage}
          variant="bottom"
        />

        <section className="mx-auto my-12 w-[80%] font-medium max-[768px]:my-8 max-[768px]:w-[92%]">
          <div className="mx-auto my-4 flex w-[70%] items-center justify-evenly gap-8 rounded-[10px] bg-[#3a3b379a] p-8 shadow-[0px_0px_20px_1px_rgba(0,0,0,0.381)] max-[1000px]:w-[85%] max-[1000px]:gap-4 max-[600px]:w-full max-[600px]:flex-col max-[600px]:p-4">
            <div className="self-start">
              <p className="text-center text-[1.25rem] leading-[1.75rem] text-white max-[1000px]:text-[1rem] max-[1000px]:leading-[1.4rem] max-[800px]:text-sm max-[800px]:leading-relaxed">
                {FREEDOM_FIGHTER_GALLERY_INTRO}
              </p>
            </div>
          </div>

          {FREEDOM_FIGHTER_EXHIBITS.map((exhibit, index) => {
            const isLeft = exhibit.imageAlign === 'left';
            const imgButton = (
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${exhibit.title} in gallery carousel`}
                className={`w-[40%] shrink-0 cursor-pointer overflow-hidden border-none bg-transparent p-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold max-[600px]:w-full ${
                  isLeft
                    ? 'rounded-l-[10px] max-[600px]:rounded-[10px]'
                    : 'rounded-r-[10px] max-[600px]:rounded-[10px]'
                }`}
              >
                <CloudinaryImage
                  asset={exhibit.image}
                  alt={exhibit.title}
                  preset="THUMB"
                  widths={[480, 600, 900]}
                  sizes="(max-width: 600px) 90vw, 400px"
                  className="h-full w-full object-cover max-[600px]:max-h-[260px]"
                />
              </button>
            );

            return (
              <div
                key={exhibit.title}
                className={`mx-auto my-4 flex w-[70%] items-center justify-evenly gap-8 rounded-[10px] bg-[#3a3b379a] p-8 shadow-[0px_0px_20px_1px_rgba(0,0,0,0.381)] max-[1000px]:w-[85%] max-[1000px]:gap-4 max-[600px]:w-full max-[600px]:p-4 ${
                  isLeft ? 'max-[600px]:flex-col-reverse' : 'max-[600px]:flex-col'
                }`}
              >
                {isLeft && imgButton}

                <div className="self-start">
                  <h2 className="mb-4 rounded-r-[5px] bg-[#1e221e52] py-2.5 pl-4 text-2xl font-bold text-[#d3dcc3] shadow-[-5px_0px_0px_0px_#A5A992] max-[1000px]:text-[1.3rem] max-[600px]:text-center max-[600px]:text-lg">
                    {exhibit.title}
                  </h2>
                  <p className="text-justify text-[1.25rem] leading-[1.75rem] text-white max-[1000px]:text-left max-[1000px]:text-[1rem] max-[1000px]:leading-[1.4rem] max-[800px]:text-sm max-[800px]:leading-relaxed max-[600px]:text-left">
                    {exhibit.description}
                  </p>
                </div>

                {!isLeft && imgButton}
              </div>
            );
          })}
        </section>

        <MuseumCarousel
          slides={slides}
          currentIndex={selectedIndex}
          heading={FREEDOM_FIGHTER_GALLERY_HERO.title}
          onClose={() => setSelectedIndex(null)}
          onSelectIndex={setSelectedIndex}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </main>
    </Layout>
  );
}
