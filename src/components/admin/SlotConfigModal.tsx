"use client";

import { X, Save, CalendarOff, Users } from "lucide-react";
import { useState } from "react";

interface SlotConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: "internship" | "visit";
}

export function SlotConfigModal({ isOpen, onClose, title, type }: SlotConfigModalProps) {
  const [maxSlots, setMaxSlots] = useState(type === "visit" ? 150 : 25);
  
  if (!isOpen) return null;

  const handleSave = () => {
    alert("Configuration successfully saved to master database!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500">Master configuration settings</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-8 space-y-6 bg-slate-50">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-500" />
              <h4 className="font-bold text-slate-900">Capacity Control</h4>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Maximum Daily Allowed {type === "visit" ? "Visitors" : "Slots"}</label>
              <input 
                type="number" 
                value={maxSlots}
                onChange={(e) => setMaxSlots(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            {type === "internship" && (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Max Permissible Duration (Days)</label>
                <input type="number" defaultValue={30} className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            )}
             <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Target Unit / Dairy</label>
                <select className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-slate-50">
                  <option>Trivandrum Dairy</option>
                  <option>Ernakulam Dairy</option>
                  <option>Malabar Dairy</option>
                </select>
             </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <CalendarOff className="w-5 h-5 text-rose-500" />
              <h4 className="font-bold text-slate-900">Block Dates & Exceptions</h4>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Select Date to Block</label>
              <div className="flex gap-2">
                <input type="date" className="flex-1 px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-slate-600" />
                <button className="px-4 py-2 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition">Add</button>
              </div>
            </div>
            <div className="space-y-2">
               <label className="text-sm font-semibold text-slate-700">Reason for Block</label>
               <select className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-slate-50">
                  <option>Maintenance Day</option>
                  <option>VIP Visit</option>
                  <option>Public Holiday</option>
                  <option>Special Event</option>
                </select>
            </div>
          </div>
        </div>
        
        <div className="bg-white border-t border-slate-100 px-6 py-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2 hover:bg-slate-100 font-semibold text-slate-600 rounded-xl transition">
            Cancel
          </button>
          <button onClick={handleSave} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl shadow-md transition">
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
