"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, ArrowRight, CreditCard } from "lucide-react";
import Link from "next/link";
import { FileUpload } from "@/components/FileUpload";

import { CalendarPicker } from "@/components/CalendarPicker";

const MOCK_UNIT_CONFIG = {
  trp: { start: "2026-04-01", end: "2026-05-31", blockedDates: ["2026-04-10", "2026-04-15", "2026-04-16", "2026-04-20"] },
  erp: { start: "2026-04-15", end: "2026-06-30", blockedDates: ["2026-05-01", "2026-05-05"] },
  mrp: { start: "2026-05-01", end: "2026-07-31", blockedDates: ["2026-06-10", "2026-06-11"] }
};

export default function InternshipApplicationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [paymentStep, setPaymentStep] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const [selectedUnit, setSelectedUnit] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const config = selectedUnit ? MOCK_UNIT_CONFIG[selectedUnit as keyof typeof MOCK_UNIT_CONFIG] : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call and move to payment
    setTimeout(() => {
      setIsSubmitting(false);
      setPaymentStep(true);
    }, 800);
  };

  const processPayment = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setToken(`INT-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`);
    }, 2000);
  };

  if (token) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-10 animate-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
          <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Application Submitted!</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Your internship slot request and documents have been recorded. Keep this tracking token safe to check your approval status.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 inline-block min-w-[300px]">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Your Tracking Token</p>
            <p className="text-3xl font-mono font-bold text-emerald-600 tracking-tight">{token}</p>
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

  if (paymentStep) {
    return (
      <div className="w-full max-w-md mx-auto mt-10 animate-in fade-in duration-300">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center">
          <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CreditCard className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Internship Processing Fee</h2>
          <p className="text-slate-500 mb-8">Please complete the fee payment of ₹1,500 to finalize your slot booking.</p>
          
          <button
            onClick={processPayment}
            disabled={paymentProcessing}
            className="w-full inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
          >
            {paymentProcessing ? "Processing Payment..." : "Pay via UPI / Card (Mock)"}
          </button>
          
          <button
            onClick={() => setPaymentStep(false)}
            disabled={paymentProcessing}
            className="mt-4 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Back to Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-8">
         <div className="flex items-center gap-4 mb-4">
          <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Internship Request</h1>
            <p className="text-slate-500 text-lg">Book an internship slot within our specialized departments.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Student Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">Email ID</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="student@university.edu" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Address</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="House Name, Street" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">District</label>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900 appearance-none">
                  <option value="">Select district...</option>
                  <option value="Trivandrum">Trivandrum</option>
                  <option value="Ernakulam">Ernakulam</option>
                  <option value="Kozhikode">Kozhikode</option>
                </select>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Academic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">College / University</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="University Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Course & Semester</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900" placeholder="B.Tech, 6th Semester" />
              </div>
            </div>
          </div>
          
          {/* Internship Details */}
          <div>
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h3 className="text-lg font-bold text-slate-900">Internship Preferences</h3>
              {selectedUnit && (
                 <span className="text-xs font-bold px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md animate-pulse">
                   Checking Live Availability...
                 </span>
              )}
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Preferred Dairy / Unit</label>
                  <select 
                    required 
                    value={selectedUnit}
                    onChange={(e) => {
                       setSelectedUnit(e.target.value);
                       setStartDate("");
                       setEndDate("");
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900 appearance-none"
                  >
                    <option value="">Select a unit...</option>
                    <option value="trp">Trivandrum Dairy</option>
                    <option value="erp">Ernakulam Dairy</option>
                    <option value="mrp">Malabar Dairy</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Target Department</label>
                  <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-900 appearance-none">
                    <option value="">Select a department...</option>
                    <option value="production">Dairy Production</option>
                    <option value="quality">Quality Control</option>
                    <option value="marketing">Marketing & Sales</option>
                    <option value="hr">Human Resources</option>
                  </select>
                </div>
              </div>

              {selectedUnit && config && (
                 <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mt-2 transition-all">
                    <h4 className="font-bold text-emerald-900 mb-4 flex items-center justify-between">
                      <span>Select Available Dates for {selectedUnit.toUpperCase()} Unit</span>
                      <span className="text-xs font-semibold bg-white px-2 py-1 rounded text-emerald-700 border border-emerald-200">
                        {config.blockedDates.length} slots blocked
                      </span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-sm font-semibold text-emerald-800">Start Date</label>
                         <CalendarPicker 
                            selectedDate={startDate} 
                            onSelect={setStartDate}
                            minDate={config.start}
                            maxDate={config.end}
                            blockedDates={config.blockedDates}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-semibold text-emerald-800">End Date (Duration)</label>
                         <CalendarPicker 
                            selectedDate={endDate} 
                            onSelect={setEndDate}
                            minDate={startDate || config.start}
                            maxDate={config.end}
                            blockedDates={config.blockedDates}
                         />
                      </div>
                    </div>
                 </div>
              )}
            </div>
          </div>

          <div className="pt-2">
            <FileUpload 
              label="Upload College ID or Recommendation Letter" 
              accept=".pdf,.jpg,.jpeg,.png"
              onFileSelect={setUploadedFile} 
            />
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              disabled={isSubmitting || !uploadedFile}
              type="submit"
              className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Submitting Request..." : "Submit Application"}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
