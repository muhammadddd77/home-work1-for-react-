import Image from "next/image";

export default function CarsHero() {
  return (
    <section className="relative flex h-[450px] items-end overflow-hidden bg-[#080808] px-6 pb-16 text-white md:px-16">
      <Image src="/cars/g63.png" alt="Mercedes AMG" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />
      <div className="relative z-10">
        <p className="mb-3 text-xs font-bold uppercase text-red-500">Гараж Apex</p>
        <h1 className="text-5xl font-black italic uppercase md:text-7xl">Мощные машины</h1>
      </div>
    </section>
  );
}