import eee from "../../../assets/images/image copy 8.png"
import eeee from "../../../assets/images/image copy 9.png"

const Section5 = () => {
  return (
    <section className="w-full bg-white px-5 py-20">
      <div className="mx-auto max-w-[1200px]">

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold tracking-wide text-[#347EFF]">
            TESTIMONIALS
          </p>

          <h2 className="text-3xl font-bold text-[#172B4D] md:text-4xl">
            What our clients say
          </h2>

          <p className="mx-auto mt-3 max-w-[600px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            aenean id volutpat imperdiet quis at pellentesque nunc
            commodo non purus pulvinar nisi fusce.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">

          <div className="rounded-xl border border-[#E5ECF7] bg-white p-7 shadow-sm md:p-8">

            <h3 className="text-lg font-bold text-[#172B4D]">
              “A true team of expert plumbers”
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#78849A]">
              Convallis posuere morbi leo urna molestie at elementum eu
              facilisis sapien pellentesque habitant morbi tristique senectus
              et netus et fames sem integer vitae.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <img src={eee} alt="Andy Smith" className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <h4 className="text-sm font-bold text-[#347EFF]">
                  Andy Smith
                </h4>

                <p className="mt-1 text-xs text-[#172B4D]">
                  Los Angeles, CA
                </p>
              </div>
            </div>

          </div>

          <div className="rounded-xl border border-[#E5ECF7] bg-white p-7 shadow-sm md:p-8">

            <h3 className="text-lg font-bold text-[#172B4D]">
              “Great work quality, and delivered on time”
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#78849A]">
              Convallis posuere morbi leo urna molestie at elementum eu
              facilisis sapien pellentesque habitant morbi tristique senectus
              et netus et fames sem integer vitae.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <img src={eeee} alt="John Carter" className="h-12 w-12 rounded-full object-cover" />

              <div>
                <h4 className="text-sm font-bold text-[#347EFF]">
                  John Carter
                </h4>

                <p className="mt-1 text-xs text-[#172B4D]">
                  San Francisco, CA
                </p>
              </div>
            </div>

          </div>

          <button type="button" aria-label="Next testimonials" className="absolute -right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg bg-[#347EFF] text-white shadow-md transition hover:bg-blue-600 md:flex">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>

        </div>

        <div className="mt-10 text-center">
          <a href="#articles" className="inline-block rounded-lg bg-[#347EFF] px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Browser all articles
          </a>
        </div>

      </div>
    </section>
  );
};

export default Section5;
