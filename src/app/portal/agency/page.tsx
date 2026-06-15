"use client";

import { useState } from "react";
import { FileText, CheckCircle2, ArrowRight, CreditCard } from "lucide-react";
import Link from "next/link";
import { FileUpload } from "@/components/FileUpload";

export default function AgencyApplicationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  
  const [paymentStep, setPaymentStep] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Move to payment step
    setTimeout(() => {
      setIsSubmitting(false);
      setPaymentStep(true);
    }, 800);
  };

  const processPayment = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setToken(`AGN-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`);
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
            Your agency application and payment have been securely received. Please save your application token for future tracking.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 inline-block min-w-[300px]">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2">Your Tracking Token</p>
            <p className="text-3xl font-mono font-bold text-blue-600 tracking-tight">{token}</p>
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
          <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CreditCard className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Application Fee Payment</h2>
          <p className="text-slate-500 mb-8">Please complete the payment of ₹5,000 to finalize your agency application submission.</p>
          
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
          <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Agency Application</h1>
            <p className="text-slate-500 text-lg">Apply to become an authorized distributor in your district.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Applicant Name</label>
              <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="e.g. John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Email Address</label>
              <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Phone Number</label>
              <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Operating District</label>
              <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900 appearance-none">
                <option value="">Select a district...</option>
                <option value="Trivandrum">Trivandrum</option>
                <option value="Kollam">Kollam</option>
                <option value="Pathanamthitta">Pathanamthitta</option>
                <option value="Alappuzha">Alappuzha</option>
                <option value="Kottayam">Kottayam</option>
                <option value="Idukki">Idukki</option>
                <option value="Ernakulam">Ernakulam</option>
                <option value="Thrissur">Thrissur</option>
                <option value="Palakkad">Palakkad</option>
                <option value="Malappuram">Malappuram</option>
                <option value="Kozhikode">Kozhikode</option>
                <option value="Wayanad">Wayanad</option>
                <option value="Kannur">Kannur</option>
                <option value="Kasaragod">Kasaragod</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Location / Address</label>
            <textarea required rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900 resize-none" placeholder="Enter complete address with landmark..."></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Nearby Milma Outlet Details (Optional)</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="Name or location of closest existing outlet" />
          </div>

          <div className="pt-2">
            <FileUpload 
              label="Upload Required Documents (ID Proof, Shop License/Deed)" 
              accept=".pdf,.jpg,.jpeg,.png"
              onFileSelect={setUploadedFile} 
            />
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              disabled={isSubmitting || !uploadedFile}
              type="submit"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Proceeding..." : "Proceed to Payment"}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
