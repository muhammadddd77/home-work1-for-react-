import Image from "next/image";
import Link from "next/link";

const cars = [
  { name: "BMW M5 F90", category: "BMW M", image: "m5.png", power: "625", time: "3.3" },
  { name: "BMW M8 Competition", category: "BMW M", image: "m8.png", power: "625", time: "3.2" },
  { name: "Mercedes CLS «Банан»", category: "MERCEDES-AMG", image: "cls.png", power: "514", time: "4.5" },
  { name: "Mercedes-AMG E63 S", category: "MERCEDES-AMG", image: "e63.png", power: "612", time: "3.4" },
  { name: "Mercedes-AMG GT R", category: "MERCEDES-AMG", image: "gtr.png", power: "585", time: "3.6" },
  { name: "Mercedes-AMG G63", category: "MERCEDES-AMG", image: "g63.png", power: "585", time: "4.5" },
  { name: "Audi RS6 Avant", category: "AUDI", image: "rs6.png", power: "600", time: "3.6" },
  { name: "Porsche 911 Turbo S", category: "PORSCHE", image: "porsche911.png", power: "650", time: "2.7" },
  { name: "Challenger Hellcat", category: "DODGE", image: "hellcat.png", power: "717", time: "3.6" },
];

export default function CarsGallery() {
  return (
    <section className="bg-[#080808] px-6 py-12 text-white md:px-14">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-bold text-red-500">АВТОМОБИЛИ КЛИЕНТОВ</p>
        <h2 className="mb-7 text-3xl font-black italic uppercase">Выбери зверя</h2>

        <div className="mb-8 flex flex-wrap gap-2">
          {["ВСЕ", "BMW", "MERCEDES", "AUDI", "PORSCHE", "DODGE"].map((category) => (
            <button key={category} className={`border border-gray-800 px-4 py-2 text-[10px] font-bold hover:border-red-600 hover:bg-red-600 ${category === "ВСЕ" ? "border-red-600 bg-red-600" : ""}`}>
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <div key={car.name} className="border border-gray-800 bg-[#141316] p-2 transition hover:border-red-600">
              <div className="relative h-52 w-full">
                <Image src={`/cars/${car.image}`} alt={car.name} fill className="object-cover" />
              </div>

              <div className="p-3">
                <p className="mb-2 text-[9px] font-bold text-red-500">{car.category}</p>
                <h3 className="text-base font-bold italic">{car.name}</h3>

                <div className="mt-3 flex gap-8">
                  <div>
                    <p className="text-xl font-black">{car.power}</p>
                    <p className="text-[10px] text-gray-500">л.с.</p>
                  </div>
                  <div>
                    <p className="text-xl font-black">{car.time}</p>
                    <p className="text-[10px] text-gray-500">0–100 км/ч</p>
                  </div>
                </div>

                <Link href="/services" className="mt-4 block border border-gray-700 py-3 text-center text-[10px] font-bold hover:border-red-600 hover:bg-red-600">
                  ПОДРОБНЕЕ
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}