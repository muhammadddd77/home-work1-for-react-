const packages = [
  { stage: "STAGE 1", price: "600 сомони", features: ["Двухфазная мойка", "Чистка дисков", "Уборка салона", "Чернение шин"] },
  { stage: "ХИТ · STAGE 2", price: "1 500 сомони", popular: true, features: ["Всё из Stage 1", "Химчистка салона", "Лёгкая полировка", "Антидождь на стёкла"] },
  { stage: "STAGE 3", price: "3 800 сомони", features: ["Всё из Stage 2", "Полная полировка", "Керамика в 2 слоя", "Мойка двигателя"] },
];

export default function ServicesPackages() {
  return (
    <section className="bg-[#080808] px-6 py-16 text-white md:px-14">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-xs font-bold text-red-500">ПАКЕТЫ</p>
        <h2 className="mb-10 text-3xl font-black italic uppercase md:text-4xl">Выбери свой уровень</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {packages.map((item) => (
            <div key={item.stage} className={`border bg-[#141316] p-6 ${item.popular ? "border-2 border-red-600" : "border-gray-800"}`}>
              <p className={`mb-3 text-xs font-bold ${item.popular ? "text-red-500" : "text-gray-400"}`}>{item.stage}</p>
              <h3 className="mb-4 text-2xl font-black md:text-3xl">{item.price}</h3>
              <ul className="mb-6 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="text-sm text-gray-400">✓ {feature}</li>
                ))}
              </ul>
              <button className={`w-full border py-3 text-xs font-bold ${item.popular ? "border-red-600 bg-red-600" : "border-gray-700 hover:border-red-600 hover:bg-red-600"}`}>ВЫБРАТЬ</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}