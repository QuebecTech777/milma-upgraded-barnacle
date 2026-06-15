"use client";

import { X, Check, Clock, AlertCircle, FileText } from "lucide-react";

interface TimelineEvent {
  status: "Submitted" | "Verified" | "Approved" | "Rejected";
  date: string;
  description: string;
  isCompleted: boolean;
  isCurrent: boolean;
  isRejected?: boolean;
}

interface TimelineModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicationId: string;
  type: string;
}

export function TimelineModal({ isOpen, onClose, applicationId, type }: TimelineModalProps) {
  if (!isOpen) return null;

  // Mock timeline data
  const isHR = type.includes("HR") || type.includes("Temporary");
  const events: TimelineEvent[] = [
    {
      status: "Submitted",
      date: "Mar 15, 2026 10:30 AM",
      description: "Application successfully received and token generated.",
      isCompleted: true,
      isCurrent: false,
    },
    {
      status: (isHR ? "Shortlisted" : "Verified") as TimelineEvent["status"],
      date: "Mar 16, 2026 02:15 PM",
      description: isHR ? "Candidate shortlisted by screening committee." : "Documents and initial criteria verified by Department User.",
      isCompleted: true,
      isCurrent: false,
    },
    {
      status: (isHR ? "Selected" : "Approved") as TimelineEvent["status"],
      date: "Pending",
      description: isHR ? "Candidate successfully cleared interview and is selected." : "Awaiting final sanction order by Unit Administrator.",
      isCompleted: false,
      isCurrent: true,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Application Status</h3>
            <p className="text-sm text-slate-500">{type} ({applicationId})</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {events.map((event, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white z-10 
                  ${event.isCompleted ? 'bg-emerald-500' : event.isRejected ? 'bg-red-500' : event.isCurrent ? 'bg-blue-500 animate-pulse' : 'bg-slate-300'} 
                  shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm`}
                >
                  {event.isCompleted ? <Check className="w-5 h-5 text-white" /> : event.isRejected ? <AlertCircle className="w-5 h-5 text-white" /> : <Clock className="w-5 h-5 text-white" />}
                </div>

                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-slate-100 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-bold ${event.isCompleted ? 'text-slate-900' : event.isCurrent ? 'text-blue-600' : 'text-slate-500'}`}>{event.status}</h4>
                    <span className="text-xs font-semibold text-slate-400">{event.date}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex justify-between items-center">
          <div>
            {events.some(e => e.status === "Approved" && e.isCompleted) && type.includes("HR") && (
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-lg transition border border-emerald-200">
                <FileText className="w-4 h-4" /> Download Appointment Letter
              </a>
            )}
            {events.some(e => e.status === "Approved" && e.isCompleted) && type.includes("Agency") && (
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-lg transition border border-emerald-200">
                <FileText className="w-4 h-4" /> Download Sanction Order
              </a>
            )}
            {events.some(e => e.status === "Approved" && e.isCompleted) && type.includes("Internship") && (
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-lg transition border border-emerald-200">
                <FileText className="w-4 h-4" /> Download Joining Instructions
              </a>
            )}
          </div>
          <button onClick={onClose} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition shadow-sm">
            Close View
          </button>
        </div>
      </div>
    </div>
  );
}
