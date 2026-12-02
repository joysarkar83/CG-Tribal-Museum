import type { InfoCardData } from '../../data/tribalMuseum';
import { CloudinaryImage } from './CloudinaryImage';

interface InfoCardsSectionProps {
  cards: InfoCardData[];
}

export function InfoCardsSection({ cards }: InfoCardsSectionProps) {
  return (
    <section className="mx-auto my-12 flex w-[85vw] flex-wrap justify-center gap-8 border-none bg-transparent max-[1024px]:w-[90vw] max-[1024px]:gap-6 max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-6 max-[480px]:w-[92vw]">
      {cards.map((card) => (
        <div
          key={card.title}
          className="m-auto flex h-[280px] w-[300px] flex-col items-center justify-start gap-4 rounded-[15px] bg-[#55000054] p-6 text-center font-medium text-white shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-[5px] hover:scale-[1.001] hover:shadow-[0px_0px_20px_1px_rgba(0,0,0,0.381)] max-[1024px]:h-auto max-[1024px]:w-[45%] max-[768px]:w-full max-[768px]:max-w-[380px] max-[480px]:p-4"
        >
          <div className="flex items-center justify-center gap-2.5 text-center">
            <CloudinaryImage
              asset={card.icon}
              preset="LOGO"
              className="h-6 w-auto max-[480px]:h-5"
            />
            <h2 className="text-[1.4rem] font-semibold text-maroon max-[1024px]:text-[1.2rem] max-[768px]:text-[1.1rem]">
              {card.title}
            </h2>
          </div>

          {card.lines && (
            <div className="flex w-full flex-col items-center gap-2 rounded-xl bg-[#55000054] p-4 text-white max-[480px]:p-3 max-[480px]:text-xs">
              {card.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}

          {card.mapEmbedUrl && (
            <iframe
              title="Museum Location Map"
              src={card.mapEmbedUrl}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[160px] w-full rounded-lg"
            />
          )}

          <p className="mt-auto text-[0.9rem] italic text-white max-[480px]:text-xs">{card.note}</p>
        </div>
      ))}
    </section>
  );
}
