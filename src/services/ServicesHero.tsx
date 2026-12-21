import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="relative flex h-[350px] items-center overflow-hidden bg-[#080808] px-6 text-white md:h-[450px] md:px-14">
      <Image src="/cars/polish.png" alt="Полировка автомобиля" fill priority className="object-cover" />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

      <div className="relative z-10">

        <p className="mb-4 text-xs font-bold uppercase text-red-500">
          Прайс
        </p>

        <h1 className="text-5xl font-black italic uppercase leading-[0.95] md:text-7xl">
          Услуги
          <br />
          и цены
        </h1>
      </div>
    </section>
  );
}