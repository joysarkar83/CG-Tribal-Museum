import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import { VISION_SECTIONS } from '../data/vision';

export function VisionPage() {
  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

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
        title="Vision & Mission | Chhattisgarh Tribal & Freedom Fighters Museum"
        description="Read the vision statement, mission, core values, strategic objectives, and future direction of the Chhattisgarh Tribal Museum."
        path="/vision"
        imagePublicId={ASSETS.slideshow1[2].publicId}
      />
      <main className="mx-auto w-[60%] pt-[40vh] pb-8 max-[1200px]:w-[90%] max-[650px]:pt-[28vh] max-[500px]:w-[92%] max-[500px]:pt-[24vh]">
        {VISION_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="mb-8 box-border flex flex-col items-start justify-center gap-4 rounded-[20px] bg-black/75 p-5 shadow-[0_4px_8px_rgba(0,0,0,0.1)] max-[500px]:p-4"
          >
            <h1 className="w-full rounded-r-[10px] bg-[#aeff0016] pl-2.5 font-playfair text-3xl font-bold text-sage shadow-[-6px_0px_0px_0px_var(--primary)] max-[700px]:text-xl">
              {section.title}
            </h1>

            {section.paragraphs?.[0] && (
              <p className="text-[1.1rem] font-[450] leading-[1.7rem] text-white max-[700px]:text-sm max-[700px]:leading-relaxed">
                {section.paragraphs[0]}
              </p>
            )}

            {section.quote && section.quotePosition === 'middle' && (
              <blockquote className="p-[15px] text-[1.1rem] font-[450] italic leading-[1.7rem] text-white shadow-[-4px_0px_0px_0px_white] max-[700px]:text-sm max-[700px]:leading-relaxed">
                {section.quote}
              </blockquote>
            )}

            {section.paragraphs?.slice(1).map((paragraph, index) => (
              <p
                key={index}
                className="text-[1.1rem] font-[450] leading-[1.7rem] text-white max-[700px]:text-sm max-[700px]:leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {section.points && (
              <ul className="grid grid-cols-3 gap-5 font-[450] leading-[1.7rem] text-white max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-3 max-[600px]:leading-relaxed">
                {section.points.map((point) => (
                  <li
                    key={point}
                    className="list-none max-[700px]:text-xs max-[700px]:leading-relaxed"
                  >
                    ‣ {point}
                  </li>
                ))}
              </ul>
            )}

            {section.quote && section.quotePosition === 'end' && (
              <blockquote className="p-[15px] text-[1.1rem] font-[450] italic leading-[1.7rem] text-white shadow-[-4px_0px_0px_0px_white] max-[700px]:text-sm max-[700px]:leading-relaxed">
                {section.quote}
              </blockquote>
            )}
          </section>
        ))}
      </main>
    </Layout>
  );
}
