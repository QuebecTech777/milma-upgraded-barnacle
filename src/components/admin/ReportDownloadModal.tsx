"use client";

import { X, Download, FileSpreadsheet, Calendar } from "lucide-react";

interface ReportDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReportDownloadModal({ isOpen, onClose }: ReportDownloadModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    alert("Report Generated & Downloaded Successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Export System Report</h3>
            <p className="text-sm text-slate-500">Configure parameters for data export</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-8 space-y-5 bg-slate-50">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Report Module Focus</label>
            <select className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white font-medium">
              <option>All Modules Overview</option>
              <option>Agency Dealership Applications</option>
              <option>Student Internships</option>
              <option>Dairy Visits</option>
              <option>HR Recruitment</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Date Range</label>
            <div className="flex items-center gap-3">
               <div className="relative flex-1">
                 <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                 <input type="date" className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-slate-600 text-sm" />
               </div>
               <span className="text-slate-400 font-medium">to</span>
               <div className="relative flex-1">
                 <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                 <input type="date" className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-slate-600 text-sm" />
               </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Filter By Target Unit</label>
            <select className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white text-slate-600 text-sm">
              <option>All Milma Dairies & Units</option>
              <option>Trivandrum Regional Plant</option>
              <option>Ernakulam Regional Plant</option>
              <option>Malabar Regional Plant</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Filter By Status</label>
            <select className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white text-slate-600 text-sm">
              <option>All Statuses</option>
              <option>Pending / Under Review</option>
              <option>Approved / Selected</option>
              <option>Rejected / Cancelled</option>
            </select>
          </div>
        </div>
        
        <div className="bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-3">
          <button onClick={handleDownload} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 text-sm rounded-xl shadow-md transition">
            <FileSpreadsheet className="w-4 h-4" /> Download CSV Export
          </button>
          <button onClick={handleDownload} className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 text-sm rounded-xl shadow-md transition">
            <Download className="w-4 h-4" /> Download PDF Report
          </button>
        </div>
      </div>
    </div>
  );
}
