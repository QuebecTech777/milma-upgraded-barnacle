"use client";

import { useState } from "react";
import { FileText, Clock, CheckCircle2 } from "lucide-react";
import { TimelineModal } from "@/components/TimelineModal";
import Link from "next/link";

export default function PortalDashboard() {
  const [selectedApp, setSelectedApp] = useState<{id: string, type: string} | null>(null);

  const apps = [
    { id: "APP-4921", type: "Agency Dealership", date: "Today", status: "Under Review", icon: Clock, color: "text-amber-500", bg: "bg-amber-50" },
    { id: "INT-8832", type: "Summer Internship Request", date: "Mar 18, 2026", status: "Approved", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { id: "VST-1104", type: "Dairy Plant Visit", date: "Feb 24, 2026", status: "Completed", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
  ];

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome Back, Citizen</h1>
          <p className="text-slate-500">Here is the status of your recent applications and requests.</p>
        </div>
        <div>
          <Link href="/portal/agency" className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md hover:bg-blue-500 transition-colors">
            + New Request
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Total Applications</p>
            <h3 className="text-3xl font-extrabold text-slate-900">3</h3>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileText className="h-7 w-7" />
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">In Progress</p>
            <h3 className="text-3xl font-extrabold text-amber-500">2</h3>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <Clock className="h-7 w-7" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Approved</p>
            <h3 className="text-3xl font-extrabold text-emerald-500">1</h3>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="h-7 w-7" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="px-8 py-6 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900">Application History</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {apps.map((item, i) => (
            <div key={i} className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-5">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${item.bg} ${item.color} shadow-sm group-hover:scale-105 transition-transform`}>
                   <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.type} <span className="text-xs font-semibold text-slate-400 ml-2">({item.id})</span></h4>
                  <p className="text-sm font-medium text-slate-500 mt-1">Submitted on {item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-4 py-1.5 text-xs font-bold rounded-full ${item.bg} ${item.color} ring-1 ring-inset ring-${item.color.split('-')[1]}-200`}>
                  {item.status}
                </span>
                <button 
                  onClick={() => setSelectedApp(item)} 
                  className="text-sm font-bold text-blue-600 hover:text-blue-800 transition bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
                >
                  Track Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <TimelineModal 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)}
        applicationId={selectedApp?.id || ""}
        type={selectedApp?.type || ""}
      />
    </div>
  );
}
