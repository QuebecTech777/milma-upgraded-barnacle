"use client";

import { useState } from "react";
import { DataTable, StatusBadge } from "@/components/admin/DataTable";
import { DetailDrawer } from "@/components/admin/DetailDrawer";
import { Plus, CheckCircle, FileText, Video } from "lucide-react";

export default function RecruitmentConsole() {
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [isPostingView, setIsPostingView] = useState(false);

  const data = [
    { id: "HR-9921", applicant: "Sarah Jenkins", role: "Quality Analyst", unit: "Unit 1", status: "Submitted" },
    { id: "HR-8832", applicant: "David Chen", role: "Plant Manager", unit: "Unit 2", status: "Shortlisted" },
    { id: "HR-1102", applicant: "Michael Scott", role: "Logistics", unit: "Unit 1", status: "Selected" },
  ];

  const columns = [
    { key: "id", header: "App ID" },
    { key: "applicant", header: "Applicant" },
    { key: "role", header: "Role Applied" },
    { key: "unit", header: "Target Unit" },
    { key: "status", header: "Status", render: (row: any) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-300">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">HR Recruitment</h1>
          <p className="text-sm text-slate-500 mt-1">Manage job postings, verify applicants, and record interviews.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsPostingView(!isPostingView)}
            className="text-slate-700 bg-white border border-slate-200 font-semibold px-4 py-2 rounded-xl shadow-sm hover:bg-slate-50 transition-colors"
          >
            {isPostingView ? "View Applicants" : "Manage Postings"}
          </button>
          <button className="bg-purple-600 text-white font-semibold px-4 py-2 rounded-xl shadow-sm hover:bg-purple-700 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Job Posting
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-white rounded-2xl">
        {isPostingView ? (
          <div className="p-8 border border-slate-200 rounded-2xl shadow-sm h-full flex flex-col items-center justify-start bg-slate-50 border-dashed overflow-y-auto w-full max-w-4xl mx-auto">
             <div className="text-center mb-8">
                <FileText className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900">Publish New Vacancy Notification</h3>
                <p className="text-sm text-slate-500 max-w-md mt-2 mx-auto">Configure qualifications, salary bands, and target unit postings. Live vacancies will be immediately visible on the Applicant Portal.</p>
             </div>
             
             <div className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
               <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Vacancy Published Successfully!"); setIsPostingView(false); }}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Post Name</label>
                     <input required type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. Dairy Technician" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Number of Vacancies</label>
                     <input required type="number" min="1" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. 5" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Unit / Dairy</label>
                     <select required className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none appearance-none">
                       <option value="">Select Target Unit</option>
                       <option value="trivandrum">Trivandrum Dairy</option>
                       <option value="ernakulam">Ernakulam Dairy</option>
                       <option value="malabar">Malabar Dairy</option>
                     </select>
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Duration of Appointment</label>
                     <input required type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. 6 Months / 1 Year" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Remuneration (₹)</label>
                     <input required type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. ₹20,000 / month" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Last Date of Application</label>
                     <input required type="date" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none text-slate-600" />
                   </div>
                 </div>
                 <div className="space-y-2 mt-6">
                   <label className="text-sm font-bold text-slate-700">Educational Qualification Criteria</label>
                   <textarea required rows={3} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 outline-none resize-none" placeholder="List required degrees, certifications, and experience here..."></textarea>
                 </div>
                 <div className="pt-4 flex justify-end">
                   <button type="submit" className="px-6 py-2.5 bg-purple-600 text-white font-bold rounded-xl shadow-md hover:bg-purple-700 transition">
                     Publish Notification
                   </button>
                 </div>
               </form>
             </div>
          </div>
        ) : (
          <DataTable 
            columns={columns} 
            data={data} 
            searchPlaceholder="Search candidates..."
            onRowClick={(row) => setSelectedApp(row)}
          />
        )}
      </div>

      <DetailDrawer 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)}
        title="Candidate Profile"
        subtitle={`Applicant ID: ${selectedApp?.id}`}
        actions={
          <>
            <button onClick={() => alert("Marked Shortlisted!")} className="flex items-center gap-2 px-5 py-2 rounded-xl text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 font-bold transition">
              Shortlist
            </button>
            <button onClick={() => {
              alert("Appointment Letter Generated!");
              setSelectedApp(null);
            }} className="flex items-center gap-2 px-5 py-2 rounded-xl text-white bg-purple-600 hover:bg-purple-700 font-bold shadow-md transition">
              <CheckCircle className="w-4 h-4" /> Select & Generate Letter
            </button>
          </>
        }
      >
        {selectedApp && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Applicant Name</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.applicant}</p>
                  <p className="text-sm font-medium text-slate-700">+91 9876543210</p>
                  <p className="text-sm text-slate-500">applicant@example.com</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Status</p>
                  <StatusBadge status={selectedApp.status} />
                  <p className="text-sm font-medium text-slate-700 mt-2">{selectedApp.id}</p>
               </div>
               <div className="mt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Role & Unit</p>
                  <p className="text-base font-semibold text-slate-900">{selectedApp.role}</p>
                   <p className="text-sm text-slate-600">{selectedApp.unit}</p>
               </div>
               <div className="mt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-base font-semibold text-slate-900">Trivandrum, Kerala</p>
               </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 border-b pb-2">Educational Qualification</h3>
                <p className="text-sm text-slate-600 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  B.Tech in Mechanical Engineering (2020) with 85% aggregate.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 border-b pb-2">Experience Details</h3>
                <p className="text-sm text-slate-600 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  4 years of experience as Plant Operations Manager at XYZ Dairies. Handled logistics and quality control.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-bold text-slate-900 border-b pb-2">Uploaded Documents</h3>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-white shadow-sm">
                 <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-sm">Resume_And_Certificates.pdf</span>
                    <span className="text-xs text-slate-500">Uploaded Mar 10, 2026</span>
                 </div>
                 <button className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition">View</button>
              </div>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-white shadow-sm">
                 <div className="flex flex-col">
                    <span className="font-bold text-slate-900 text-sm">ID_Proof_Aadhaar.pdf</span>
                    <span className="text-xs text-slate-500">Uploaded Mar 10, 2026</span>
                 </div>
                 <button className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition">View</button>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Video className="w-4 h-4 text-purple-500" /> Interview Details Tracking
              </h3>
              <textarea 
                className="w-full h-32 p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none shadow-sm"
                placeholder="Log interview feedback, technical scoring, and final HR notes here..."
              />
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
