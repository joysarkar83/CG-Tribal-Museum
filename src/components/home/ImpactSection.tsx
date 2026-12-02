import { useRef, type RefObject } from 'react';
import { ASSETS, buildCloudinaryUrl } from '../../config/assets';
import { MUSEUM_IMPACT, type ImpactMetric } from '../../data/home';
import { useCountUp } from '../../hooks/useCountUp';
import { useTilt } from '../../hooks/useTilt';

function ImpactCard({
  metric,
  sectionRef,
}: {
  metric: ImpactMetric;
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const tilt = useTilt(5);
  const countText = useCountUp(sectionRef, {
    target: metric.target,
    plus: metric.plus,
    durationMs: 2000,
  });

  return (
    <div
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="box-border flex h-[50vh] min-h-[200px] w-[20vw] min-w-[150px] flex-col items-center justify-center gap-8 rounded-[15px] bg-gold p-3 text-center text-maroon transition-transform duration-200 ease-out max-[1500px]:max-h-[300px] max-[1500px]:w-[30vw] max-[590px]:h-auto max-[590px]:min-h-[135px] max-[590px]:w-full max-[590px]:min-w-0 max-[590px]:gap-2 max-[590px]:rounded-xl max-[590px]:p-3.5"
    >
      <p className="text-[3rem] font-bold max-[1000px]:text-[2rem] max-[590px]:text-2xl">
        {countText}
      </p>
      <p className="text-[1.3rem] font-bold max-[1000px]:text-[1rem] max-[590px]:text-xs">
        {metric.title}
      </p>
      <p className="text-[0.8rem] font-medium max-[1000px]:text-[0.75rem] max-[590px]:text-[11px] max-[590px]:leading-snug">
        {metric.info}
      </p>
    </div>
  );
}

export function ImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgUrl = buildCloudinaryUrl(ASSETS.others.background.publicId, { preset: 'HERO' });

  return (
    <section
      ref={sectionRef}
      className="relative top-0 flex h-auto w-full flex-col items-center justify-start gap-6 bg-contain bg-fixed bg-center bg-repeat max-[768px]:bg-scroll"
      style={{ backgroundImage: `url("${bgUrl}")` }}
    >
      <h2 className="mt-6 text-[4vw] font-bold text-maroon max-[590px]:text-[1.75rem]">
        Museum Impact
      </h2>
      <div className="flex w-[90%] flex-wrap items-center justify-center gap-8 pb-12 max-[590px]:grid max-[590px]:w-[92%] max-[590px]:grid-cols-2 max-[590px]:gap-3 max-[350px]:grid-cols-1">
        {MUSEUM_IMPACT.map((metric) => (
          <ImpactCard key={metric.title} metric={metric} sectionRef={sectionRef} />
        ))}
      </div>
    </section>
  );
}
