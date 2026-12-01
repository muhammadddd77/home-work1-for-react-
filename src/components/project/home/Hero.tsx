import heroImage from "../../../assets/images/image copy.png";

const LocationIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const EmailIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const Hero = () => {
  return (
    <section className="w-full bg-white px-5">
      <div className="mx-auto max-w-[1320px] pt-14">

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">

          <div className="max-w-[580px]">

            <p className="mb-3 text-sm font-semibold text-[#347EFF]">
              PLUMBERS
            </p>

            <h1 className="text-4xl leading-[1.12] font-bold text-[#172B4D] md:text-[46px]">
              Best plumbing &<br />
              repair solutions<br />
              with quality work
            </h1>

            <p className="mt-4 max-w-[550px] text-sm leading-6 text-[#78849A]">
              Lorem ipsum dolor sit amet consectetur adipisicing
              elit mattis sit phasellus mollis sit aliquam sit
              nullam neque ultrices.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">

              <a
                href="#contact"
                className="rounded-lg bg-[#347EFF] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Get a quote
              </a>

              <a
                href="#services"
                className="rounded-lg border border-[#347EFF] px-7 py-4 text-sm font-semibold text-[#347EFF] transition hover:bg-[#347EFF] hover:text-white"
              >
                Browse our services
              </a>

            </div>
          </div>

          <div className="flex min-h-[380px] items-center justify-center lg:min-h-[430px]">
            <img
              src={heroImage}
              alt="Plumbing professional"
              className="h-full max-h-[430px] w-full max-w-[520px] object-contain object-bottom"
            />
          </div>

        </div>

        <div
          id="contact"
          className="mt-5 grid grid-cols-1 gap-6 rounded-xl border border-gray-100 bg-white px-6 py-8 shadow-md md:grid-cols-3 md:px-10 lg:px-12"
        >

          <div className="flex items-center gap-4 border-b border-gray-100 pb-5 md:border-r md:border-b-0 md:pb-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#347EFF]">
              <LocationIcon />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#172B4D]">
                Visit our office
              </h3>
              <p className="mt-1 text-sm text-[#347EFF]">
                149W 70th St, 9000
                <br />
                Los Angeles, CA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-gray-100 pb-5 md:border-r md:border-b-0 md:pb-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#347EFF]">
              <EmailIcon />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#172B4D]">
                Email:
              </h3>
              <p className="mt-1 text-sm text-[#347EFF]">
                info@plumbing.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF5FF] text-[#347EFF]">
              <PhoneIcon />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#172B4D]">
                Phone:
              </h3>
              <p className="mt-1 text-sm text-[#347EFF]">
                (234) 231 - 2123
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero