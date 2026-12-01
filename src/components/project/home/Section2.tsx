import logo1 from "../../../assets/images/image copy 3.png"
import logo2 from "../../../assets/images/image copy 4.png"
import logo3 from "../../../assets/images/image copy 5.png"

const Section2 = () => {
  return (
    <section id="services" className="w-full bg-white px-5 py-20">
      <div className="mx-auto max-w-[1100px]">

        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-bold tracking-wider text-[#347EFF]">
            OUR SERVICES
          </p>

          <h2 className="text-3xl font-bold text-[#172B4D]">
            A wide range of services
          </h2>

          <p className="mx-auto mt-3 max-w-[480px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            semperole dalaracc lacus vel facilisis volutpat est velitolm.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="overflow-hidden rounded-xl border border-[#E8EDF5] bg-white shadow-sm">
            <img src={logo1} alt="Faucet repair" className="h-[145px] w-full object-cover" />

            <div className="relative -mt-7 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4 13h24M8 13V9h13a4 4 0 0 1 4 4v3M8 17v7M25 17h-4v7M4 24h8" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Faucet & leak repairs
              </h3>

              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit
                ametetela vel facilisis semper volutpat.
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
            <img src={logo2} alt="Plumbing repair" className="h-[145px] w-full object-cover" />

            <div className="relative -mt-7 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit
                ametetela vel facilisis semper volutpat.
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
            <img src={logo3} alt="Drain cleaning" className="h-[145px] w-full object-cover" />

            <div className="relative -mt-7 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8EDF5] bg-white text-[#347EFF]">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 5h16v8H8z" />
                  <path d="M6 15h20v3a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7v-3Z" />
                  <path d="M12 25v3M20 25v3" />
                </svg>
              </div>
            </div>

            <div className="px-3 pb-5 pt-1 text-center">
              <h3 className="text-base font-bold text-[#172B4D]">
                Drain cleaning & repairs
              </h3>

              <p className="mt-3 text-xs leading-5 text-[#78849A]">
                Tur adipiscing elit ametetela dalaracc lorem ipsum sit
                ametetela vel facilisis semper volutpat.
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

        <div className="mt-10 text-center">
          <a
            href="#services"
            className="inline-block rounded-lg bg-[#347EFF] px-8 py-4 text-xs font-semibold text-white transition hover:bg-blue-600"
          >
            Browse our services
          </a>
        </div>

      </div>
    </section>
  )
}


export default Section2;
