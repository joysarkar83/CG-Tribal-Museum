import { Link } from 'react-router-dom';
import { buildCloudinaryUrl } from '../../config/assets';
import { DUAL_BANNER } from '../../data/home';

export function DualMuseumBanner() {
  const bgUrl = buildCloudinaryUrl(DUAL_BANNER.background.publicId, { preset: 'HERO' });

  return (
    <section
      className="flex h-screen w-full justify-center overflow-hidden bg-cover bg-center bg-no-repeat max-[600px]:h-[45vh] max-[600px]:min-h-[260px]"
      style={{ backgroundImage: `url("${bgUrl}")` }}
    >
      <div className="h-full w-1/2">
        <Link
          to={DUAL_BANNER.tribalTo}
          className="relative top-[15%] left-[5%] box-border inline-flex min-h-[44px] items-center px-12 text-left text-[3vw] leading-tight font-bold text-white transition-transform duration-200 hover:translate-x-[0.2rem] max-[1050px]:left-0 max-[600px]:top-[8%] max-[600px]:left-1 max-[600px]:px-3 max-[600px]:text-base max-[400px]:text-sm"
        >
          <span>
            {DUAL_BANNER.tribalLabelLine1}
            <br />
            {DUAL_BANNER.tribalLabelLine2}
          </span>
        </Link>
      </div>

      <div className="h-full w-1/2">
        <Link
          to={DUAL_BANNER.freedomTo}
          className="relative top-[70%] left-[30%] z-[5] box-border inline-flex min-h-[44px] items-center px-12 text-right text-[3vw] leading-tight font-bold text-white transition-transform duration-200 hover:-translate-x-[0.2rem] max-[1050px]:top-[80%] max-[1050px]:left-[20%] max-[680px]:left-[15%] max-[600px]:top-[65%] max-[600px]:left-auto max-[600px]:float-right max-[600px]:px-3 max-[600px]:text-base max-[400px]:text-sm"
        >
          <span>
            {DUAL_BANNER.freedomLabelLine1}
            <br />
            {DUAL_BANNER.freedomLabelLine2}
          </span>
        </Link>
      </div>
    </section>
  );
}
