
import sectionImage from "../../../assets/images/image copy 2.png";

const Section1 = () => {
  return (
    <section className="w-full border-t border-dashed border-[#52637A] bg-[#192C4B] px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        <div className="w-full">
          <img
            src={sectionImage}
            alt="Professional plumber"
            className="h-[380px] w-full rounded-xl object-cover md:h-[500px] lg:h-[580px]"
          />
        </div>

        <div className="text-white">

          <p className="mb-3 text-sm font-bold tracking-wide text-[#FFB21A]">
            OUR EXPERIENCE
          </p>

          <h2 className="max-w-[600px] text-3xl leading-tight font-bold md:text-4xl">
            We focus on customer satisfaction and quality
          </h2>

          <p className="mt-4 max-w-[550px] text-sm leading-6 text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            semperole dalaracc lacus vel facilisis volutpat est velitolm.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-8 md:gap-10">

            <div>
              <h3 className="text-4xl font-bold md:text-5xl">
                25<span className="text-[#FFB21A]">+</span>
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-200">
                Year Experience
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold md:text-5xl">
                500<span className="text-[#347EFF]">+</span>
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-200">
                Happy clients
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold md:text-5xl">
                20<span className="text-[#FFB21A]">+</span>
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-200">
                Qualified experts
              </p>
            </div>

          </div>

          <a
            href="#contact"
            className="mt-9 inline-block rounded-lg bg-[#347EFF] px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Get a quote
          </a>

        </div>
      </div>
    </section>
  );
};

export default Section1;
