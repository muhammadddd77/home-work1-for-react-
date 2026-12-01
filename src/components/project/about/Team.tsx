import team1 from "../../../assets/images/image copy 15.png";
import team2 from "../../../assets/images/image copy 16.png";
import team3 from "../../../assets/images/image copy 17.png";

const Team = () => {
  return (
    <section className="w-full bg-white px-5 py-20">
      <div className="mx-auto max-w-[1100px]">

        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold tracking-wide text-[#347EFF]">
            OUR EXPERTS
          </p>

          <h2 className="text-3xl font-bold text-[#172B4D] md:text-4xl">
            Who is behind the Plumbing team
          </h2>

          <p className="mx-auto mt-4 max-w-[550px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit semper
            dalaracc lacus vel facilisis volutpat est velitolm.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex h-[280px] items-end justify-center overflow-hidden rounded-xl bg-[#F1F7FF]">
              <img src={team1} alt="Sam Houston" className="h-full w-full object-contain object-bottom" />
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-bold text-[#172B4D]">
                Sam Houston
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#347EFF]">
                Chief Repair
              </p>

              <p className="mt-3 text-sm leading-6 text-[#78849A]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit
                semper dalaracc lacus vel facilisis volutpat est velitolm.
              </p>
            </div>
          </div>

          <div>
            <div className="flex h-[280px] items-end justify-center overflow-hidden rounded-xl bg-[#F1F7FF]">
              <img
                src={team2}
                alt="Matt Cannon"
                className="h-full w-full object-contain object-bottom"
              />
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-bold text-[#172B4D]">
                Matt Cannon
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#347EFF]">
                Installation and repairs
              </p>

              <p className="mt-3 text-sm leading-6 text-[#78849A]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit
                semper dalaracc lacus vel facilisis volutpat est velitolm.
              </p>
            </div>
          </div>

          <div>
            <div className="flex h-[280px] items-end justify-center overflow-hidden rounded-xl bg-[#F1F7FF]">
              <img
                src={team3}
                alt="John Carter"
                className="h-full w-full object-contain object-bottom"
              />
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-bold text-[#172B4D]">
                John Carter
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#347EFF]">
                Technical evaluator
              </p>

              <p className="mt-3 text-sm leading-6 text-[#78849A]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit
                semper dalaracc lacus vel facilisis volutpat est velitolm.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Team;