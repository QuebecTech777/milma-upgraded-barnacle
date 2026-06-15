"use client";

import { useState } from "react";
import { DataTable, StatusBadge } from "@/components/admin/DataTable";
import { DetailDrawer } from "@/components/admin/DetailDrawer";
import { CheckCircle, SlidersHorizontal } from "lucide-react";
import { SlotConfigModal } from "@/components/admin/SlotConfigModal";

export default function VisitsConsole() {
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const data = [
    { id: "VST-992", group: "St. Xavier's School", date: "April 10, 2026", visitors: 45, status: "Pending" },
    { id: "VST-104", group: "Local Farmers Union", date: "April 11, 2026", visitors: 20, status: "Approved" },
    { id: "VST-661", group: "City College", date: "April 12, 2026", visitors: 80, status: "Rejected" },
  ];

  const columns = [
    { key: "id", header: "Req ID" },
    { key: "group", header: "Group/Institution" },
    { key: "visitors", header: "Count" },
    { key: "date", header: "Target Date" },
    { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-300">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dairy Visit Management</h1>
          <p className="text-sm text-slate-500 mt-1">Review educational tours, limit crowding, and approve plant visits.</p>
        </div>
        <button onClick={() => setIsConfigOpen(true)} className="bg-amber-500 text-white font-semibold px-4 py-2 rounded-xl shadow-sm hover:bg-amber-600 transition-colors flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" /> Capacity Limits
        </button>
      </div>

      <SlotConfigModal isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} title="Dairy Visit Limits Config" type="visit" />

      <div className="flex-1 min-h-0">
        <DataTable 
          columns={columns} 
          data={data} 
          searchPlaceholder="Search schools or IDs..."
          onRowClick={(row) => setSelectedApp(row)}
        />
      </div>

      <DetailDrawer 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)}
        title="Visit Request Review"
        subtitle={`Tracking ID: ${selectedApp?.id}`}
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 font-bold transition">
              Reject
            </button>
            <button onClick={() => {
              alert("Visit Confirmation Sent!");
              setSelectedApp(null);
            }} className="flex items-center gap-2 px-5 py-2 rounded-xl text-white bg-amber-500 hover:bg-amber-600 font-bold shadow-md transition">
              <CheckCircle className="w-4 h-4" /> Approve Visit
            </button>
          </>
        }
      >
        {selectedApp && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Institution / Applicant</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.group}</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Status</p>
                  <StatusBadge status={selectedApp.status} />
               </div>
               <div className="mt-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Contact Info</p>
                  <p className="text-sm font-semibold text-slate-900">John Doe (Coordinator)</p>
                  <p className="text-sm text-slate-600">+91 9876543210</p>
                  <p className="text-sm text-slate-600">contact@example.com</p>
               </div>
               <div className="mt-4 border-l pl-4 border-slate-200">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Target Date</p>
                  <p className="text-base font-semibold text-amber-600">{selectedApp.date}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-2">10:00 AM</p>
               </div>
               <div className="mt-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Visitor Count & Type</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.visitors} <span className="text-slate-400 text-sm pl-1">(Max 100)</span></p>
                  <p className="text-sm text-slate-600">Category: School</p>
               </div>
               <div className="mt-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location / Purpose</p>
                  <p className="text-sm text-slate-600">Trivandrum, Kerala</p>
                  <p className="text-sm font-medium text-slate-900 mt-1 italic">"Educational Visit"</p>
               </div>
            </div>

            <div className="p-5 border border-amber-200 bg-amber-50 rounded-xl relative shadow-sm">
                <h3 className="font-bold text-amber-900 text-sm mb-2">Conflict Engine check</h3>
                <p className="text-xs text-amber-700 leading-relaxed mb-3">
                  Approving this {selectedApp.visitors} person cohort will consume {Math.round((selectedApp.visitors / 150) * 100)}% of the daily capacity for Plant 1. Currently, no other conflicting reservations exist for {selectedApp.date}.
                </p>
                <div className="h-2 w-full bg-amber-200 rounded-full overflow-hidden">
                   <div className="h-full bg-amber-500 rounded-full" style={{width: `${Math.round((selectedApp.visitors / 150) * 100)}%`}}></div>
                </div>
            </div>
            
            <div className="mt-6 border-t border-slate-100 pt-6">
              <label className="text-sm font-bold text-slate-900 mb-2 block">Special Permissions & Guidance Docs</label>
              <p className="text-sm text-slate-500 mb-4">You can optionally attach custom waiver forms or plant hazard maps to the confirmation email.</p>
              <div className="w-full flex justify-center py-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition">
                 <span className="text-sm font-semibold text-amber-600">Attach Document</span>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
