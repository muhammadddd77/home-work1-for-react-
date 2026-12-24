"use client";

import { links } from "@/lib/links";
import LanguageSwitcher from "@/i18n/LanguageSwitcher";
import T from "@/i18n/T";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <Link href="/" onClick={close} className="font-display text-2xl font-black">
        MG<span className="text-accent">.</span>
      </Link>

      <nav className={`menu ${open ? "flex" : "hidden md:flex"}`}>
        {links.slice(0, -1).map((link) => (
          <Link key={link.href} href={link.href} onClick={close} className={pathname === link.href ? "text-accent" : "text-soft hover:text-paper"}>
            <T>{link.label}</T>
          </Link>
        ))}
        <Link href="/contact" onClick={close} className="text-accent md:hidden">
          <T>Contact</T>
        </Link>
      </nav>

      <div className="flex items-center gap-3">
        <LanguageSwitcher />

        <button onClick={toggle} className="tag md:hidden">
          <T>{open ? "Close" : "Menu"}</T>
        </button>

        <Link href="/contact" className="btn-accent hidden px-5 py-2 text-sm md:block">
          <T>Contact</T>
        </Link>
      </div>
    </header>
  );
};

export default Header;
