import { Link } from 'react-router-dom';
import { FeatureSplitSection } from '../components/common/FeatureSplitSection';
import { InfoCardsSection } from '../components/common/InfoCardsSection';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import { SITE_INFO } from '../data/navigation';
import {
  SHARED_MUSEUM_INFO_CARDS,
  TRIBAL_MUSEUM_HERO,
  TRIBAL_MUSEUM_SECTIONS,
} from '../data/tribalMuseum';

export function TribalMuseumPage() {
  const bgUrl = buildCloudinaryUrl(ASSETS.others.background.publicId, { preset: 'HERO' });

  return (
    <Layout
      backgroundStyle={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Chhattisgarh Tribal Museum"
        description="A place of Tribal Culture, Tradition and Heritage. Learn about our collection, visiting experience, timings, fees, and location."
        path="/tribal-museum"
        imagePublicId={TRIBAL_MUSEUM_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={TRIBAL_MUSEUM_HERO.title}
          subtitle={TRIBAL_MUSEUM_HERO.subtitle}
          backgroundImage={TRIBAL_MUSEUM_HERO.backgroundImage}
          variant="bottom-main"
          enableScrollParallax
        />

        {TRIBAL_MUSEUM_SECTIONS.map((block) => (
          <FeatureSplitSection key={block.title} block={block} />
        ))}

        <section className="flex flex-wrap items-center justify-center gap-4 px-4">
          <Link
            to={SITE_INFO.bookNowPath}
            className="box-border inline-flex min-h-[44px] items-center justify-center rounded-[100px] bg-maroon px-[30px] py-[12px] font-sans text-[1rem] font-medium text-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0px_5px_5px_1px_rgba(0,0,0,0.397)] max-[600px]:px-6 max-[600px]:text-sm"
          >
            Visit
          </Link>
          <Link
            to="/tribal-gallery"
            className="box-border inline-flex min-h-[44px] items-center justify-center rounded-[100px] bg-maroon px-[30px] py-[12px] font-sans text-[1rem] font-medium text-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0px_5px_5px_1px_rgba(0,0,0,0.397)] max-[600px]:px-6 max-[600px]:text-sm"
          >
            View Gallery
          </Link>
        </section>

        <InfoCardsSection cards={SHARED_MUSEUM_INFO_CARDS} />
      </main>
    </Layout>
  );
}
