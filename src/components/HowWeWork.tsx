import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Диагностика",
    description: "Замеряем толщину лака и осматриваем кузов.",
  },
  {
    number: "02",
    title: "Полировка",
    description: "Убираем царапины и голограммы.",
  },
  {
    number: "03",
    title: "Защита",
    description: "Наносим керамику или плёнку.",
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-[#080808] px-6 py-20 text-white md:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <div className="relative h-[300px] md:h-[400px]">
          <Image src="/cars/polish.png" alt="Процесс полировки автомобиля" fill className="object-cover" />
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase text-red-500">
            Как мы работаем
          </p>

          <h2 className="mb-8 text-4xl font-black italic uppercase md:text-5xl">
            Каждый <br />
            миллиметр
          </h2>

          <div className="space-y-7">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-5">
                <span className="text-2xl font-black italic text-red-600">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}