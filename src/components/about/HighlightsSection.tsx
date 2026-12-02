import { Link } from 'react-router-dom';
import { TRIBAL_HIGHLIGHTS } from '../../data/about';
import { SITE_INFO } from '../../data/navigation';

interface HighlightsSectionProps {
  exploreGalleryTo: string;
}

export function HighlightsSection({ exploreGalleryTo }: HighlightsSectionProps) {
  return (
    <section className="px-4 py-16 max-[600px]:px-3 max-[600px]:py-8">
      <div className="mx-auto box-border w-full max-w-[65rem] rounded-[2rem] bg-white px-4 py-8 max-[600px]:rounded-[14px] max-[480px]:p-4">
        <h2 className="mb-4 p-4 text-center font-playfair text-[2.5rem] font-bold text-maroon max-[768px]:text-[2rem] max-[480px]:p-2 max-[480px]:text-[1.6rem]">
          Tribal Highlights
        </h2>

        <p className="mx-auto my-8 box-border max-w-[90%] rounded-[10px] bg-white px-8 py-6 text-center text-[1rem] leading-[1.8] text-[#666] max-[600px]:my-4 max-[600px]:p-0 max-[480px]:text-sm max-[480px]:leading-relaxed">
          Discover the unique aspects of tribal culture through our carefully curated exhibits and
          collections
        </p>

        <div className="mb-12 flex flex-col gap-6 max-[600px]:mb-8">
          {TRIBAL_HIGHLIGHTS.map((highlight) => (
            <div key={highlight} className="flex items-start gap-3 sm:gap-4">
              <svg
                className="mt-0.5 h-6 w-6 shrink-0 text-bronze"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <p className="text-[#555] max-[600px]:text-sm max-[600px]:leading-relaxed">
                {highlight}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-4 max-[600px]:mb-2">
          <Link
            to={SITE_INFO.bookNowPath}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[30px] bg-bronze px-8 py-[0.8rem] text-center font-medium text-white transition-all duration-300 hover:bg-bronze-dark max-[600px]:px-6 max-[600px]:py-2.5 max-[600px]:text-sm"
          >
            Visit Museum
          </Link>

          <Link
            to={exploreGalleryTo}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[30px] border border-bronze bg-transparent px-8 py-[0.8rem] text-center font-medium text-bronze transition-all duration-300 hover:bg-[#f9f5f0] max-[600px]:px-6 max-[600px]:py-2.5 max-[600px]:text-sm"
          >
            Explore Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
