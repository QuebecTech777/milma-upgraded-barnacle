"use client"
import { useState } from "react";
import { Activity, Users, FileText, CheckCircle, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ReportDownloadModal } from "@/components/admin/ReportDownloadModal";

const applicationData = [
  { name: 'Jan', received: 400, approved: 240 },
  { name: 'Feb', received: 300, approved: 139 },
  { name: 'Mar', received: 200, approved: 980 },
  { name: 'Apr', received: 278, approved: 390 },
  { name: 'May', received: 189, approved: 480 },
  { name: 'Jun', received: 239, approved: 380 },
];

const visitData = [
  { name: 'Schools', visitors: 400 },
  { name: 'Colleges', visitors: 300 },
  { name: 'Farmers', visitors: 200 },
  { name: 'Others', visitors: 278 },
];

export default function AdminDashboardPage() {
  const [isReportOpen, setIsReportOpen] = useState(false);

  return (
    <div className="w-full space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Super Admin Dashboard</h1>
          <p className="text-slate-500">Overview of system metrics and recent activities.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white border-none text-slate-600 text-sm rounded-lg px-4 py-2 outline-none appearance-none cursor-pointer shadow-sm">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
          <button onClick={() => setIsReportOpen(true)} className="bg-blue-600 hover:bg-blue-500 text-white shadow-sm text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Generate Report
          </button>
        </div>
      </div>
      <ReportDownloadModal isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-500/50 transition-colors">
          <div className="absolute right-0 top-0 h-24 w-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Applications</p>
              <h3 className="text-3xl font-bold text-slate-900">1,284</h3>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl rounded-tr-none text-blue-500">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center text-emerald-400 text-sm font-medium mt-4">
            <TrendingUp className="h-4 w-4 mr-1" /> +12% from last month
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
          <div className="absolute right-0 top-0 h-24 w-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Pending Approvals</p>
              <h3 className="text-3xl font-bold text-slate-900">84</h3>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl rounded-tr-none text-amber-500">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center text-rose-400 text-sm font-medium mt-4">
            <TrendingUp className="h-4 w-4 mr-1" /> +4% needs attention
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-purple-500/50 transition-colors">
          <div className="absolute right-0 top-0 h-24 w-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Active Interns</p>
              <h3 className="text-3xl font-bold text-slate-900">42</h3>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl rounded-tr-none text-purple-500">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center text-emerald-400 text-sm font-medium mt-4">
            <CheckCircle className="h-4 w-4 mr-1" /> Stable capacity
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-rose-500/50 transition-colors">
          <div className="absolute right-0 top-0 h-24 w-24 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">New Registrations</p>
              <h3 className="text-3xl font-bold text-slate-900">356</h3>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl rounded-tr-none text-rose-500">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center text-emerald-400 text-sm font-medium mt-4">
            <TrendingUp className="h-4 w-4 mr-1" /> +24% growth
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Application Trends</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={applicationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="received" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorReceived)" />
                <Area type="monotone" dataKey="approved" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorApproved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Visitor Demographics</h3>
          <div className="flex-1 min-h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <BarChart data={visitData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Bar dataKey="visitors" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
