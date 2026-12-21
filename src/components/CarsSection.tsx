import Image from "next/image";
import Link from "next/link";

const cars = [
  {
    name: "BMW M5 F90",
    image: "/cars/m5.png",
    power: "625",
    acceleration: "3.3",
    category: "BMW M",
  },
  {
    name: "Mercedes CLS «Банан»",
    image: "/cars/cls.png",
    power: "514",
    acceleration: "4.5",
    category: "MERCEDES-AMG",
  },
  {
    name: "Porsche 911 Turbo S",
    image: "/cars/porsche911.png",
    power: "650",
    acceleration: "2.7",
    category: "PORSCHE",
  },
];

export default function CarsSection() {
  return (
    <section className="bg-[#080808] px-5 py-16 text-white md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="text-xs font-bold uppercase text-red-500">
            Автомобили
          </p>
          <h2 className="text-3xl font-black italic uppercase md:text-4xl">
            Легенды гаража
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {cars.map((car) => (
            <div key={car.name} className="border border-gray-800 bg-[#111113] p-2 transition hover:border-red-600">
              <div className="relative h-52 w-full">
                <Image src={car.image} alt={car.name} fill className="object-cover" />
              </div>

              <div className="p-3">
                <p className="mb-2 text-[10px] font-bold text-red-500">
                  {car.category}
                </p>
                <h3 className="text-lg font-bold italic">
                  {car.name}
                </h3>

                <div className="mt-4 flex gap-8">
                  <div>
                    <p className="text-2xl font-black">
                      {car.power}
                    </p>
                    <span className="text-xs text-gray-500">
                      л.с.
                    </span>
                  </div>

                  <div>
                    <p className="text-2xl font-black">
                      {car.acceleration}
                    </p>
                    <span className="text-xs text-gray-500">
                      0–100 км/ч
                    </span>
                  </div>
                </div>

                <Link href="/cars" className="mt-5 block border border-gray-700 py-3 text-center text-xs font-bold transition hover:border-red-600 hover:bg-red-600">
                  ПОДРОБНЕЕ
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}