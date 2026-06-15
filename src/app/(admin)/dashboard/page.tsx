"use client"
import { Users, FileText, Activity, TrendingUp, TrendingDown, Clock, MapPin, Building, AlertCircle } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const applicationData = [
  { name: 'Mon', applications: 24, approved: 12 },
  { name: 'Tue', applications: 35, approved: 18 },
  { name: 'Wed', applications: 42, approved: 28 },
  { name: 'Thu', applications: 38, approved: 22 },
  { name: 'Fri', applications: 55, approved: 35 },
  { name: 'Sat', applications: 48, approved: 30 },
  { name: 'Sun', applications: 30, approved: 15 },
];

const visitData = [
  { group: 'Colleges', visitors: 420 },
  { group: 'Schools', visitors: 850 },
  { group: 'Farmers', visitors: 300 },
  { group: 'Corporate', visitors: 150 },
];

export default function AdminDashboard() {
  return (
    <div className="w-full space-y-8 min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-100 mb-2 tracking-tight">System Overview</h1>
          <p className="text-slate-400 font-medium">Real-time metrics and unified intelligence across all platform modules.</p>
        </div>
        <div className="flex bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/50 shadow-sm">
           <button className="px-4 py-2 bg-slate-700 text-white text-sm font-bold rounded-lg shadow-sm">Today</button>
           <button className="px-4 py-2 text-slate-400 hover:text-slate-200 text-sm font-medium rounded-lg transition-colors">7D</button>
           <button className="px-4 py-2 text-slate-400 hover:text-slate-200 text-sm font-medium rounded-lg transition-colors">30D</button>
           <button className="px-4 py-2 text-slate-400 hover:text-slate-200 text-sm font-medium rounded-lg transition-colors">YTD</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Applications", value: "2,845", change: "+14.5%", icon: FileText, color: "blue", trend: "up" },
          { title: "Active Interns", value: "342", change: "+5.2%", icon: Users, color: "emerald", trend: "up" },
          { title: "Pending Visits", value: "18", change: "-2.4%", icon: MapPin, color: "amber", trend: "down" },
          { title: "Avg. Resolution Time", value: "2.4 Days", change: "-12.5%", icon: Clock, color: "purple", trend: "up" }
        ].map((kpi, i) => (
          <div key={i} className={`bg-slate-900/60 border border-slate-800 rounded-[1.5rem] p-6 shadow-xl relative overflow-hidden group`}>
            <div className={`absolute -right-6 -top-6 w-32 h-32 bg-${kpi.color}-500/10 rounded-full blur-2xl group-hover:bg-${kpi.color}-500/20 transition-colors`}></div>
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 bg-${kpi.color}-500/10 text-${kpi.color}-400 rounded-2xl border border-${kpi.color}-500/20 shadow-inner`}>
                <kpi.icon className="h-6 w-6" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${kpi.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {kpi.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {kpi.change}
              </span>
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">{kpi.title}</p>
              <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-[1.5rem] p-6 shadow-xl">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h3 className="text-lg font-bold text-slate-100">Application Velocity</h3>
               <p className="text-sm text-slate-500">Incoming vs. Approved applications over the last 7 days</p>
             </div>
             <button className="text-blue-400 text-sm font-bold hover:text-blue-300 transition-colors">View Report</button>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={applicationData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#475569" fontSize={12} tickMargin={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }} 
                  itemStyle={{ color: '#e2e8f0', fontWeight: 'bold' }} 
                />
                <Area type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorApps)" />
                <Area type="monotone" dataKey="approved" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorApproved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-[1.5rem] p-6 shadow-xl flex flex-col">
          <h3 className="text-lg font-bold text-slate-100 mb-1">Visitor Demographics</h3>
          <p className="text-sm text-slate-500 mb-8">Breakdown of facility tour groups</p>
          <div className="flex-1 h-full min-h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <BarChart data={visitData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="group" stroke="#475569" fontSize={12} tickMargin={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#1e293b', opacity: 0.4}} 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }} 
                />
                <Bar dataKey="visitors" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Actionable Alerts Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gradient-to-r from-blue-900/40 to-slate-900/60 border border-blue-500/20 rounded-[1.5rem] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
           <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl shadow-inner border border-blue-500/20">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-blue-100 mb-1">Pending Agency Review Spikes</h4>
                <p className="text-slate-400 text-sm leading-relaxed max-w-lg">There are currently 42 applications pending review from the South Zone. Assign an additional field agent to expedite processing.</p>
              </div>
           </div>
           <button className="whitespace-nowrap px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_5px_20px_-5px_rgba(37,99,235,0.6)] transition-all transform hover:-translate-y-0.5">
             Assign Agents
           </button>
        </div>
        
        <div className="bg-slate-900/60 border border-slate-800 rounded-[1.5rem] p-6 shadow-xl flex items-center gap-5 group cursor-pointer hover:border-emerald-500/50 transition-colors">
           <div className="p-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl group-hover:scale-110 transition-transform">
             <Building className="h-6 w-6" />
           </div>
           <div>
             <h4 className="font-bold text-slate-100 text-lg mb-0.5 group-hover:text-emerald-400 transition-colors">Plant Capacity</h4>
             <p className="text-emerald-500 text-sm font-bold flex items-center gap-1">Optimal <span className="text-slate-500 font-medium ml-1">94% Utilizing</span></p>
           </div>
        </div>
      </div>
    </div>
  );
}
