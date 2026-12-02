import { useEffect, useState } from 'react';
import { UPRISING_TIMELINE_SLIDES } from '../../data/freedomFighterMuseum';
import { CloudinaryImage } from '../common/CloudinaryImage';

export function UprisingTimeline() {
  const [index, setIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;
    const intervalId = window.setInterval(() => {
      setIsFading(true);
      timeoutId = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % UPRISING_TIMELINE_SLIDES.length);
        setIsFading(false);
      }, 600);
    }, 15000);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  const currentSlide = UPRISING_TIMELINE_SLIDES[index];

  return (
    <section className="flex flex-col items-center justify-center">
      <h2 className="mx-auto my-6 box-border inline-block w-fit max-w-[90%] rounded-xl px-6 py-[0.8rem] text-center font-sans text-[clamp(24px,6vw,45px)] font-extrabold text-maroon [text-shadow:2px_2px_0px_rgba(212,180,131,0.6)]">
        Tribal Uprisings Timeline
      </h2>

      <div className="flex w-[80%] max-w-[1200px] items-center justify-center gap-[30px] max-[1050px]:w-[95%] max-[1050px]:flex-col max-[1050px]:gap-5 max-[1050px]:text-center">
        <CloudinaryImage
          asset={currentSlide.image}
          preset="THUMB"
          widths={[480, 600, 960]}
          sizes="(max-width: 900px) 360px, 480px"
          className={`h-auto w-[480px] rounded-[18px] transition-all duration-[600ms] ease-out max-[900px]:w-full max-[900px]:max-w-[360px] ${
            isFading ? 'translate-y-5 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        />

        <div
          className={`box-border flex w-full flex-col items-start justify-center rounded-[20px] bg-white p-6 text-maroon shadow-[0px_0px_20px_1px_rgba(0,0,0,0.381)] transition-opacity duration-[600ms] ease-out max-[1050px]:p-4 max-[900px]:items-center max-[900px]:p-2 ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <h3 className="mb-2 text-[18px] font-bold text-maroon max-[900px]:text-[16px]">
            {currentSlide.year}
          </h3>
          <h4 className="mt-[5px] mb-5 inline-block rounded-lg bg-[#55000062] px-[0.6rem] py-1 text-[40px] font-bold text-maroon [text-shadow:2px_2px_0px_rgba(212,180,131,0.4)] max-[900px]:px-2 max-[900px]:py-[0.2rem] max-[900px]:text-[32px]">
            {currentSlide.title}
          </h4>
          <p className="text-maroon max-[900px]:text-[14px]">{currentSlide.text}</p>
        </div>
      </div>
    </section>
  );
}
