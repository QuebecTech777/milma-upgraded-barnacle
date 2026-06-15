"use client"
import { Check } from "lucide-react";
import { useState } from "react";

export default function AgencyApplicationPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-3">Agency Partnership Application</h1>
        <p className="text-slate-500 text-lg">Apply to become an authorized distributor. Please complete the form below.</p>
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Stepper Sidebar */}
        <div className="md:w-72 bg-slate-50/50 p-8 flex flex-col justify-start border-b md:border-b-0 md:border-r border-slate-100">
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            
            {[
              { id: 1, title: 'Personal Details', desc: 'Applicant info' },
              { id: 2, title: 'Business Plan', desc: 'Location & Strategy' },
              { id: 3, title: 'Documentation', desc: 'Identity & Financials' },
              { id: 4, title: 'Review & Submit', desc: 'Confirmation' }
            ].map((s) => (
              <div key={s.id} className="relative flex items-center gap-4">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 z-10 transition-all shadow-sm ${
                  step > s.id 
                    ? 'bg-blue-600 text-white shadow-blue-500/30' 
                    : step === s.id 
                      ? 'bg-white text-blue-600 border-2 border-blue-600'
                      : 'bg-white text-slate-400 border border-slate-200'
                }`}>
                  {step > s.id ? <Check className="h-5 w-5" /> : s.id}
                </div>
                <div>
                  <h3 className={`font-bold text-sm ${step >= s.id ? 'text-slate-900' : 'text-slate-400'}`}>{s.title}</h3>
                  <p className={`text-xs ${step >= s.id ? 'text-slate-500' : 'text-slate-400'}`}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 p-8 md:p-12 bg-white relative">
          <div className="max-w-xl mx-auto h-full flex flex-col">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">Step {step}: Personal Information</h2>
              <p className="text-slate-500">Please provide your valid personal identity details below.</p>
            </div>
            
            <form className="space-y-6 flex-1">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Legal Name</label>
                  <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-800 font-medium" placeholder="e.g. Rahul Sharma" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                    <input type="tel" className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-800 font-medium" placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input type="email" className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-800 font-medium" placeholder="rahul@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Current Residential Address</label>
                  <textarea rows={4} className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-800 font-medium resize-none shadow-inner" placeholder="Enter your full operational address"></textarea>
                </div>
              </div>
            </form>

            <div className="pt-8 mt-auto flex items-center justify-between border-t border-slate-100">
              <button 
                type="button" 
                onClick={() => setStep(Math.max(1, step - 1))}
                className={`px-6 py-3 font-semibold rounded-xl transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                Go Back
              </button>
              <button 
                type="button" 
                onClick={() => setStep(Math.min(4, step + 1))}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-[0_5px_20px_rgba(37,99,235,0.3)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {step === 4 ? 'Confirm & Submit' : 'Continue to Next Step'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
