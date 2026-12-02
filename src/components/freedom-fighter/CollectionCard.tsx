import type { CollectionItem } from '../../data/freedomFighterCollection';
import { CloudinaryImage } from '../common/CloudinaryImage';

interface CollectionCardProps {
  item: CollectionItem;
  onSelect: (item: CollectionItem) => void;
}

export function CollectionCard({ item, onSelect }: CollectionCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-maroon opacity-100 shadow-[0_8px_30px_rgba(0,0,0,0.35)] outline outline-1 outline-white/[0.06] transition-all duration-200 max-[820px]:w-[70%] max-[500px]:w-[90%] max-[400px]:w-full">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="flex h-full cursor-pointer flex-col border-none bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        <div className="w-full">
          <CloudinaryImage
            asset={item.image}
            preset="THUMB"
            widths={[480, 600]}
            sizes="(max-width: 820px) 80vw, 340px"
            className="h-[220px] w-full object-cover"
          />
        </div>
        <div className="px-5 pt-[18px] pb-5">
          <h3 className="mb-1.5 text-[1.25rem] font-bold text-[#d9a464]">{item.title}</h3>
          <p className="mb-3 text-[1.1rem] leading-[1.5] text-[#caa07a]">{item.summary}</p>
          <div className="flex flex-wrap gap-2.5">
            {item.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-[18px] bg-[#2b211c] px-3 py-2 text-[13px] text-[#f7e0c4] outline outline-1 outline-white/[0.08]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </button>
    </article>
  );
}
