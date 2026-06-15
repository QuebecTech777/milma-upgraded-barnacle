"use client";

import { useAuth } from "@/lib/auth-context";
import { Mountain, ShieldCheck, User as UserIcon, Home } from "lucide-react";
import { Role } from "@/lib/types";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="absolute top-8 right-8">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <Home className="h-4 w-4" /> Main Website
          </Link>
        </div>
        <div className="flex justify-center mb-6 mt-12">
          <img src="/logo/milmabrown.png" alt="Milma Logo" className="h-20 w-auto" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Unified Identity Gateway
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Select a role simulator below to test the platform.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:rounded-2xl sm:px-10 border border-slate-200">
          <div className="space-y-6">
            
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">Enterprise Access</h3>
              <div className="space-y-3">
                <button
                  onClick={() => login("SUPER_ADMIN")}
                  className="w-full flex items-center justify-between px-4 py-3 border border-slate-200 shadow-sm text-sm font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex items-center">
                    <ShieldCheck className="w-5 h-5 text-blue-600 mr-3" />
                    <div className="text-left">
                      <span className="block font-bold">Super Admin</span>
                      <span className="block text-xs text-slate-500 font-normal">Full platform visibility & configuration</span>
                    </div>
                  </div>
                  <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>

                <button
                  onClick={() => login("UNIT_ADMIN", "UNIT_1")}
                  className="w-full flex items-center justify-between px-4 py-3 border border-slate-200 shadow-sm text-sm font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex items-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 mr-3" />
                    <div className="text-left">
                      <span className="block font-bold">Unit/Dairy Admin</span>
                      <span className="block text-xs text-slate-500 font-normal">Restricted to Unit 1 applications</span>
                    </div>
                  </div>
                  <span className="text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>

                <button
                  onClick={() => login("DEPT_USER")}
                  className="w-full flex items-center justify-between px-4 py-3 border border-slate-200 shadow-sm text-sm font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex items-center">
                    <ShieldCheck className="w-5 h-5 text-amber-600 mr-3" />
                    <div className="text-left">
                      <span className="block font-bold">Department User</span>
                      <span className="block text-xs text-slate-500 font-normal">Verification and preliminary approvals</span>
                    </div>
                  </div>
                  <span className="text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">Public Access</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => login("CITIZEN")}
                className="w-full flex items-center justify-center px-4 py-4 border border-transparent text-sm font-bold rounded-xl text-white bg-slate-900 hover:bg-slate-800 shadow-md transition-colors"
              >
                <UserIcon className="w-5 h-5 mr-3 opacity-80" />
                Login as User / Citizen
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-xs text-slate-500 pb-8">
        <p>&copy; {new Date().getFullYear()} Milma. All rights reserved.</p>
        <p className="mt-1">Developed by <span className="font-semibold text-slate-700">Quebec Technologies</span></p>
      </div>
    </div>
  );
}
