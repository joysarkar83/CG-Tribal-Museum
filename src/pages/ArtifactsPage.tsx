import { useCallback, useMemo, useState } from 'react';
import { CloudinaryImage } from '../components/common/CloudinaryImage';
import { MuseumCarousel } from '../components/common/MuseumCarousel';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ARTIFACT_IMAGES, ARTIFACTS_HERO } from '../data/artifacts';

export function ArtifactsPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const slides = useMemo(() => ARTIFACT_IMAGES.map((asset) => ({ asset })), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + ARTIFACT_IMAGES.length) % ARTIFACT_IMAGES.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % ARTIFACT_IMAGES.length));
  }, []);

  return (
    <Layout>
      <Seo
        title="Artifacts | Tribal & Freedom Fighter Museum"
        description="Explore the Tribal Ornaments Collections: 28 curated artifacts preserving indigenous craftsmanship of Chhattisgarh."
        path="/artifacts"
        imagePublicId={ARTIFACTS_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={ARTIFACTS_HERO.title}
          subtitle={ARTIFACTS_HERO.subtitle}
          backgroundImage={ARTIFACTS_HERO.backgroundImage}
          variant="centered"
        />

        <div aria-hidden="true" className="h-[50px] bg-cream max-[500px]:h-8" />

        <section className="mx-auto max-w-[1400px] bg-cream px-[15px] pb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-4">
            {ARTIFACT_IMAGES.map((asset, index) => (
              <button
                key={asset.publicId}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${asset.alt}`}
                className="mb-2 cursor-pointer overflow-hidden rounded-xl border-none bg-transparent p-0 shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.03] hover:shadow-[0_8px_16px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon sm:mb-4"
              >
                <CloudinaryImage
                  asset={asset}
                  preset="THUMB"
                  widths={[480, 600, 900]}
                  sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, 320px"
                  className="h-[280px] w-full rounded-xl object-cover transition-transform duration-300 sm:h-[340px] md:h-[400px]"
                />
              </button>
            ))}
          </div>
        </section>

        <MuseumCarousel
          slides={slides}
          currentIndex={selectedIndex}
          heading={ARTIFACTS_HERO.title}
          onClose={() => setSelectedIndex(null)}
          onSelectIndex={setSelectedIndex}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </main>
    </Layout>
  );
}
