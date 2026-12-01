import logo4 from "../../../assets/images/image copy 6.png"

const Section3 = () => {
  return (
    <section className="w-full bg-[#192C4B] px-5 py-20">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-2">

        <div className="max-w-[500px]">

          <p className="mb-3 text-sm font-bold tracking-wide text-[#FFB21A]">
            OUR WORK
          </p>

          <h2 className="text-3xl leading-tight font-bold text-white md:text-4xl">
            Check how we can
            <br />
            help you at home
          </h2>

          <p className="mt-4 max-w-[480px] text-sm leading-6 text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            semper dalaracc lacus vel facilisis suscipit ipsum dolor
            sit amet consectetur turelo adipisicing elit semper
            dalaracc lacus
          </p>

          <a
            href="#contact"
            className="mt-7 inline-block rounded-lg bg-[#347EFF] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Get a quote
          </a>

        </div>

        <div className="relative overflow-hidden rounded-2xl">

          <img src={logo4} alt="Our plumbing work" className="h-[300px] w-full object-cover md:h-[380px]" />

          <div className="absolute inset-0 bg-black/35"></div>

          <button type="button" aria-label="Play video" className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white transition hover:scale-110">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#347EFF">
              <path d="M7 4.5C7 3.7 7.9 3.2 8.6 3.6L20 10.5C20.7 10.9 20.7 12 20 12.4L8.6 19.3C7.9 19.7 7 19.2 7 18.4V4.5Z" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
};

export default Section3;
