
const Articles = () => {
  return (
    <div className="w-full">

      <section className="relative overflow-hidden bg-[#347EFF] px-5 py-10">
        <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">

          <div className="relative z-10 max-w-[500px]">
            <h2 className="text-2xl font-bold text-white">
              Subscribe to our newsletter
            </h2>

            <p className="mt-3 text-xs leading-5 text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
              semper dalaracc lacus vel facilisis faucibus dolor sit amet.
            </p>

            <form className="mt-5 flex flex-wrap gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full max-w-[260px] rounded-md bg-white px-4 py-3 text-xs text-[#172B4D] outline-none"
              />

              <button
                type="button"
                className="rounded-md border border-white px-6 py-3 text-xs font-semibold text-white transition hover:bg-white hover:text-[#347EFF]"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="hidden items-center justify-center text-white md:flex">
            <svg
              width="180"
              height="140"
              viewBox="0 0 180 140"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M25 35 48 20l105 15-10 95-107-15L25 35Z" />
              <path d="m25 35 48 48 68-48M48 20l-3-12 28 4 4 11" />
              <path d="m48 83-5 32M115 91l-5 31M65 95l-2 20M91 98l-2 20M130 100l-2 20" />
              <path d="M95 8h18l-5 38a8 8 0 1 1-16 0l-5-26h8" />
            </svg>
          </div>

        </div>
      </section>

      <section className="w-full bg-[#192C4B] px-5 py-16">
        <div className="mx-auto max-w-[1200px]">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
            <h2 className="text-2xl font-bold text-white">
              Latest articles
            </h2>

            <div className="flex flex-wrap gap-2">
              <button className="rounded-md bg-[#347EFF] px-4 py-2 text-xs text-white">
                All
              </button>

              <button className="rounded-md bg-white px-4 py-2 text-xs text-[#172B4D]">
                Articles
              </button>

              <button className="rounded-md bg-white px-4 py-2 text-xs text-[#172B4D]">
                Resources
              </button>

              <button className="rounded-md bg-white px-4 py-2 text-xs text-[#172B4D]">
                Tips
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80"
                  alt="Plumber repairing pipes"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Articles
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  How to clean grease out of sink drains
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 28, 2026
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80"
                  alt="Modern kitchen sink"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Resources
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  When you should replace plumbing pipes?
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 26, 2026
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=700&q=80"
                  alt="Bathroom repair"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Tips
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  Why you should replace your water heater
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 24, 2026
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=700&q=80"
                  alt="Plumbing equipment"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Resources
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  6 Reasons your sink doesn't have enough water pressure
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 22, 2026
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=80"
                  alt="Bathroom faucet"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Tips
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  How to fix a stripped faucet handle in 10 minutes or less
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 20, 2026
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-[170px]">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
                  alt="Modern home interior"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-md border border-[#347EFF] bg-white px-4 py-2 text-xs text-[#347EFF]">
                  Articles
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold leading-5 text-[#172B4D]">
                  6 practical ways to unclog a toilet drain without tools
                </h3>
                <p className="mt-3 text-xs text-[#78849A]">
                  Jan 18, 2026
                </p>
              </div>
            </div>

          </div>

          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              className="rounded-md bg-[#347EFF] px-6 py-3 text-xs font-semibold text-white transition hover:bg-blue-600"
            >
              Previous
            </button>

            <button
              type="button"
              className="rounded-md bg-white px-6 py-3 text-xs font-semibold text-[#347EFF] transition hover:bg-gray-100"
            >
              Next
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Articles;
