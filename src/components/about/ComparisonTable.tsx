import { COMPARISON_ROWS } from '../../data/about';

export function ComparisonTable() {
  return (
    <section className="py-16 max-[600px]:pt-0 max-[600px]:pb-8">
      <div className="mx-auto my-8 box-border w-full max-w-[90%] rounded-[10px] bg-white px-2 py-6 text-center text-[#666] max-[480px]:w-[95%]">
        <h2 className="mb-4 p-4 text-center font-playfair text-[2.5rem] font-bold text-maroon max-[768px]:text-[2rem] max-[480px]:text-[1.8rem]">
          Our Dual Museum Experience
        </h2>

        <p className="mx-auto my-8 box-border max-w-[80%] rounded-[10px] bg-white px-8 py-6 text-center text-[1rem] leading-[1.8] text-[#666] max-[600px]:p-0 max-[480px]:text-[0.8rem] max-[480px]:leading-[1.1rem]">
          Experience two distinct yet interconnected narratives of Indian history through our
          complementary museums. Learn how tribal communities and freedom fighters both contributed
          to India&apos;s rich cultural and historical tapestry.
        </p>

        <div className="mx-auto w-[90%] overflow-hidden rounded-lg bg-white pb-8 shadow-[0px_0px_2px_2px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-3 bg-[#f5d5bb] py-4 text-center font-bold text-bronze max-[600px]:hidden">
            <div className="p-4 font-playfair text-[1.2rem] max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem]">
              Feature
            </div>
            <div className="p-4 font-playfair text-[1.2rem] max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem]">
              Tribal
            </div>
            <div className="p-4 font-playfair text-[1.2rem] max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem]">
              Freedom Fighters
            </div>
          </div>

          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.category}
              className="grid grid-cols-3 max-[600px]:mb-6 max-[600px]:block max-[600px]:border-b-2 max-[600px]:border-[#e0d5c8] max-[600px]:pb-4"
            >
              <div className="mx-2.5 border-b border-[#e0d5c8] px-4 py-6 font-semibold leading-normal text-bronze max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem] max-[600px]:mt-2 max-[600px]:block max-[600px]:border-[#f0e8e0] max-[600px]:bg-[#f9f5f0] max-[600px]:px-4 max-[600px]:py-[0.8rem] max-[600px]:text-left max-[600px]:text-[0.9rem]">
                {row.category}
              </div>

              <div className="mx-2.5 border-b border-[#e0d5c8] px-4 py-6 leading-normal text-[#555] max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem] max-[600px]:block max-[600px]:border-[#f0e8e0] max-[600px]:px-4 max-[600px]:py-[0.7rem] max-[600px]:text-left max-[600px]:text-[0.8rem]">
                <span className="hidden font-semibold text-[#5a3921] max-[600px]:inline">
                  Tribal:{' '}
                </span>
                {row.tribal}
              </div>

              <div className="mx-2.5 border-b border-[#e0d5c8] px-4 py-6 leading-normal text-[#555] max-[768px]:px-0 max-[768px]:py-4 max-[768px]:text-[0.9rem] max-[600px]:block max-[600px]:border-b-0 max-[600px]:px-4 max-[600px]:py-[0.7rem] max-[600px]:text-left max-[600px]:text-[0.8rem]">
                <span className="hidden font-semibold text-[#5a3921] max-[600px]:inline">
                  Freedom Fighters:{' '}
                </span>
                {row.freedom}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
