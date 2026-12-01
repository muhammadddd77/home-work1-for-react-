import fotka from "../../assets/images/image copy 25.png"

const Hero = () => {
  return (
    <section className="w-full bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px]">

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-[#172B4D] md:text-5xl">
            News & Articles
          </h1>

          <p className="mx-auto mt-4 max-w-[500px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            phasellus mollis sit aliquam sit nullam neque ultrices.
          </p>
        </div>

        <div className="relative mx-auto max-w-[1000px]">
          <img src={fotka} alt="Plumber repairing pipes under kitchen sink" className="ml-auto h-[355px] w-full rounded-xl object-cover md:w-[65%] md:h-[420px]" />

          <div className="relative -mt-16 mx-3 rounded-xl border border-[#E8EDF5] bg-white p-7 shadow-md md:absolute md:left-0 md:top-1/2 md:mt-0 md:mx-0 md:w-[47%] md:-translate-y-1/2 md:p-9">

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-[#347EFF] px-4 py-2 text-xs font-medium text-[#347EFF]">
                Marketing
              </span>

              <span className="text-sm text-[#78849A]">
                Jan 20, 2026
              </span>
            </div>

            <h2 className="mt-5 text-2xl leading-tight font-bold text-[#172B4D] md:text-3xl">
              why and how to inspect the pipes of a house for sale.
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#78849A]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              semper dalaracc lacus vel facilisis suscipit ipsum dolor
              sit amet consectetur turelo adipisicing elit semper
              dalaracc lacus.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero