"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { Users, FileText, Settings, Database, Activity, MapPin, LogOut, MessageSquare } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { AdminSidebar } from "@/components/ui/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <AdminSidebar />
      <main className="md:pl-64 flex-1 flex flex-col min-w-0 transition-all">
        <header className="h-16 border-b border-slate-200 px-4 md:px-8 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0 z-10 pl-16 md:pl-8">
          <div className="flex-1 flex gap-2 items-center">
            <h2 className="text-sm font-medium text-slate-500">Admin Control Panel</h2>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">{user?.role}</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/portal/dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-1.5 rounded-full">
              Go to Service Portal
            </Link>
            <div className="text-sm font-medium text-slate-700">{user?.name}</div>
            <button onClick={logout} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" title="Logout">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>
        <div className="p-4 md:p-8 flex-1 w-full max-w-[1400px] mx-auto overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
