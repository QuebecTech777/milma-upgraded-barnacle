"use client";

import { DataTable } from "@/components/admin/DataTable";
import { MessageSquare, CheckCircle, Clock } from "lucide-react";
import { feedbackTickets } from "@/lib/data/feedback";

export default function AdminFeedbackPage() {
  const columns = [
    { key: "ticketId", header: "Ticket ID", render: (item: any) => renderCell(item, "ticketId") },
    { key: "type", header: "Type", render: (item: any) => renderCell(item, "type") },
    { key: "subject", header: "Subject", render: (item: any) => renderCell(item, "subject") },
    { key: "date", header: "Date Submitted", render: (item: any) => renderCell(item, "date") },
    { key: "status", header: "Status", render: (item: any) => renderCell(item, "status") },
    { key: "priority", header: "Priority", render: (item: any) => renderCell(item, "priority") },
  ];

  const renderCell = (item: any, columnKey: string) => {
    switch (columnKey) {
      case "status":
        return (
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border
            ${item.status === "Resolved" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
            item.status === "In Progress" ? "bg-amber-50 text-amber-700 border-amber-200" : 
            "bg-blue-50 text-blue-700 border-blue-200"}`}
          >
            {item.status}
          </span>
        );
      case "priority":
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider
            ${item.priority === "High" ? "text-red-700 bg-red-50 border border-red-100" : 
              item.priority === "Medium" ? "text-amber-700 bg-amber-50 border border-amber-100" : "text-slate-600 bg-slate-100 border border-slate-200"}`}>
            {item.priority}
          </span>
        );
      case "ticketId":
        return <span className="font-extrabold tracking-wider text-slate-900">{item[columnKey]}</span>;
      case "subject":
        return <span className="font-bold text-slate-700 max-w-[200px] truncate block">{item[columnKey]}</span>;
      default:
        return <span className="text-slate-600 font-medium text-sm">{item[columnKey]}</span>;
    }
  };

  const resolvedCount = feedbackTickets.filter(t => t.status === "Resolved").length;
  const pendingCount = feedbackTickets.filter(t => t.status !== "Resolved").length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Feedback & Grievances</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">Manage user submitted complaints and feedback.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
            <MessageSquare className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Tickets</p>
            <h3 className="text-3xl font-black text-slate-900">{feedbackTickets.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
            <Clock className="w-7 h-7 text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pending Processing</p>
            <h3 className="text-3xl font-black text-slate-900">{pendingCount}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
            <CheckCircle className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resolved Targets</p>
            <h3 className="text-3xl font-black text-slate-900">{resolvedCount}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[500px]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
          <h3 className="font-extrabold text-slate-900 text-lg">Ticket Registry</h3>
          <div className="flex gap-2">
            <select className="text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl bg-slate-50 px-4 py-2focus:ring-blue-500 focus:border-blue-500 shadow-sm outline-none cursor-pointer hover:bg-white transition-colors">
              <option>All Types</option>
              <option>Complaints</option>
              <option>Suggestions</option>
            </select>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-white">
          <DataTable
            columns={columns}
            data={feedbackTickets}
            onRowClick={(item) => console.log(item)}
          />
        </div>
      </div>
    </div>
  );
}
