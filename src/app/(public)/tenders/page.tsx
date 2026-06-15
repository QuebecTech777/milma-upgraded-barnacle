"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Download, FileText, ChevronRight } from "lucide-react";
import { tendersData } from "@/lib/data/tenders";

export default function TendersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredTenders = tendersData.filter((tender) => {
    // Search Match
    const searchMatch = 
      tender.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      tender.id.toLowerCase().includes(searchQuery.toLowerCase());

    // Status Match
    const statusMatch = statusFilter === "all" || tender.status.toLowerCase() === statusFilter.toLowerCase();
    
    // Category Match
    const categoryMatch = categoryFilter === "all" || tender.category.toLowerCase() === categoryFilter.toLowerCase();

    return searchMatch && statusMatch && categoryMatch;
  });

  return (
    <div className="flex flex-col min-h-screen py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Official Tenders</h1>
          <p className="text-slate-600 max-w-2xl text-lg mb-8">Current and past procurement, construction, and service tenders issued by the union. All documents are available for public viewing and download.</p>
          
          <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search by ID or Title..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50 hover:bg-white transition" 
              />
            </div>
            
            <div className="w-full md:w-48">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-white transition appearance-none cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="closing soon">Closing Soon</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            
            <div className="w-full md:w-48">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-white transition appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="equipment">Equipment</option>
                <option value="service">Service</option>
                <option value="construction">Construction</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-5 px-6 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Tender ID & Title</th>
                  <th className="py-5 px-6 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Category</th>
                  <th className="py-5 px-6 text-xs font-extrabold text-slate-500 uppercase tracking-widest whitespace-nowrap">Important Dates</th>
                  <th className="py-5 px-6 text-xs font-extrabold text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="py-5 px-6 text-xs font-extrabold text-slate-500 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTenders.map((tender, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="py-5 px-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-50 rounded-lg shrink-0 mt-0.5 group-hover:bg-blue-100 transition-colors">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-400 block mb-1 uppercase tracking-wider">{tender.id}</span>
                          <Link href={`/tenders/${tender.id}`} className="font-bold text-slate-900 inline-block max-w-[280px] lg:max-w-md group-hover:text-blue-600 transition-colors line-clamp-2">
                            {tender.title}
                          </Link>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                       <span className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider border border-slate-200">
                         {tender.category}
                       </span>
                    </td>
                    <td className="py-5 px-6 text-sm text-slate-600 whitespace-nowrap">
                      <div><strong className="text-slate-500 font-bold uppercase text-xs tracking-wider mr-2">Pub:</strong> {tender.publishDate}</div>
                      <div className="mt-2 flex items-center">
                        <strong className="text-slate-500 font-bold uppercase text-xs tracking-wider mr-2">Cls:</strong> 
                        <span className={tender.status === 'Closing Soon' ? 'text-amber-600 font-bold' : ''}>{tender.closingDate}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border
                        ${tender.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                          tender.status === 'Closing Soon' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                        {tender.status}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <Link href={`/tenders/${tender.id}`} className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-200 hover:border-blue-600 rounded-xl transition-all shadow-sm">
                        View <ChevronRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
                
                {filteredTenders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-16 text-center text-slate-500">
                      <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-slate-900 mb-2">No tenders found</h3>
                      <p>We couldn't find any tenders matching your search criteria.</p>
                      <button 
                        onClick={() => { setSearchQuery(""); setStatusFilter("all"); setCategoryFilter("all"); }}
                        className="mt-6 px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-colors"
                      >
                        Clear Filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 bg-slate-50 font-medium">
            <span>Showing {filteredTenders.length} results</span>
          </div>
        </div>
      </div>
    </div>
  );
}
