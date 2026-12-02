import type { FeatureBlock } from '../../data/tribalMuseum';
import { CloudinaryImage } from './CloudinaryImage';

interface FeatureSplitSectionProps {
  block: FeatureBlock;
  reverseOnMobileWhenImageFirst?: boolean;
}

export function FeatureSplitSection({
  block,
  reverseOnMobileWhenImageFirst = true,
}: FeatureSplitSectionProps) {
  const imageFirst = block.imagePosition === 'left';

  const mobileDir =
    imageFirst && reverseOnMobileWhenImageFirst
      ? 'max-[1000px]:flex-col-reverse'
      : 'max-[1000px]:flex-col';

  return (
    <section
      className={`mx-auto my-20 flex w-[60vw] max-w-[1400px] items-start justify-center gap-8 rounded-[15px] bg-white px-8 py-10 text-maroon shadow-[0px_0px_20px_1px_rgba(0,0,0,0.381)] max-[1200px]:w-[80vw] max-[1000px]:my-8 max-[1000px]:h-auto max-[1000px]:w-[92vw] max-[1000px]:items-center max-[1000px]:gap-5 max-[500px]:px-4 max-[500px]:py-6 ${mobileDir}`}
    >
      {imageFirst && (
        <CloudinaryImage
          asset={block.image}
          preset="THUMB"
          widths={[480, 600, 900]}
          sizes="(max-width: 1000px) 85vw, 400px"
          className="h-[22rem] w-auto rounded-[10px] object-cover max-[1800px]:h-[15rem] max-[750px]:h-auto max-[750px]:max-h-[14rem] max-[750px]:w-full"
        />
      )}

      <div className="w-full rounded-[20px] bg-white p-6 text-maroon max-[1050px]:p-4 max-[900px]:p-2">
        <h2 className="mb-4 w-full rounded-r-[10px] bg-[#55000054] py-2.5 pl-[15px] text-2xl font-bold shadow-[-5px_0px_var(--maroon)] max-[1200px]:text-[2rem] max-[900px]:text-[1.4rem] max-[400px]:text-lg">
          {block.title}
        </h2>
        <p className="text-justify text-[1.2rem] font-medium leading-[1.7rem] max-[1200px]:text-[1rem] max-[1200px]:font-[450] max-[1200px]:leading-[1.5rem] max-[900px]:text-left max-[900px]:text-sm max-[900px]:leading-relaxed">
          {block.description}
        </p>
      </div>

      {!imageFirst && (
        <CloudinaryImage
          asset={block.image}
          preset="THUMB"
          widths={[480, 600, 900]}
          sizes="(max-width: 1000px) 85vw, 400px"
          className="h-[22rem] w-auto rounded-[10px] pl-8 object-cover max-[1800px]:h-[15rem] max-[1800px]:pl-0 max-[750px]:h-auto max-[750px]:max-h-[14rem] max-[750px]:w-full"
        />
      )}
    </section>
  );
}
