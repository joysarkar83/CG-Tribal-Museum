import { ASSETS, buildCloudinaryUrl } from '../../config/assets';
import { HOME_FAQS, type FaqItem } from '../../data/home';
import { useTilt } from '../../hooks/useTilt';

function FaqCard({ faq }: { faq: FaqItem }) {
  const tilt = useTilt(5);

  return (
    <div
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="w-full rounded-[20px] bg-[#8ddb188b] font-medium text-maroon transition-transform duration-200 ease-out max-[700px]:rounded-xl max-[700px]:text-left"
    >
      <div className="px-5 pt-5 pb-2.5 text-[120%] font-bold max-[700px]:px-4 max-[700px]:pt-4 max-[700px]:pb-1 max-[700px]:text-sm">
        {faq.question}
      </div>
      <div className="px-5 pb-5 max-[700px]:px-4 max-[700px]:pb-4 max-[700px]:text-xs">
        {faq.answer}
      </div>
    </div>
  );
}

export function FaqSection() {
  const bgUrl = buildCloudinaryUrl(ASSETS.others.ticketBg.publicId, { preset: 'HERO' });

  return (
    <section
      className="flex h-auto w-full flex-col items-center justify-center gap-8 bg-contain bg-center bg-repeat pb-20 max-[700px]:gap-5 max-[700px]:pb-12"
      style={{ backgroundImage: `url("${bgUrl}")` }}
    >
      <h2 className="mt-12 px-4 text-center text-[4vw] font-bold text-maroon max-[700px]:mt-8 max-[700px]:text-[1.6rem]">
        Frequently Asked Questions
      </h2>
      <div className="grid h-[90%] w-[70%] grid-cols-2 grid-rows-2 gap-8 text-[0.8rem] max-[700px]:w-[92%] max-[700px]:grid-cols-1 max-[700px]:grid-rows-none max-[700px]:gap-3">
        {HOME_FAQS.map((faq) => (
          <FaqCard key={faq.question} faq={faq} />
        ))}
      </div>
    </section>
  );
}
