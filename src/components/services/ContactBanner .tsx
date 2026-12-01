import workerImage from "../../assets/images/image copy 24.png";

const ContactBanner = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#347EFF] px-5">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1320 350"
          preserveAspectRatio="none"
          fill="none"
        >
          <path d="M0 30H270V0H300V30M0 230H170V200H210" stroke="#1457BB" strokeWidth="2" />
          <path d="M1320 30H1100V0H1070V30M1320 280H1150V310H1120" stroke="#1457BB" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative mx-auto grid min-h-[330px] max-w-[1320px] grid-cols-1 items-center lg:grid-cols-2">

        <div className="relative z-10 flex h-full items-end justify-center">
          <img
            src={workerImage}
            alt="Plumbing professional"
            className="max-h-[330px] w-full object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 py-12 text-white">
          <h2 className="text-3xl leading-tight font-bold md:text-4xl">
            Having a problem?
            <br />
            We’ll fixed it today!
          </h2>

          <p className="mt-3 max-w-[550px] text-sm leading-6 text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            aenean id volutpat imperdiet quis at pellentesque nunc
            commodo non purus adipiscing.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              href="tel:+2342312123"
              className="flex items-center gap-2 text-lg font-bold text-white md:text-xl"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
              </svg>

              (234) 231 - 2123
            </a>

            <span className="text-sm font-semibold text-white">
              Or
            </span>

            <a
              href="#contact"
              className="rounded-lg bg-white px-7 py-4 text-xs font-bold text-[#347EFF] transition hover:bg-gray-100"
            >
              Get a quote
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactBanner;