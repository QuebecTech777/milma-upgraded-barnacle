"use client"
import { useState } from "react";
import { Search, Filter, MoreHorizontal, Check, X, FileText, ChevronDown, Download, AlertCircle } from "lucide-react";

export default function ApplicationsManagementPage() {
  const [selectedApp, setSelectedApp] = useState<number | null>(null);

  return (
    <div className="w-full relative min-h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-100 mb-2 tracking-tight">Agency Applications</h1>
          <p className="text-slate-400 font-medium">Review and manage authorized distributor applications.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4 group-focus-within:text-blue-500 transition-colors" />
            <input type="text" placeholder="Search by ID or Name..." className="bg-slate-900 border-slate-700/80 border text-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-72 shadow-inner" />
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 px-4 py-2.5 rounded-xl transition-colors shadow-sm flex items-center gap-2 font-medium text-sm">
            <Filter className="h-4 w-4" /> Filters <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-md ml-1 font-bold">2</span>
          </button>
          <button className="bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 px-4 py-2.5 rounded-xl transition-colors shadow-sm flex items-center gap-2 font-medium text-sm">
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[900px]">
            <thead className="bg-slate-900 border-b border-slate-700/80 sticky top-0">
              <tr>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase">App ID</th>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase">Applicant Name</th>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase">Location & Zone</th>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase">Submitted</th>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase">Status</th>
                <th className="px-6 py-5 text-xs font-bold tracking-widest text-slate-400/80 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <tr key={i} onClick={() => setSelectedApp(i)} className="hover:bg-slate-800/60 transition-colors cursor-pointer group">
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm font-bold text-blue-400 group-hover:text-blue-300 transition-colors">AGC-260{i}</span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="text-sm font-semibold text-slate-200">Rahul Enterprises {i}</div>
                    <div className="text-xs text-slate-500 mt-1">Retail Distribution</div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="text-sm text-slate-300">District {i}, State</div>
                    <div className="text-xs text-slate-500 mt-1">North Zone</div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="text-sm text-slate-300">Mar {10 + i}, 2026</div>
                    <div className="text-xs text-slate-500 mt-1">14:30 HRS</div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    {i === 1 ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold rounded-full shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span> Approved
                      </span>
                    ) : i === 2 ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold rounded-full">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400"></span> Rejected
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold rounded-full shadow-[0_0_15px_-3px_rgba(245,158,11,0.2)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span> Pending Review
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-right">
                    <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-700/80 rounded-lg transition-colors border border-transparent hover:border-slate-600/50">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer overlay */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={() => setSelectedApp(null)}></div>
          <div className="relative w-full max-w-xl h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 ease-out">
            <div className="px-8 py-6 border-b border-slate-800 flex items-center justify-between bg-slate-900">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-3">
                  Application Details
                  <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-sm font-mono">#AGC-260{selectedApp}</span>
                </h2>
              </div>
              <button onClick={() => setSelectedApp(null)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-gradient-to-b from-slate-900 to-slate-950/50">

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-500"></div> Applicant Information
                </h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <p className="text-slate-500 text-sm mb-1 font-medium">Full Name</p>
                    <p className="text-slate-200 font-bold">Rahul Enterprises {selectedApp}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1 font-medium">Contact Phone</p>
                    <p className="text-slate-200 font-bold">+91 98765 0000{selectedApp}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1 font-medium">Email Address</p>
                    <p className="text-slate-200 font-bold">rahul{selectedApp}@example.com</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1 font-medium">Tax ID / GST</p>
                    <p className="text-slate-200 font-mono text-sm">29ABCDE1234F1Z{selectedApp}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-slate-500 text-sm mb-1 font-medium">Proposed Location</p>
                    <p className="text-slate-200 font-medium">Shop {selectedApp}, Commercial Complex, District {selectedApp}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-purple-500"></div> KYC & Documents
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 hover:border-blue-500/50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl group-hover:scale-110 transition-transform">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-200 block mb-0.5">Identity_Proof.pdf</span>
                        <span className="text-xs text-slate-500">Aadhaar Card • 2.4 MB</span>
                      </div>
                    </div>
                    <button className="text-sm font-semibold text-blue-400 hover:text-blue-300">View</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 hover:border-blue-500/50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl group-hover:scale-110 transition-transform">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-200 block mb-0.5">Financial_Statement_FY25.pdf</span>
                        <span className="text-xs text-slate-500">Bank Statement • 1.1 MB</span>
                      </div>
                    </div>
                    <button className="text-sm font-semibold text-blue-400 hover:text-blue-300">View</button>
                  </div>
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 flex items-start gap-4">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-500 text-sm mb-1">Due Diligence Pending</h4>
                  <p className="text-xs text-amber-400/80">Physical verification of the location has not been completed by the field tech yet.</p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-800 bg-slate-900 flex gap-4">
              <button className="flex-1 py-3.5 bg-slate-800 hover:bg-rose-600 border border-slate-700 hover:border-rose-500 text-slate-300 hover:text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
                <X className="h-4 w-4" /> Reject
              </button>
              <button className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] transition-all">
                <Check className="h-4 w-4" /> Approve Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
