"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="lg:hidden flex items-center">
      <button
        onClick={toggleMenu}
        className="p-2 text-slate-600 hover:text-blue-600 focus:outline-none"
        aria-label="Toggle mobile menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-slate-200 shadow-xl py-4 px-6 flex flex-col space-y-4 rounded-b-xl z-50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
            />
          </div>
          <nav className="flex flex-col space-y-3 pt-2 text-sm font-bold text-slate-700">
            <Link href="/about" onClick={closeMenu} className="hover:text-blue-600 transition-colors">About Us</Link>
            <Link href="/products" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Products</Link>
            <Link href="/services" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Services</Link>
            <Link href="/news" onClick={closeMenu} className="hover:text-blue-600 transition-colors">News</Link>
            <Link href="/tenders" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Tenders</Link>
            <Link href="/gallery" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Gallery</Link>
            <Link href="/contact" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Contact</Link>
            <Link href="/feedback" onClick={closeMenu} className="hover:text-blue-600 transition-colors">Feedback</Link>
          </nav>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <Link href="/portal/dashboard" onClick={closeMenu} className="w-full text-center px-4 py-2 text-sm font-bold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
              Service Portal
            </Link>
            <Link href="/admin/dashboard" onClick={closeMenu} className="w-full text-center px-4 py-2 text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-md">
              Admin Area
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
