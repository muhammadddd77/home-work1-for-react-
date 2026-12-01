import foto1 from "../../../assets/images/image copy 12.png";

const Hero = () => {
  return (
    <section className="w-full bg-white px-5 pt-10 pb-16">
      <div className="mx-auto max-w-[1320px]">

        <div className="mx-auto max-w-[800px] text-center">

          <p className="mb-4 text-sm font-bold tracking-wide text-[#347EFF]">
            ABOUT US
          </p>

          <h1 className="text-4xl leading-[1.1] font-bold text-[#172B4D] md:text-5xl">
            Over 25+ Years Experience
            <br />
            In Plumbing Service
          </h1>

          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-6 text-[#78849A]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
            mattis sit phasellus mollis sit aliquam sit nullam neque ultrices.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-block rounded-lg bg-[#347EFF] px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Get a quote
          </a>

        </div>

        <div className="mt-10 w-full overflow-hidden">
          <img
            src={foto1}
            alt="Professional plumber repairing a kitchen faucet"
            className="h-[300px] w-full object-cover md:h-[420px] lg:h-[500px]"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
