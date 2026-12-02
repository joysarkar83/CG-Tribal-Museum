import { useEffect, useRef } from 'react';
import { HOME_SLIDESHOW } from '../../data/home';
import { CloudinaryImage } from '../common/CloudinaryImage';

export function HeroSlideshow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slides = [...HOME_SLIDESHOW, ...HOME_SLIDESHOW];

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    const handleScroll = () => {
      const maxScroll = container.scrollWidth / 2;
      if (container.scrollLeft >= maxScroll) {
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = 0;
        container.style.scrollBehavior = 'smooth';
      }
    };

    container.addEventListener('scroll', handleScroll);

    const intervalId = window.setInterval(() => {
      container.scrollLeft += container.clientWidth || window.innerWidth;
    }, 4000);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      aria-label="Museum highlights slideshow"
      className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
    >
      {slides.map((slide, index) => (
        <div
          key={`${slide.publicId}-${index}`}
          className="h-screen min-h-[460px] w-full flex-[0_0_100%] snap-start overflow-hidden"
        >
          <CloudinaryImage
            asset={slide}
            preset="HERO"
            priority={index === 0}
            eager={index < HOME_SLIDESHOW.length}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ))}
    </div>
  );
}
