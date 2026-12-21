import Image from "next/image"

function Hero() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <section className="relative flex min-h-[550px] items-center overflow-hidden px-12">

        <div className="absolute inset-0">
          <Image src="/cars/m8.png" alt="BMW M8" fill priority className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-xl">
          <p className="mb-5 text-sm font-bold uppercase text-red-500">
            Детейлинг для мощных машин
          </p>
          <h1 className="text-6xl font-black italic uppercase leading-[0.95] md:text-7xl">
            Мощь должна блестеть
          </h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-gray-400">
            Полировка, керамика и защитная плёнка для M,
            AMG, RS и Porsche.
          </p>
          <div className="mt-7 flex gap-4">
            <button className="bg-red-600 px-7 py-3 text-sm font-bold hover:bg-red-700">
              ЗАПИСАТЬСЯ
            </button>
            <a href="/cars" className="border border-gray-600 px-7 py-3 text-sm font-bold hover:border-red-500">СМОТРЕТЬ МАШИНЫ</a>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-8 bg-red-600 px-12 py-7 text-center md:grid-cols-4">
        <div>
          <h2 className="text-4xl font-black italic">1200+</h2>
          <p className="mt-1 text-xs">машин обслужено</p>
        </div>
        <div>
          <h2 className="text-4xl font-black italic">8 лет</h2>
          <p className="mt-1 text-xs">опыта</p>
        </div>
        <div>
          <h2 className="text-4xl font-black italic">5 лет</h2>
          <p className="mt-1 text-xs">гарантия на керамику</p>
        </div>
        <div>
          <h2 className="text-4xl font-black italic">4.9</h2>
          <p className="mt-1 text-xs">средняя оценка</p>
        </div>
      </section>
    </main>
  )
}

export default Hero