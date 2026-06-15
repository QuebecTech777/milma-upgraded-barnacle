"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, FileText, Settings, Database, Activity, MapPin, MessageSquare, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export function AdminSidebar() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed top-3 left-4 z-50 p-2 bg-white rounded-md shadow-sm border border-slate-200 text-slate-600 hover:text-blue-600 focus:outline-none"
        aria-label="Toggle admin menu"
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
        fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col shadow-xl z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6">
          <div className="flex items-center gap-2">
            <img src="/logo/milmabrown.png" alt="Milma Logo" className="h-8 w-auto object-contain" />
            <span className="font-bold text-lg tracking-tight">Admin System</span>
          </div>
          <button onClick={closeSidebar} className="md:hidden text-slate-500 hover:text-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="pt-2 pb-2">
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Overview</p>
          </div>
          <Link href="/admin/dashboard" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <Activity className="h-4 w-4" /> KPI Dashboard
          </Link>
          
          <div className="pt-4 pb-2">
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Service Consoles</p>
          </div>
          <Link href="/admin/applications" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <FileText className="h-4 w-4" /> Agency Applications
          </Link>
          <Link href="/admin/internships" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <Users className="h-4 w-4" /> Internships
          </Link>
          <Link href="/admin/recruitment" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <Database className="h-4 w-4" /> HR Recruitment
          </Link>
          <Link href="/admin/visits" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <MapPin className="h-4 w-4" /> Dairy Visits
          </Link>
          <Link href="/admin/feedback" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
            <MessageSquare className="h-4 w-4" /> Grievances
          </Link>

          {user?.role === "SUPER_ADMIN" && (
            <>
              <div className="pt-4 pb-2">
                <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">System</p>
              </div>
              <Link href="/admin/cms" onClick={closeSidebar} className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 text-slate-600">
                <Settings className="h-4 w-4" /> CMS & Settings
              </Link>
            </>
          )}
        </nav>
      </aside>
    </>
  );
}
