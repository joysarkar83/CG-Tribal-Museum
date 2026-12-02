import { buildCloudinaryUrl } from '../../config/assets';
import { VISITOR_TICKET } from '../../data/home';
import { CloudinaryImage } from '../common/CloudinaryImage';

export function TicketInfoSection() {
  const bgUrl = buildCloudinaryUrl(VISITOR_TICKET.background.publicId, { preset: 'HERO' });

  return (
    <section
      className="flex h-auto w-full flex-col items-center justify-center gap-16 bg-contain bg-fixed bg-center bg-repeat-x"
      style={{ backgroundImage: `url("${bgUrl}")` }}
    >
      <h2 className="mt-24 text-center text-[4vw] font-bold text-maroon max-[500px]:mt-8 max-[500px]:text-[1.6rem]">
        {VISITOR_TICKET.title}
      </h2>

      <CloudinaryImage
        asset={VISITOR_TICKET.desktopImage}
        preset="HERO"
        widths={[800, 1200, 1600]}
        sizes="80vw"
        className="m-auto w-[80%] pb-32 drop-shadow-[0_0_0.5rem_var(--maroon)] transition-all duration-100 ease-linear max-[500px]:hidden"
      />

      <CloudinaryImage
        asset={VISITOR_TICKET.mobileImage}
        preset="HERO"
        widths={[480, 800]}
        sizes="80vw"
        className="m-auto hidden w-[80%] pb-12 drop-shadow-[0_0_0.5rem_var(--maroon)] transition-all duration-100 ease-linear max-[500px]:block"
      />
    </section>
  );
}
