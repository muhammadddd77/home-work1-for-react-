
import workerImage from "../../../assets/images/image copy 7.png";

const Section4 = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#347EFF] px-5">
      <div className="relative mx-auto flex min-h-[333px] max-w-[1320px] items-center">

        <div className="pointer-events-none absolute inset-0 opacity-20">
          <svg className="h-full w-full" viewBox="0 0 1320 400" fill="none" preserveAspectRatio="none">
            <path d="M0 40 H270 V0 H300 V40 M0 280 H180 V250 H220" stroke="#1457BB" strokeWidth="2"/>
            <path d="M1320 40 H1100 V0 H1070 V40 M1320 320 H1150 V350 H1120" stroke="#1457BB" strokeWidth="2" />
          </svg>
        </div>

        <div className="relative z-10 flex h-full w-full items-end lg:absolute lg:bottom-0 lg:left-0 lg:w-[44%]">
          <img src={workerImage} alt="Professional plumber" className="max-h-[420px] w-full object-contain object-bottom" />
        </div>

        <div className="relative z-20 ml-auto w-full py-12 text-white lg:w-[52%]">

          <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-[42px]">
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

            <a href="tel:+2342312123" className="flex items-center gap-2 text-lg font-bold text-white md:text-xl">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              (234) 231 - 2123
            </a>

            <span className="text-sm font-semibold text-white">
              Or
            </span>

            <a href="#contact" className="rounded-lg bg-white px-7 py-4 text-xs font-bold text-[#347EFF] transition hover:bg-gray-100">
              Get a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4