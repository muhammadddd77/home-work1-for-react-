import salom1 from "../../../assets/images/image copy 11.png"
import salom2 from "../../../assets/images/image copy 11.png"
import salom3 from "../../../assets/images/image copy 11.png"


const Section6 = () => {
  return (
    <section id="articles" className="w-full bg-white px-5 py-20">
      <div className="mx-auto max-w-[1200px]">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wide text-[#347EFF]">
              BLOG
            </p>

            <h2 className="text-3xl font-bold text-[#172B4D]">
              Check our lastest articles
            </h2>

            <p className="mt-3 max-w-[480px] text-sm leading-6 text-[#78849A]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              aenean id volutpat imperdiet quis at pellentesque nunc
              commodo non purus.
            </p>
          </div>

          <a
            href="#articles"
            className="rounded-lg border border-[#347EFF] px-7 py-4 text-sm font-semibold text-[#347EFF] transition hover:bg-[#347EFF] hover:text-white"
          >
            Browser all articles
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <div className="relative h-[175px]">
              <img
                src={salom1}
                alt="Cleaning sink drains"
                className="h-full w-full object-cover"
              />

              <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                Articles
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-base font-bold leading-6 text-[#172B4D]">
                How to clean grease out of sink drains
              </h3>

              <p className="mt-4 text-xs text-[#78849A]">
                Jan 28, 2026
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <div className="relative h-[175px]">
              <img
                src={salom2}
                alt="Kitchen sink water pressure"
                className="h-full w-full object-cover"
              />

              <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                Articles
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-base font-bold leading-6 text-[#172B4D]">
                Not enough water pressure? this is how you can solve it
              </h3>

              <p className="mt-4 text-xs text-[#78849A]">
                Jan 28, 2026
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <div className="relative h-[175px]">
              <img
                src={salom3}
                alt="Faucet repair"
                className="h-full w-full object-cover"
              />

              <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                Articles
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-base font-bold leading-6 text-[#172B4D]">
                How to fix a stripped faucet handle in 10 minutes or less
              </h3>

              <p className="mt-4 text-xs text-[#78849A]">
                Jan 20, 2026
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Section6;
