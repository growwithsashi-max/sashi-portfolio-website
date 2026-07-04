"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Blog", "/blog"], ["Contact", "/contact"]];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#05050a]/80 backdrop-blur-xl">
    <nav className="shell flex h-28 items-center justify-between" aria-label="Main navigation">
      <Link href="/" aria-label="Grow with Sashi home" className="flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300">
        <Image src="/logo.png?v=3" alt="Grow with Sashi — AI Marketing Expert" width={658} height={354} priority unoptimized sizes="(max-width: 640px) 160px, 190px" className="h-auto w-40 object-contain drop-shadow-[0_4px_14px_rgba(255,255,255,.12)] sm:w-[190px]" />
      </Link>
      <div className="hidden items-center gap-7 lg:flex">
        {links.map(([label, href]) => <Link key={href} href={href} className={`text-sm font-bold transition-colors hover:text-white ${path === href || (href !== "/" && path.startsWith(href)) ? "text-white" : "text-[#b4b7c7]"}`}>{label}</Link>)}
      </div>
      <Link href="/contact" className="hidden rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-400 lg:block">Book a Consultation</Link>
      <button className="grid size-11 place-items-center rounded-full border border-white/15 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#080810] p-4 lg:hidden"><div className="shell flex flex-col gap-1">
      {links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="rounded-xl px-4 py-3 text-sm font-bold text-[#c7cad8] hover:bg-white/5 hover:text-white">{label}</Link>)}
      <Link onClick={() => setOpen(false)} href="/contact" className="mt-3 rounded-xl bg-indigo-500 px-4 py-3 text-center text-sm font-bold">Book a Consultation</Link>
    </div></div>}
  </header>;
}
