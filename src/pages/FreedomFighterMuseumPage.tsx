import { Link } from 'react-router-dom';
import { FeatureSplitSection } from '../components/common/FeatureSplitSection';
import { InfoCardsSection } from '../components/common/InfoCardsSection';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { UprisingTimeline } from '../components/freedom-fighter/UprisingTimeline';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import {
  FREEDOM_FIGHTER_ABOUT,
  FREEDOM_FIGHTER_HERO,
  FREEDOM_FIGHTER_VISITING,
} from '../data/freedomFighterMuseum';
import { SITE_INFO } from '../data/navigation';
import { SHARED_MUSEUM_INFO_CARDS } from '../data/tribalMuseum';

export function FreedomFighterMuseumPage() {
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
        title="Shaheed Veer Narayan Singh Tribal Freedom Fighters Museum"
        description="A Temple of Tribal Freedom Fighters and a reminder of their struggles. Explore the museum, uprisings timeline, gallery, and artifact collection."
        path="/freedom-fighter-museum"
        imagePublicId={FREEDOM_FIGHTER_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={FREEDOM_FIGHTER_HERO.title}
          subtitle={FREEDOM_FIGHTER_HERO.subtitle}
          backgroundImage={FREEDOM_FIGHTER_HERO.backgroundImage}
          variant="bottom-main"
          enableScrollParallax
        />

        <FeatureSplitSection block={FREEDOM_FIGHTER_ABOUT} />

        <UprisingTimeline />

        <FeatureSplitSection block={FREEDOM_FIGHTER_VISITING} />

        <section className="flex flex-wrap items-center justify-center gap-3 px-4">
          <Link
            to={SITE_INFO.bookNowPath}
            className="box-border inline-flex min-h-[44px] items-center justify-center rounded-[100px] bg-maroon px-5 py-2 text-center font-sans text-sm font-medium text-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0px_5px_5px_1px_rgba(0,0,0,0.397)]"
          >
            Visit
          </Link>
          <Link
            to="/freedom-fighter-gallery"
            className="box-border inline-flex min-h-[44px] items-center justify-center rounded-[100px] bg-maroon px-5 py-2 text-center font-sans text-sm font-medium text-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0px_5px_5px_1px_rgba(0,0,0,0.397)]"
          >
            View Gallery
          </Link>
          <Link
            to="/freedom-fighter-collection"
            className="box-border inline-flex min-h-[44px] items-center justify-center rounded-[100px] bg-maroon px-5 py-2 text-center font-sans text-sm font-medium text-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0px_5px_5px_1px_rgba(0,0,0,0.397)]"
          >
            Collection
          </Link>
        </section>

        <InfoCardsSection cards={SHARED_MUSEUM_INFO_CARDS} />
      </main>
    </Layout>
  );
}
