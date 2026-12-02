import { useState } from 'react';
import type { LeaderMessage } from '../../data/messages';
import { CloudinaryImage } from '../common/CloudinaryImage';

export function LeaderMessageCard({ message }: { message: LeaderMessage }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="flex w-full flex-col rounded-[20px] bg-black/75 p-4 text-sage max-[500px]:p-3.5">
      <h2 className="rounded-r-[10px] bg-[#aeff0016] p-2.5 font-playfair text-2xl font-bold text-sage shadow-[-6px_0px_0px_0px_var(--primary)] max-[1000px]:text-[1.2rem] max-[400px]:text-base">
        {message.heading}
      </h2>

      <div className="m-8 flex items-start justify-center gap-8 text-white max-[600px]:mx-2 max-[600px]:my-4 max-[600px]:flex-col max-[600px]:items-center max-[600px]:gap-4">
        <CloudinaryImage
          asset={message.image}
          preset="THUMB"
          widths={[240, 480, 600]}
          sizes="(max-width: 700px) 120px, 200px"
          className="aspect-square h-[200px] w-[200px] shrink-0 rounded-full object-cover max-[700px]:h-[120px] max-[700px]:w-[120px]"
        />

        <div className="w-full">
          <div className="text-justify text-[1rem] font-medium leading-[1.5rem] max-[700px]:text-left max-[700px]:text-sm max-[700px]:leading-relaxed">
            <p>{message.preview}</p>

            {expanded && (
              <div className="mt-4 flex flex-col gap-4">
                {message.fullParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="my-4 text-right font-bold italic max-[400px]:text-xs">
              {message.name}
            </div>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="min-h-[44px] cursor-pointer rounded-[20px] border-none bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:text-base"
            >
              {expanded ? 'Show Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
