"use client";

import { useState } from "react";
import { Fraunces } from "next/font/google";

const heading = Fraunces({ subsets: ["latin"] });

const whatsappLink = "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20to%20book%20a%20session";
const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "My work" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-3 z-50 mx-auto w-[94%] max-w-6xl rounded-3xl border border-white/10 bg-black/50 px-4 py-3 text-[#F5F5F5] shadow-xl shadow-black/30 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <span className={`${heading.className} text-lg`}>Anand Mishra</span>
        <div className="hidden gap-8 text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-amber-300">{l.label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hidden md:block rounded-full relative overflow-hidden before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-black/10 before:content-[''] before:transition-all before:duration-700 hover:before:left-[130%] transition duration-300 hover:-translate-y-1 active:scale-95 bg-gradient-to-r from-amber-300 to-amber-500 px-4 py-2 text-sm font-semibold text-[#050505]">
            Book a session
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 md:hidden">
            <span className={`h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-3 flex flex-col border-t border-white/10 pt-2 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2">{l.label}</a>
          ))}
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 py-3 text-center font-semibold text-[#050505]">
            Book a session
          </a>
        </div>
      )}
    </nav>
  );
}