import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../config/assets';
import { DESKTOP_NAV_GROUPS, MOBILE_NAV_LINKS, SITE_INFO } from '../../data/navigation';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { CloudinaryImage } from '../common/CloudinaryImage';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useClickOutside(mobileMenuRef, closeMobileMenu, mobileMenuOpen);
  useEscapeKey(closeMobileMenu, mobileMenuOpen);

  return (
    <nav
      aria-label="Primary Navigation"
      className="absolute top-0 left-0 z-20 flex h-[40vh] min-h-[132px] w-full flex-col items-center justify-start bg-[linear-gradient(180deg,rgba(85,0,0,1)_0%,rgba(83,6,10,1)_20%,rgba(83,6,10,0)_100%)] max-[650px]:h-[30vh] max-[575px]:h-[25vh]"
    >
      <div className="flex h-[40%] min-h-[60px] w-full items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center justify-start gap-3 pl-8 max-[1200px]:pl-4 max-[430px]:gap-2 max-[430px]:pl-3">
          <Link to="/" aria-label="Home" className="shrink-0">
            <CloudinaryImage
              asset={ASSETS.logos.horseWarrior}
              preset="LOGO"
              priority
              className="h-14 w-auto transition-transform duration-200 ease-out hover:scale-[1.08] max-[900px]:h-10 max-[430px]:h-8"
            />
          </Link>
          <Link to="/" className="min-w-0">
            <p className="font-oswald text-left text-[1.3rem] leading-tight font-bold text-white transition-transform duration-200 ease-out hover:scale-[1.009] max-[900px]:text-[1rem] max-[575px]:text-left max-[430px]:text-[0.75rem]">
              {SITE_INFO.titleLine1}
              <br /> {SITE_INFO.titleLine2}
            </p>
          </Link>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-5 pr-12 max-[1200px]:pr-4 max-[640px]:gap-2 max-[575px]:hidden">
          <Link
            to={SITE_INFO.bookNowPath}
            className="box-border cursor-pointer whitespace-nowrap rounded-[30px] border-none bg-gold px-4 py-2 font-medium text-maroon transition-transform duration-200 ease-out hover:scale-[1.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white max-[950px]:px-[10px] max-[950px]:py-[5px] max-[950px]:text-[0.8rem] max-[675px]:px-2 max-[675px]:py-1 max-[675px]:text-[0.75rem]"
          >
            Book Now
          </Link>

          <a href={SITE_INFO.cgStateUrl} target="_blank" rel="noopener noreferrer">
            <CloudinaryImage
              asset={ASSETS.logos.cgGovt}
              preset="LOGO"
              priority
              className="h-14 w-auto transition-transform duration-200 ease-out hover:scale-[1.08] max-[900px]:h-10 max-[430px]:h-8"
            />
          </a>

          <a href={SITE_INFO.trtiUrl} target="_blank" rel="noopener noreferrer">
            <CloudinaryImage
              asset={ASSETS.logos.trti}
              preset="LOGO"
              priority
              className="h-14 w-auto transition-transform duration-200 ease-out hover:scale-[1.08] max-[900px]:h-10 max-[430px]:h-8"
            />
          </a>
        </div>

        <div
          ref={mobileMenuRef}
          className="relative hidden shrink-0 pr-3 max-[575px]:inline-flex max-[575px]:items-center"
        >
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border-none bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <CloudinaryImage
              asset={ASSETS.icons.hamburgerMenu}
              preset="LOGO"
              priority
              className="h-7 w-7"
            />
          </button>

          <ul
            className={`absolute top-full right-0 z-30 mt-2 w-56 list-none rounded-xl bg-[#480101f0] p-1.5 shadow-xl backdrop-blur-sm transition-all duration-200 ease-out ${
              mobileMenuOpen
                ? 'pointer-events-auto visible translate-y-0 opacity-100'
                : 'pointer-events-none invisible -translate-y-2 opacity-0'
            }`}
          >
            {MOBILE_NAV_LINKS.map((item) => (
              <li key={item.label}>
                {item.external && item.href ? (
                  <a
                    href={item.href}
                    target={item.href.includes('iiitnr') ? undefined : '_blank'}
                    rel={item.href.includes('iiitnr') ? undefined : 'noopener noreferrer'}
                    onClick={closeMobileMenu}
                    className="flex min-h-[44px] items-center rounded-lg px-4 py-2 text-left text-sm font-medium text-white no-underline hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.to || '/'}
                    onClick={closeMobileMenu}
                    className="flex min-h-[44px] items-center rounded-lg px-4 py-2 text-left text-sm font-medium text-white no-underline hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex h-[10%] min-h-[28px] w-full items-center justify-between text-[0.9rem] font-medium max-[1090px]:text-[0.8rem] max-[900px]:text-[0.7rem] max-[575px]:px-3">
        <p className="pl-8 text-center text-white max-[575px]:mx-auto max-[575px]:pl-0 max-[575px]:text-[0.65rem] max-[575px]:leading-snug">
          {SITE_INFO.department}
        </p>

        <div className="flex items-center justify-end pr-8 max-[575px]:hidden">
          {DESKTOP_NAV_GROUPS.map((group) => (
            <div key={group.label} className="group relative inline-block">
              {group.to ? (
                <Link
                  to={group.to}
                  className="block cursor-pointer px-5 py-2.5 text-white transition-transform duration-200 ease-out hover:scale-[1.08] max-[1150px]:px-[15px] max-[1150px]:py-[5px] max-[1000px]:px-2.5 max-[1000px]:py-[5px] max-[675px]:p-[5px]"
                >
                  {group.label}
                </Link>
              ) : (
                <span className="block cursor-default px-5 py-2.5 font-medium text-white transition-transform duration-200 ease-out hover:scale-[1.08] max-[1150px]:px-[15px] max-[1150px]:py-[5px] max-[1000px]:px-2.5 max-[1000px]:py-[5px] max-[675px]:p-[5px]">
                  {group.label}
                </span>
              )}

              {group.items && (
                <ul className="pointer-events-none invisible absolute top-full -left-[30%] z-[15] m-0 w-[15vw] max-w-[10rem] translate-y-1 list-none rounded-xl bg-[#480101e0] p-0 opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {group.items.map((subItem) => (
                    <li key={subItem.label}>
                      {subItem.external && subItem.href ? (
                        <a
                          href={subItem.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="box-border block rounded-xl px-[15px] py-2.5 text-left text-white no-underline transition-colors duration-200 hover:bg-white/10"
                        >
                          {subItem.label}
                        </a>
                      ) : (
                        <Link
                          to={subItem.to || '/'}
                          className="box-border block rounded-xl px-[15px] py-2.5 text-left text-white no-underline transition-colors duration-200 hover:bg-white/10"
                        >
                          {subItem.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
