import { useMemo, useState } from 'react';
import { ParallaxHero } from '../components/common/ParallaxHero';
import { ArtifactDetailModal } from '../components/freedom-fighter/ArtifactDetailModal';
import { CollectionCard } from '../components/freedom-fighter/CollectionCard';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import {
  COLLECTION_FILTER_TABS,
  COLLECTION_HERO,
  COLLECTION_INTRO,
  COLLECTION_ITEMS,
  type CollectionItem,
} from '../data/freedomFighterCollection';

export function FreedomFighterCollectionPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return COLLECTION_ITEMS;
    return COLLECTION_ITEMS.filter((item) =>
      item.filterCategories.some((cat) => cat.toLowerCase() === activeFilter.toLowerCase()),
    );
  }, [activeFilter]);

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
        title="Freedom Fighter Collection | Chhattisgarh Tribal Museum"
        description="Browse historical artifacts from India's tribal freedom struggles including revolutionary flags, war drums, and coded correspondence."
        path="/freedom-fighter-collection"
        imagePublicId={COLLECTION_HERO.backgroundImage.publicId}
      />
      <main>
        <ParallaxHero
          title={COLLECTION_HERO.title}
          backgroundImage={COLLECTION_HERO.backgroundImage}
          variant="bottom"
        />

        <div className="mx-auto max-w-[1100px] px-4 pt-[10vh] pb-14 sm:px-6">
          <div className="mb-12 flex w-full flex-col items-center justify-center sm:mb-20">
            <p className="w-[70%] rounded-2xl bg-[#550000cc] px-5 py-4 text-center text-[1.25rem] font-medium leading-[1.75rem] text-white max-[768px]:w-full max-[768px]:text-sm max-[768px]:leading-relaxed sm:px-8">
              {COLLECTION_INTRO}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Categories"
            className="mb-6 flex flex-wrap justify-center gap-2.5 sm:gap-3"
          >
            {COLLECTION_FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[44px] cursor-pointer appearance-none rounded-[20px] border-none px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:text-[1.1rem] ${
                    isActive
                      ? 'bg-[linear-gradient(180deg,#e9c18b,#b67e4f)] text-[#24160f]'
                      : 'bg-maroon text-[#caa07a] shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset] hover:-translate-y-[1px] hover:text-[#f1d5b1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <section
            aria-live="polite"
            className="flex items-stretch justify-center gap-4 max-[820px]:flex-wrap"
          >
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <CollectionCard key={item.id} item={item} onSelect={setSelectedItem} />
              ))
            ) : (
              <p className="rounded-xl bg-maroon/90 px-6 py-4 text-center text-[#f1d5b1]">
                No artifacts found in this category yet.
              </p>
            )}
          </section>
        </div>

        <ArtifactDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      </main>
    </Layout>
  );
}
