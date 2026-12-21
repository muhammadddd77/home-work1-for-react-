import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-900 bg-[#131216] px-6 py-10 text-white md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <Link href="/" className="text-xl font-black italic">
          APEX<span className="text-red-600">{"//"}</span>DETAILING
        </Link>

        <p className="text-center text-xs text-gray-500">Душанбе · Ежедневно 09:00–20:00 · +992 00 000 00 00</p>
      </div>
    </footer>
  )
}