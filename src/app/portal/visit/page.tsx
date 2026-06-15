"use client";

import { useState } from "react";
import { MapPin, CheckCircle2, ArrowRight, Users } from "lucide-react";
import Link from "next/link";
import { FileUpload } from "@/components/FileUpload";

export default function DairyVisitApplicationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setToken(`VST-${Math.floor(1000 + Math.random() * 9000)}-PLANT`);
    }, 1500);
  };

  if (token) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-10 animate-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>
          <div className="h-20 w-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Visit Requested!</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Your dairy visit request has been successfully submitted. Keep this booking token to verify your slot status.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 inline-block min-w-[300px]">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Your Booking Token</p>
            <p className="text-3xl font-mono font-bold text-amber-600 tracking-tight">{token}</p>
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
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shadow-sm">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dairy Plant Visit</h1>
            <p className="text-slate-500 text-lg">Schedule an educational or official tour to our facilities.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Group & Core Details */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">1. Group Details</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Category</label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {['School', 'College', 'Officials', 'Public'].map(type => (
                    <label key={type} className="cursor-pointer">
                      <input type="radio" name="groupType" className="peer sr-only" required />
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-medium text-slate-600 peer-checked:border-amber-500 peer-checked:bg-amber-50 peer-checked:text-amber-700 hover:bg-slate-100 transition-colors">
                        {type}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Applicant / Institution Name</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="e.g. St. Xavier's School" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Number of Visitors</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                    <input required type="number" min="1" max="100" className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="Max 100" />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700">Purpose of Visit</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="Educational tour, official inspection, etc." />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">2. Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Contact Person Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">Email ID</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="contact@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Address</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" placeholder="Institution/Home address" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">District</label>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900 appearance-none">
                  <option value="">Select district...</option>
                  <option value="Trivandrum">Trivandrum</option>
                  <option value="Kollam">Kollam</option>
                  <option value="Ernakulam">Ernakulam</option>
                </select>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">3. Scheduling</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Preferred Dairy / Unit</label>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900 appearance-none">
                  <option value="">Select facility...</option>
                  <option value="TRP">Trivandrum Dairy Plant</option>
                  <option value="ERP">Ernakulam Dairy Plant</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Preferred Visit Date</label>
                <input required type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Preferred Visit Time</label>
                <input required type="time" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-slate-900" />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <FileUpload 
              label="Upload Request Letter / ID Proof (Optional)" 
              accept=".pdf,.jpg,.jpeg,.png"
              onFileSelect={setUploadedFile} 
            />
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              disabled={isSubmitting}
              type="submit"
              className="inline-flex items-center justify-center px-8 py-4 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Requesting..." : "Submit Request"}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
