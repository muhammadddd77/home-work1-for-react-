import service1 from "../../assets/images/image copy 18.png";
import service2 from "../../assets/images/image copy 19.png";
import service3 from "../../assets/images/image copy 20.png";
import service4 from "../../assets/images/image copy 21.png";
import service5 from "../../assets/images/image copy 22.png";
import service6 from "../../assets/images/image copy 23.png";


const ServicesList = () => {
  return (
    <section className="w-full bg-white px-5 py-16">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[#172B4D] md:text-4xl">
            Our Services
          </h2>

          <p className="mx-auto mt-3 max-w-[550px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit aenean id
            volutpat imperdiet quis at pellentesque nunc commodo non purus
            pulvinar nisi fusce.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service1}
              alt="Faucet repair"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M4 13h24M8 13V9h13a4 4 0 0 1 4 4v3M8 17v7M25 17h-4v7M4 24h8" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Faucet & leak repairs
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service2}
              alt="Remodeling service"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 5a7 7 0 0 0-8 9L4 22a3 3 0 0 0 4 4l8-8a7 7 0 0 0 9-8l-5 5-5-5 5-5Z" />
                  <path d="m19 21 7 7" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Remodeling service
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service3}
              alt="Drain cleaning"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 5h16v8H8z" />
                  <path d="M6 15h20v3a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7v-3Z" />
                  <path d="M12 25v3M20 25v3M10 13h12" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Drain cleaning & repairs
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service4}
              alt="Sewer repair"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m3 15 13-11 13 11M7 13v14h18V13M12 27v-8h8v8" />
                  <path d="M4 30h24M13 14h6" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Sewer repair & cleaning
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service5}
              alt="Water line repair"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 13h8V7h6v6h8v6h-8v6h-6v-6H5z" />
                  <path d="M16 2v5M13 2h6M13 26v4M19 26v4" />
                  <circle cx="16" cy="16" r="3" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Water line repair
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img
              src={service6}
              alt="Gas line services"
              className="h-[150px] w-full object-cover"
            />

            <div className="relative -mt-6 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg height="28" width="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="16" cy="16" r="11" />
                  <path d="M16 5v3M16 24v3M5 16h3M24 16h3M8 8l2 2M22 22l2 2M24 8l-2 2M10 22l-2 2" />
                  <path d="M16 16l5-5M16 16l-1 6" />
                  <path d="M16 2v3M16 27v3" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Gas line services
              </h3>
              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit ametetela
                vel facilisis semper volutpat.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block text-xs font-semibold text-[#347EFF] hover:text-blue-700"
              >
                View Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
