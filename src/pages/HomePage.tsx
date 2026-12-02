import { PatternStrip } from '../components/common/PatternStrip';
import { DualMuseumBanner } from '../components/home/DualMuseumBanner';
import { FaqSection } from '../components/home/FaqSection';
import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { ImpactSection } from '../components/home/ImpactSection';
import { LeadershipSection } from '../components/home/LeadershipSection';
import { TicketInfoSection } from '../components/home/TicketInfoSection';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS } from '../config/assets';

export function HomePage() {
  return (
    <Layout>
      <Seo
        title="Tribal Heritage Museum | Experience Indigenous Heritage"
        description="Explore the Chhattisgarh Tribal Museum and Shaheed Veer Narayan Singh Memorial & Tribal Freedom Fighters Museum in Naya Raipur."
        path="/"
        imagePublicId={ASSETS.slideshow1[0].publicId}
      />
      <main>
        <HeroSlideshow />
        <PatternStrip variant="strip2" />
        <DualMuseumBanner />
        <PatternStrip variant="strip2" />
        <LeadershipSection />
        <TicketInfoSection />
        <PatternStrip variant="strip" />
        <ImpactSection />
        <FaqSection />
      </main>
    </Layout>
  );
}
