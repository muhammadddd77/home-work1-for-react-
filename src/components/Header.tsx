import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-[#080808] text-white">
      <div className="container mx-auto flex items-center justify-between px-12 py-4">
        <Link href="/" className="text-2xl font-black italic">
          APEX<span className="text-red-600">{"//"}</span>DETAILING
        </Link>

        <nav className="flex items-center gap-10 text-sm">
          <Link href="/" className="hover:text-red-500">
            ГЛАВНАЯ
          </Link>

          <Link href="/services" className="hover:text-red-500">
            УСЛУГИ
          </Link>

          <Link href="/cars" className="hover:text-red-500">
            МАШИНЫ
          </Link>
        </nav>

        <button className="bg-red-600 px-7 py-3 text-sm font-bold hover:bg-red-700">
          ЗАПИСАТЬСЯ
        </button>
      </div>
    </header>
  )
}