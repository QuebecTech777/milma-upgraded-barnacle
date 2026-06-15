"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { LayoutDashboard, FileText, Calendar, Crosshair, MapPin, Bell, Home, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { PortalSidebar } from "@/components/ui/PortalSidebar";

export default function PortalLayout({ children }: { children: ReactNode }) {
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <PortalSidebar />
      <main className="md:pl-64 flex-1 flex flex-col min-w-0 transition-all">
        <header className="h-16 border-b px-4 md:px-8 flex items-center justify-between bg-white sticky top-0 z-10 shadow-sm pl-16 md:pl-8">
          <div className="flex-1"></div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center gap-4">
               <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              </button>
              <div className="h-8 w-8 rounded-full bg-slate-200 border flex items-center justify-center text-sm font-semibold">JD</div>
              <button onClick={logout} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" title="Logout">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>
        <div className="p-4 md:p-8 flex-1 max-w-6xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
