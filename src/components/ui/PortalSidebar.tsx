"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, FileText, Calendar, Crosshair, MapPin, Menu, X } from "lucide-react";

export function PortalSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button - Fixed to Top Left when sidebar is closed, or just floating */}
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed top-3 left-4 z-50 p-2 bg-white rounded-md shadow-sm border border-slate-200 text-slate-600 hover:text-blue-600 focus:outline-none"
        aria-label="Toggle portal menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-slate-900/50 z-30 transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 border-r bg-white flex flex-col shadow-xl md:shadow-sm z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <div className="flex h-16 items-center justify-between border-b px-6">
          <div className="flex items-center gap-2">
            <img src="/logo/milmabrown.png" alt="Milma Logo" className="h-8 w-auto object-contain" />
            <span className="font-bold text-lg">Service Portal</span>
          </div>
          <button onClick={closeSidebar} className="md:hidden text-slate-500 hover:text-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <Link href="/portal/dashboard" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-700">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
          <div className="pt-4 pb-2">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Services</p>
          </div>
          <Link href="/portal/agency" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-700">
            <FileText className="h-4 w-4" /> Agency Apply
          </Link>
          <Link href="/portal/internship" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-700">
            <Calendar className="h-4 w-4" /> Internship Booking
          </Link>
          <Link href="/portal/recruitment" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-700">
            <Crosshair className="h-4 w-4" /> Recruitment
          </Link>
          <Link href="/portal/visit" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-700">
            <MapPin className="h-4 w-4" /> Dairy Visit
          </Link>
        </nav>
      </aside>
    </>
  );
}
