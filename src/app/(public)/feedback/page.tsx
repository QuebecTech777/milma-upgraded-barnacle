"use client";

import { useState } from "react";
import { MessageSquare, Search, AlertCircle, FileText, CheckCircle2 } from "lucide-react";
import { feedbackTickets, Ticket } from "@/lib/data/feedback";

export default function FeedbackPage() {
  // Form State
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [type, setType] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState("");

  // Tracking State
  const [trackInput, setTrackInput] = useState("");
  const [trackedTicket, setTrackedTicket] = useState<Ticket | null>(null);
  const [trackError, setTrackError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact || !type || !subject || !description) return;

    // Generate Mock Ticket ID
    const newId = `TKT-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    setGeneratedTicket(newId);
    
    // Simulating pushing to backend
    feedbackTickets.unshift({
      id: Date.now(),
      ticketId: newId,
      name,
      contact,
      subject,
      description,
      type,
      date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
      status: "Open",
      priority: "Medium"
    });

    setIsSubmitted(true);
  };

  const handleTrack = () => {
    setTrackError("");
    setTrackedTicket(null);
    
    if (!trackInput.trim()) return;

    const found = feedbackTickets.find(t => t.ticketId.toUpperCase() === trackInput.trim().toUpperCase());
    if (found) {
      setTrackedTicket(found);
    } else {
      setTrackError("No ticket found with that ID. Please check and try again.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Feedback & Grievances</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">We value your input. Submit your feedback, register a complaint, or track the status of an existing ticket.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden h-fit">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2 flex items-center">
              <MessageSquare className="w-6 h-6 text-blue-600 mr-2" /> Submit Feedback
            </h2>
            <p className="text-slate-500 mb-8 font-medium">Let us know how we can improve our services, or register a formal complaint regarding any issues you have faced.</p>
            
            {isSubmitted ? (
               <div className="py-12 flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
                 <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                   <CheckCircle2 className="w-10 h-10" />
                 </div>
                 <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Submitted Successfully!</h3>
                 <p className="text-slate-600 mb-6 max-w-sm font-medium">Thank you for your feedback. Your submission has been securely recorded.</p>
                 <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl w-full max-w-xs mb-8 shadow-sm">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Reference Ticket ID</p>
                   <p className="text-xl font-black text-blue-600 tracking-wider bg-white p-2 border border-slate-200 rounded-xl mt-2">{generatedTicket}</p>
                 </div>
                 <button 
                   onClick={() => { setIsSubmitted(false); setName(""); setContact(""); setSubject(""); setDescription(""); setType(""); }}
                   className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                 >
                   Submit another request
                 </button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name *</label>
                    <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email or Phone *</label>
                    <input required type="text" value={contact} onChange={(e) => setContact(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Type of Submission *</label>
                  <select required value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition appearance-none cursor-pointer">
                    <option value="" disabled>Select category</option>
                    <option value="Product Complaint">Product Complaint</option>
                    <option value="Service Issue">Service Issue</option>
                    <option value="General Suggestion">General Suggestion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject *</label>
                  <input required type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Brief title of your feedback" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Detailed Description *</label>
                  <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none"></textarea>
                </div>
                
                <div className="pt-2">
                  <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5 transition-all">
                    Submit & Generate Ticket
                  </button>
                </div>
              </form>
            )}
          </div>
          
          <div className="space-y-8">
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl relative overflow-hidden h-fit">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[40px] -mr-16 -mt-16"></div>
              <h2 className="text-2xl font-extrabold text-white mb-2 flex items-center relative z-10">
                <Search className="w-6 h-6 text-blue-400 mr-2" /> Track Status
              </h2>
              <p className="text-slate-400 mb-8 relative z-10 font-medium">Enter your ticket number to view the current status and resolution details.</p>
              
              <div className="relative z-10">
                <label className="block text-sm font-bold text-slate-300 mb-2">Ticket Number</label>
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    value={trackInput}
                    onChange={(e) => setTrackInput(e.target.value)}
                    placeholder="e.g. TKT-2026-8A3" 
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-inner font-mono tracking-wider" 
                  />
                  <button 
                    onClick={handleTrack}
                    className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:bg-blue-500 transition shrink-0 hover:-translate-y-0.5"
                  >
                    Track
                  </button>
                </div>

                {trackError && <p className="text-red-400 text-sm mt-3 animate-in fade-in font-medium">{trackError}</p>}
                
                {trackedTicket && (
                  <div className="mt-6 p-5 bg-slate-800/80 border border-slate-700 shadow-lg rounded-2xl animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status Result</span>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                        ${trackedTicket.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                        trackedTicket.status === "In Progress" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : 
                        "bg-blue-500/10 text-blue-400 border border-blue-500/20"}`}
                      >
                        {trackedTicket.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1 line-clamp-1">{trackedTicket.subject}</h4>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">{trackedTicket.description}</p>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 border-t border-slate-700/50 pt-4 uppercase tracking-wider">
                      <span>Sub: {trackedTicket.date}</span>
                      <span className="bg-slate-700 px-2 py-1 rounded-md text-slate-300">{trackedTicket.type}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                <AlertCircle className="w-5 h-5 text-emerald-600 mr-2" /> Resolution Policy
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li className="flex items-start">
                  <FileText className="w-4 h-4 text-emerald-500 mr-3 mt-0.5 shrink-0" />
                  All critical product complaints are acknowledged within 24 hours.
                </li>
                <li className="flex items-start">
                  <FileText className="w-4 h-4 text-emerald-500 mr-3 mt-0.5 shrink-0" />
                  General suggestions and feedback may take up to 7 days for a detailed review.
                </li>
                <li className="flex items-start">
                  <FileText className="w-4 h-4 text-emerald-500 mr-3 mt-0.5 shrink-0" />
                  A unique ticket ID will be generated immediately upon successful submission.
                </li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
