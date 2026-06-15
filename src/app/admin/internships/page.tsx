"use client";

import { useState } from "react";
import { DataTable, StatusBadge } from "@/components/admin/DataTable";
import { Calendar, Settings2, CheckCircle, Upload } from "lucide-react";
import { DetailDrawer } from "@/components/admin/DetailDrawer";
import { SlotConfigModal } from "@/components/admin/SlotConfigModal";

export default function InternshipConsole() {
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const data = [
    { id: "INT-3301", name: "Tom Holland", department: "Quality Control", date: "April 1, 2026", status: "Pending" },
    { id: "INT-4429", name: "Zendaya Coleman", department: "HR", date: "April 5, 2026", status: "Approved" },
  ];

  const columns = [
    { key: "id", header: "Token ID" },
    { key: "name", header: "Student Name" },
    { key: "department", header: "Department" },
    { key: "date", header: "Requested Start" },
    { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-300">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Internship Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage departmental capacity, block dates, and approve requests.</p>
        </div>
        <button onClick={() => setIsConfigOpen(true)} className="bg-slate-900 text-white font-semibold px-4 py-2 rounded-xl shadow-sm hover:bg-slate-800 transition-colors flex items-center gap-2">
          <Settings2 className="w-4 h-4" /> Configure Slots
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        <SlotConfigModal isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} title="Internship Configuration" type="internship" />
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 h-fit">
          <div className="flex items-center gap-2 mb-4 border-b pb-3 border-slate-100">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900">April 2026</h3>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
            {['S','M','T','W','T','F','S'].map((d, i) => <div key={i}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {/* Mock Calendar Grid */}
            {Array.from({length: 30}).map((_, i) => (
              <div key={i} className={`p-1.5 rounded-lg cursor-pointer transition ${i===0 || i===4 ? 'bg-emerald-100 text-emerald-700 font-bold ring-1 ring-emerald-300' : i===10 || i===11 ? 'bg-slate-100 text-slate-300 line-through' : 'hover:bg-slate-100'}`}>
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 text-xs text-slate-500">
             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-100 ring-1 ring-emerald-300 rounded-sm"></div> Active Bookings</div>
             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-100 rounded-sm"></div> Blocked Dates</div>
          </div>
        </div>

        <div className="lg:col-span-3 h-full pb-6">
          <DataTable 
            columns={columns} 
            data={data} 
            searchPlaceholder="Search tokens or students..."
            onRowClick={(row) => setSelectedApp(row)}
          />
        </div>
      </div>

      <DetailDrawer 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)}
        title="Internship Request"
        subtitle={`Token: ${selectedApp?.id}`}
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 font-bold transition">
              Reject
            </button>
            <button onClick={() => {
              alert("Application Approved!");
              setSelectedApp(null);
            }} className="flex items-center gap-2 px-5 py-2 rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 font-bold shadow-md transition">
              <CheckCircle className="w-4 h-4" /> Approve Placement
            </button>
          </>
        }
      >
        {selectedApp && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Student / Contact</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.name}</p>
                  <p className="text-sm font-medium text-slate-700">+91 9876543210</p>
                  <p className="text-sm text-slate-500">student@university.edu</p>
               </div>
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Target Department</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.department}</p>
                  <p className="text-sm font-medium text-slate-700">Trivandrum Dairy Unit</p>
               </div>
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Institution Info</p>
                  <p className="text-sm font-semibold text-slate-900">University of Example</p>
                  <p className="text-sm text-slate-600">B.Tech, 6th Semester</p>
               </div>
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
                   <p className="text-sm font-semibold text-slate-900">April 1 - April 30, 2026</p>
                   <p className="text-sm text-slate-600">30 Days</p>
               </div>
            </div>

            <div className="border border-slate-200 border-dashed rounded-2xl p-6 bg-slate-50 flex items-center justify-between">
               <div>
                 <h4 className="font-bold text-slate-900 text-sm">Action: Joining Instructions</h4>
                 <p className="text-xs text-slate-500 mt-1">Provide PDFs detailing rules and logistics.</p>
               </div>
               <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-emerald-600 hover:bg-emerald-50 transition shadow-sm">
                 <Upload className="w-4 h-4" /> Add File
               </button>
            </div>
            
            <p className="text-sm text-slate-500 italic bg-amber-50 p-4 rounded-xl border border-amber-100 text-amber-700">
               <strong>Note:</strong> Approving this will immediately deduct 1 slot from the daily capacity limit.
            </p>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
