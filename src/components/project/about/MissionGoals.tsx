import missionImage from "../../../assets/images/image copy 13.png";
import goalsImage from "../../../assets/images/image copy 14.png";

const MissionGoals = () => {
  return (
    <section className="w-full bg-[#192C4B] px-5 py-16 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="overflow-hidden rounded-xl">
            <img src={missionImage} alt="Our plumbing mission" className="h-[300px] w-full object-cover md:h-[380px]" />
          </div>

          <div className="text-white">
            <p className="mb-3 text-xs font-bold tracking-wide text-[#FFB21A]">
              OUR MISSION
            </p>

            <h2 className="max-w-[500px] text-3xl leading-tight font-bold">
              Offer reliable services for most plumbing systems
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-300">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              semper dalaracc lacus vel facilisis faucibus dolor sit amet.
            </p>

            <div className="mt-5 space-y-3">

              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#347EFF] text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <p className="text-sm text-gray-200">
                  Actuator et sed vulputate mi ultricies lorem
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#347EFF] text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <p className="text-sm text-gray-200">
                  Tellus orci ac auctor augue mauris augue
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#347EFF] text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <p className="text-sm text-gray-200">
                  Faucibus orci ligula varius mauris in nunc
                </p>
              </div>

            </div>

            <a href="#contact" className="mt-7 inline-block rounded-lg bg-[#347EFF] px-7 py-4 text-xs font-semibold text-white transition hover:bg-blue-600">
              Get a quote
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="text-white">
            <p className="mb-3 text-xs font-bold tracking-wide text-[#FFB21A]">
              OUR GOALS
            </p>

            <h2 className="max-w-[500px] text-3xl leading-tight font-bold">
              Provide exceptional plumbing services that exceed our customers expectations
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-300">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              semper dalaracc lacus vel facilisis.
            </p>

            <a href="#contact" className="mt-7 inline-block rounded-lg bg-[#347EFF] px-7 py-4 text-xs font-semibold text-white transition hover:bg-blue-600">
              Get a quote
            </a>
          </div>

          <div className="overflow-hidden rounded-xl">
            <img src={goalsImage} alt="Our plumbing goals" className="h-[300px] w-full object-cover md:h-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionGoals;