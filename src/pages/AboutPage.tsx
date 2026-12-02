import { useState } from 'react';
import { ComparisonTable } from '../components/about/ComparisonTable';
import { HighlightsSection } from '../components/about/HighlightsSection';
import { MuseumTabs } from '../components/about/MuseumTabs';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import { MUSEUM_TABS, type MuseumTabId } from '../data/about';

export function AboutPage() {
  const [activeTab, setActiveTab] = useState<MuseumTabId>('tribal');
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });
  const currentTab = MUSEUM_TABS.find((t) => t.id === activeTab) || MUSEUM_TABS[0];

  return (
    <Layout
      backgroundStyle={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundSize: 'contain',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="About Our Museums | Chhattisgarh Tribal & Freedom Fighters Museum"
        description="Discover the Chhattisgarh Tribal Museum and Freedom Fighters Museum—exhibits, tribal highlights, and our dual museum experience."
        path="/about"
        imagePublicId={ASSETS.slideshow1[1].publicId}
      />
      <main>
        <MuseumTabs activeTab={activeTab} onChangeTab={setActiveTab} />
        <HighlightsSection exploreGalleryTo={currentTab.galleryRoute} />
        <ComparisonTable />
      </main>
    </Layout>
  );
}
