"use client";

import { useState } from "react";
import { Crosshair, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FileUpload } from "@/components/FileUpload";

export default function RecruitmentApplicationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [idFile, setIdFile] = useState<File | null>(null);

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string>("");

  const vacancies = [
    { id: "v1", title: "Dairy Technician (Contract)", location: "Trivandrum Dairy", slots: 12, req: "Diploma in Mech/Elec" },
    { id: "v2", title: "Quality Analyst (Temp)", location: "Kollam Dairy", slots: 4, req: "B.Sc Dairy Science" },
    { id: "v3", title: "Data Entry Operator", location: "Ernakulam Dairy", slots: 8, req: "Any Degree + Typing" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setToken(`HR-${Math.floor(10000 + Math.random() * 90000)}`);
    }, 1500);
  };

  if (token) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-10 animate-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-purple-500"></div>
          <div className="h-20 w-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Application Received!</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Your application for the temporary/contract position has been securely uploaded to our HR system. Keep the token below to track your evaluation.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 inline-block min-w-[300px]">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Applicant Token</p>
            <p className="text-3xl font-mono font-bold text-purple-600 tracking-tight">{token}</p>
          </div>
          <div>
            <Link href="/portal/dashboard" className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition shadow-md">
              Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center shadow-sm">
            <Crosshair className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Temporary Appointments</h1>
            <p className="text-slate-500 text-lg">Apply for open temporary/contract positions.</p>
          </div>
        </div>
        {selectedRole && (
          <button onClick={() => setSelectedRole(null)} className="px-4 py-2 text-sm font-semibold text-purple-600 bg-purple-50 rounded-xl hover:bg-purple-100 transition">
            Back to Vacancies
          </button>
        )}
      </div>

      {!selectedRole ? (
        <div className="space-y-4 animate-in fade-in duration-300">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Current Vacancies</h2>
          {vacancies.map((v) => (
             <div key={v.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition">
                <div>
                   <h3 className="text-lg font-bold text-slate-900">{v.title}</h3>
                   <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                      <span className="font-semibold text-slate-700">{v.location}</span>
                      <span>•</span>
                      <span>{v.slots} Openings</span>
                      <span>•</span>
                      <span>{v.req}</span>
                   </div>
                </div>
                <button onClick={() => {
                   setSelectedRole(v.title);
                   setSelectedUnit(v.location);
                }} className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-sm whitespace-nowrap">
                   Apply Now
                </button>
             </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 animate-in slide-in-from-bottom-4 duration-300">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Vacancy Selection */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">1. Selected Position</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Preferred Post</label>
                  <div className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-bold text-slate-900 shadow-sm">
                    {selectedRole}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Preferred Unit / Dairy</label>
                  <div className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 shadow-sm">
                    {selectedUnit}
                  </div>
                </div>
              </div>
            </div>

          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">2. Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Full Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">Email ID</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Address</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900" placeholder="House Name, Street" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">District</label>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900 appearance-none">
                  <option value="">Select district...</option>
                  <option value="Trivandrum">Trivandrum</option>
                  <option value="Kollam">Kollam</option>
                  <option value="Ernakulam">Ernakulam</option>
                </select>
              </div>
            </div>
          </div>

          {/* Academic & Experience */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">3. Qualifications & Experience</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Educational Qualification Details</label>
                <textarea required rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900 resize-none" placeholder="E.g., B.Sc. Dairy Science (2025) from University XYZ..."></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Experience Details (if any)</label>
                <textarea rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium text-slate-900 resize-none" placeholder="E.g., 2 years as Quality Intern at ABC farm..."></textarea>
              </div>
            </div>
          </div>

          {/* Document Uploads */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">4. Document Uploads</h3>
            <div className="space-y-4">
              <FileUpload 
                label="Upload ID Proof (Aadhaar/Voter ID)" 
                accept=".pdf,.jpg,.png"
                onFileSelect={setIdFile} 
              />
              <FileUpload 
                label="Upload Resume & Certificates (Merged PDF)" 
                accept=".pdf"
                onFileSelect={setResumeFile} 
              />
              <FileUpload 
                label="Upload Passport Size Photo" 
                accept=".jpg,.jpeg,.png"
                onFileSelect={setPhotoFile} 
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              disabled={isSubmitting || !resumeFile || !photoFile || !idFile}
              type="submit"
              className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Uploading Application..." : "Submit Application"}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </form>
      </div>
      )}
    </div>
  );
}
