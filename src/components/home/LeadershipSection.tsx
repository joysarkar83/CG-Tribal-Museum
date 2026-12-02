import { ASSETS, buildCloudinaryUrl } from '../../config/assets';
import { HOME_LEADERS, type LeaderHighlight } from '../../data/home';
import { useTilt } from '../../hooks/useTilt';
import { CloudinaryImage } from '../common/CloudinaryImage';

function LeaderCard({ leader }: { leader: LeaderHighlight }) {
  const tilt = useTilt(5);

  return (
    <div
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="flex h-auto w-[30%] flex-col items-center justify-center gap-6 rounded-[20px] bg-maroon p-6 text-white transition-transform duration-200 ease-out hover:scale-[1.02] max-[875px]:w-[88%] max-[875px]:max-w-[420px] max-[875px]:gap-3 max-[875px]:p-5"
    >
      <CloudinaryImage
        asset={leader.image}
        preset="THUMB"
        widths={[240, 480, 600]}
        sizes="(max-width: 500px) 110px, (max-width: 875px) 150px, 200px"
        className="h-[200px] w-[200px] rounded-full object-cover max-[875px]:h-[150px] max-[875px]:w-[150px] max-[500px]:h-[110px] max-[500px]:w-[110px]"
      />
      <div>
        <div className="p-1 text-[1.3rem] font-bold max-[500px]:text-base">{leader.name}</div>
        <div className="p-1 text-[0.8rem] font-light max-[500px]:text-xs">{leader.designation}</div>
        <div className="p-1 text-[0.8rem] font-normal italic max-[500px]:text-xs max-[500px]:leading-relaxed">
          {leader.quote}
        </div>
      </div>
    </div>
  );
}

export function LeadershipSection() {
  const floralUrl = buildCloudinaryUrl(ASSETS.others.floralDesignRight.publicId, {
    preset: 'THUMB',
  });

  return (
    <div className="relative w-full overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex h-[35rem] w-full items-center justify-between max-[875px]:h-[55rem] max-[500px]:h-[40rem]"
      >
        <div
          className="h-[80rem] w-[20%] rotate-180 bg-contain bg-center bg-no-repeat max-[875px]:aspect-[363/532] max-[875px]:h-auto max-[875px]:w-[40vw] max-[875px]:bg-cover"
          style={{ backgroundImage: `url("${floralUrl}")` }}
        />
        <div
          className="h-[80rem] w-[20%] bg-contain bg-center bg-no-repeat max-[875px]:aspect-[363/532] max-[875px]:h-auto max-[875px]:w-[40vw] max-[875px]:bg-cover"
          style={{ backgroundImage: `url("${floralUrl}")` }}
        />
      </div>

      <section className="relative top-0 flex w-full flex-col items-center justify-start gap-6 px-4">
        <h2 className="mt-6 text-[4vw] font-bold text-maroon max-[500px]:text-[1.75rem]">
          Leadership
        </h2>
        <div className="flex w-full flex-wrap items-center justify-center gap-10 pb-12 text-center max-[875px]:gap-4 max-[875px]:pb-8">
          {HOME_LEADERS.map((leader) => (
            <LeaderCard key={leader.name} leader={leader} />
          ))}
        </div>
      </section>
    </div>
  );
}
