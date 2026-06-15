"use client";

import { useState } from "react";
import { DataTable, StatusBadge } from "@/components/admin/DataTable";
import { DetailDrawer } from "@/components/admin/DetailDrawer";
import { Upload, CheckCircle, XCircle } from "lucide-react";

export default function AgencyApplicationsConsole() {
  const [selectedApp, setSelectedApp] = useState<any>(null);

  const data = [
    { id: "AGN-1049-2026", applicant: "Jane Smith", district: "North Zone", date: "Mar 22, 2026", status: "Under Review" },
    { id: "AGN-8832-2026", applicant: "Rahul Kumar", district: "Central Zone", date: "Mar 20, 2026", status: "Verified" },
    { id: "AGN-1102-2026", applicant: "Alice Cooper", district: "South Zone", date: "Mar 15, 2026", status: "Approved" },
  ];

  const columns = [
    { key: "id", header: "Application ID" },
    { key: "applicant", header: "Applicant" },
    { key: "district", header: "District" },
    { key: "date", header: "Submitted Date" },
    { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-300">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Agency Applications</h1>
          <p className="text-sm text-slate-500 mt-1">Review, verify, and generate sanction orders for distributors.</p>
        </div>
        <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-xl shadow-sm hover:bg-blue-700 transition-colors">
          Export CSV
        </button>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          columns={columns} 
          data={data} 
          searchPlaceholder="Search by ID or applicant..."
          onRowClick={(row) => setSelectedApp(row)}
        />
      </div>

      <DetailDrawer 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)}
        title="Application Review"
        subtitle={`Agency Context: ${selectedApp?.id}`}
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 font-bold transition">
              <XCircle className="w-4 h-4" /> Reject
            </button>
            <button onClick={() => {
              alert("Sanction Order Generated!");
              setSelectedApp(null);
            }} className="flex items-center gap-2 px-5 py-2 rounded-xl text-white bg-blue-600 hover:bg-blue-700 font-bold shadow-md transition">
              <CheckCircle className="w-4 h-4" /> Approve & Generate Sanction Order
            </button>
          </>
        }
      >
        {selectedApp && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Applicant Name</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.applicant}</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Status</p>
                  <StatusBadge status={selectedApp.status} />
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Contact Info</p>
                  <p className="text-sm font-semibold text-slate-900">{selectedApp.phone || "+91 9876543210"}</p>
                  <p className="text-sm text-slate-600">{selectedApp.email || "applicant@example.com"}</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Payment Status</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {selectedApp.paymentStatus || "PAID"}
                  </span>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Target District</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.district}</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Submission Date</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.date}</p>
               </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 border-b pb-2">Location / Address</h3>
                <p className="text-sm text-slate-600 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  {selectedApp.address || "123 Dairy Lane, Sector 7 Commercial District."}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 border-b pb-2">Nearby Milma Outlet</h3>
                <p className="text-sm text-slate-600 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  {selectedApp.nearbyOutletDetails || "Sector 7 Main Outlet (2 km away)"}
                </p>
              </div>
            </div>

            <div className="border border-slate-200 border-dashed rounded-2xl p-6 bg-slate-50 flex items-center justify-between">
               <div>
                 <h4 className="font-bold text-slate-900 text-sm">Verification Report</h4>
                 <p className="text-xs text-slate-500 mt-1">Required before issuing final sanction.</p>
               </div>
               <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-blue-600 hover:bg-blue-50 transition shadow-sm">
                 <Upload className="w-4 h-4" /> Upload PDF
               </button>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-900 mb-2 block">Admin Remarks</label>
              <textarea 
                className="w-full h-24 p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none shadow-sm"
                placeholder="Enter remarks for the applicant's timeline..."
              />
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
