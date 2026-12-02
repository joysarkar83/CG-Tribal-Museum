import { useCallback, useMemo, useState } from 'react';
import { CloudinaryImage } from '../components/common/CloudinaryImage';
import { MuseumCarousel } from '../components/common/MuseumCarousel';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import {
  TRIBAL_GALLERY_CATEGORIES,
  TRIBAL_GALLERY_DESCRIPTION,
  TRIBAL_GALLERY_HERO,
  type TribalGalleryCategory,
} from '../data/tribalGallery';

export function TribalGalleryPage() {
  const [activeCategory, setActiveCategory] = useState<TribalGalleryCategory | null>(null);
  const [imageIndex, setImageIndex] = useState<number>(0);
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

  const slides = useMemo(
    () => (activeCategory?.images ?? []).map((asset) => ({ asset })),
    [activeCategory],
  );

  const openCategory = (category: TribalGalleryCategory) => {
    setActiveCategory(category);
    setImageIndex(0);
  };

  const closeModal = useCallback(() => {
    setActiveCategory(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (!activeCategory) return;
    const total = activeCategory.images.length;
    setImageIndex((prev) => (prev - 1 + total) % total);
  }, [activeCategory]);

  const handleNext = useCallback(() => {
    if (!activeCategory) return;
    const total = activeCategory.images.length;
    setImageIndex((prev) => (prev + 1) % total);
  }, [activeCategory]);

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
        title="Tribal Museum Gallery | Experience Indigenous Heritage"
        description="Explore 14 curated galleries showcasing tribal culture, housing, hunting tools, dance, musical instruments, festivals, and PVTGs of Chhattisgarh."
        path="/tribal-gallery"
        imagePublicId={TRIBAL_GALLERY_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={TRIBAL_GALLERY_HERO.title}
          backgroundImage={TRIBAL_GALLERY_HERO.backgroundImage}
          variant="bottom"
        />

        <p className="mx-auto my-12 w-[70%] rounded-[10px] bg-white p-6 text-center text-[1.1rem] leading-[1.5rem] text-maroon max-[1200px]:w-[85%] max-[800px]:my-6 max-[800px]:w-[92%] max-[800px]:text-sm max-[800px]:leading-relaxed max-[600px]:p-4">
          {TRIBAL_GALLERY_DESCRIPTION}
        </p>

        <section className="mx-auto mb-[50px] flex w-[92%] flex-wrap items-center justify-center gap-6 sm:w-[90%] sm:gap-[30px]">
          {TRIBAL_GALLERY_CATEGORIES.map((category) => (
            <div
              key={category.folderKey}
              className="relative flex h-[400px] w-[300px] flex-col items-center justify-between overflow-hidden rounded-[20px] pb-4 max-[1200px]:h-[350px] max-[1200px]:w-[250px] max-[660px]:h-72 max-[660px]:w-full max-[660px]:max-w-[360px]"
            >
              <CloudinaryImage
                asset={category.coverImage}
                preset="THUMB"
                widths={[480, 600]}
                sizes="(max-width: 660px) 92vw, 300px"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <p className="relative z-10 box-border h-[34%] w-full rounded-t-[20px] bg-[linear-gradient(180deg,rgba(85,0,0,1)_0%,rgba(83,6,10,1)_20%,rgba(83,6,10,0)_100%)] px-3 pt-4 text-center font-merriweather text-[1.2rem] font-extrabold tracking-[1px] text-parchment max-[1000px]:text-[1.1rem] max-[500px]:text-[1rem]">
                {category.title}
              </p>

              <button
                type="button"
                onClick={() => openCategory(category)}
                className="relative z-10 box-border min-h-[44px] min-w-[112px] cursor-pointer rounded-[40px] border-none bg-[#00000080] px-5 py-2.5 text-[1rem] font-bold text-white transition-all duration-200 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-parchment hover:text-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold max-[1000px]:text-[0.9rem]"
              >
                Explore
              </button>
            </div>
          ))}
        </section>

        <MuseumCarousel
          slides={slides}
          currentIndex={activeCategory ? imageIndex : null}
          heading={activeCategory?.title}
          onClose={closeModal}
          onSelectIndex={setImageIndex}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </main>
    </Layout>
  );
}
