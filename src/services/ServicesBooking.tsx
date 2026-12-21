import Image from "next/image";

export default function ServicesBooking() {
  return (
    <section className="border-t-4 border-blue-500 bg-[#080808] px-6 py-16 text-white md:px-14">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-xs font-bold text-red-500">ОНЛАЙН-ЗАПИСЬ</p>
        <h2 className="mb-8 text-3xl font-black italic uppercase md:text-4xl">Записать машину</h2>
        <div className="grid overflow-hidden border border-gray-800 bg-[#141316] md:grid-cols-2">
          <form className="flex flex-col gap-4 p-6">
            <label className="text-xs text-gray-300">Имя<input type="text" placeholder="Ваше имя" className="mt-2 w-full border border-gray-800 bg-[#080808] p-3 outline-none focus:border-red-600" /></label>
            <label className="text-xs text-gray-300">Телефон<input type="tel" placeholder="+992" className="mt-2 w-full border border-gray-800 bg-[#080808] p-3 outline-none focus:border-red-600" /></label>
            <label className="text-xs text-gray-300">Марка машины<input type="text" placeholder="Например, BMW M5" className="mt-2 w-full border border-gray-800 bg-[#080808] p-3 outline-none focus:border-red-600" /></label>
            <label className="text-xs text-gray-300">Услуга<select defaultValue="" className="mt-2 w-full border border-gray-800 bg-[#080808] p-3 text-gray-400 outline-none focus:border-red-600"><option value="" disabled>Выберите пакет</option><option>Stage 1 — 600 сомони</option><option>Stage 2 — 1 500 сомони</option><option>Stage 3 — 3 800 сомони</option></select></label>
            <button type="submit" className="bg-red-600 py-3 text-xs font-bold hover:bg-red-700">ОТПРАВИТЬ ЗАЯВКУ</button>
          </form>
          <div className="relative min-h-[300px]">
            <Image src="/cars/e63.png" alt="Mercedes AMG" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}