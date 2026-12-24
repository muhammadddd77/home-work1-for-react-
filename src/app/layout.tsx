import { Cormorant_Garamond, JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import T from "@/i18n/T";
import { links } from "@/lib/links";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--font-unbounded" });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: "500", style: "italic", variable: "--font-cormorant" });
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });
const jetbrains = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-jetbrains" });

export const metadata = {
  title: "Muhammad Ganiev — Portfolio",
  description: "Junior Frontend Developer from Dushanbe.",
};

export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${unbounded.variable} ${cormorant.variable} ${onest.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <p className="font-display text-2xl font-bold">Muhammad Ganiev</p>
          <p className="mt-2 text-muted">
            <T>Learning in public, one interface at a time.</T>
          </p>
          <nav className="mt-8 flex flex-wrap gap-6 text-soft">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-accent">
                <T>{link.label}</T>
              </Link>
            ))}
          </nav>
          <p className="mt-8 font-mono text-xs text-muted">© 2026 Muhammad Ganiev</p>
        </footer>
        {modal}
      </body>
    </html>
  );
}
