import {
  FOOTER_CONTACT,
  FOOTER_SOCIAL_LINKS,
  FOOTER_USEFUL_LINKS,
  SITE_INFO,
} from '../../data/navigation';
import { CloudinaryImage } from '../common/CloudinaryImage';

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`h-auto w-full overflow-hidden bg-maroon text-white ${className}`}>
      <div className="mx-auto grid h-full w-[80%] grid-cols-3 grid-rows-[1fr_1fr_0.1fr] gap-x-8 text-left max-[750px]:h-auto max-[750px]:w-[92%] max-[750px]:grid-cols-2 max-[750px]:grid-rows-none max-[750px]:gap-x-4 max-[750px]:gap-y-4 max-[750px]:py-6 max-[430px]:grid-cols-1">
        <div className="pt-6 max-[750px]:pt-2">
          <p className="text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-sm">
            Social Media Links:
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            {FOOTER_SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg hover:bg-white/10"
              >
                <CloudinaryImage
                  asset={social.icon}
                  preset="LOGO"
                  className="h-6 w-6 transition-transform duration-200 hover:scale-110"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 max-[750px]:pt-2">
          <p className="text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-sm">
            Opening Hours:
          </p>
          {FOOTER_CONTACT.hours.map((line) => (
            <p
              key={line}
              className="text-[0.9rem] font-light leading-[1.4rem] transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-xs max-[750px]:leading-5"
            >
              {line}
            </p>
          ))}
          <br />
          <p className="text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-sm">
            Contact:
          </p>
          <a
            href={`mailto:${FOOTER_CONTACT.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-[0.9rem] font-light leading-[1.4rem] text-white no-underline transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-xs"
          >
            Mail Us
          </a>
          <p className="text-[0.9rem] font-light leading-[1.4rem] transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-xs">
            {FOOTER_CONTACT.phone}
          </p>
        </div>

        <div className="col-start-3 row-span-3 row-start-1 pt-6 max-[750px]:hidden">
          <p className="mb-4 text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01]">
            Location Map:
          </p>
          <iframe
            title="Chhattisgarh Tribal Museum and Freedom Fighter Museum Location Map"
            src={FOOTER_CONTACT.mapEmbedUrl}
            width={300}
            height={250}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="transition-transform duration-200 hover:scale-[1.01]"
          />
        </div>

        <div className="col-start-1 row-start-2 flex flex-col items-start justify-start pt-6 max-[750px]:col-start-auto max-[750px]:row-start-auto max-[750px]:pt-2">
          <span className="text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-sm">
            Useful Links:
          </span>
          {FOOTER_USEFUL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center py-1 text-[0.9rem] font-light leading-[1.4rem] text-white no-underline transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-xs"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="col-start-2 row-start-2 pt-6 max-[750px]:col-start-auto max-[750px]:row-start-auto max-[750px]:pt-2">
          <p className="text-[1rem] font-bold transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-sm">
            Visit Us:
          </p>
          {FOOTER_CONTACT.address.map((line) => (
            <p
              key={line}
              className="text-[0.9rem] font-light leading-[1.4rem] transition-transform duration-200 hover:scale-[1.01] max-[750px]:text-xs max-[750px]:leading-5"
            >
              {line}
            </p>
          ))}
        </div>

        <div className="col-span-3 col-start-1 row-start-3 flex items-center justify-center pb-8 text-center text-[0.7rem] font-light leading-[1.4rem] max-[750px]:col-span-2 max-[750px]:col-start-auto max-[750px]:row-start-auto max-[750px]:pt-2 max-[750px]:pb-2 max-[750px]:text-xs max-[430px]:col-span-1">
          <p>
            {SITE_INFO.copyright}
            <br />
            {SITE_INFO.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
