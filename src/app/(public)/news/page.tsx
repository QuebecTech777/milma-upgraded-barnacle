"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, ChevronRight } from "lucide-react";
import { newsArticles } from "@/lib/data/news";

export default function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredNews = newsArticles.filter((article) => {
    // Search match
    const searchMatch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase());

    // Category match
    let categoryMatch = false;
    if (categoryFilter === "all") {
      categoryMatch = true;
    } else if (categoryFilter === "update" && article.category === "Update") {
      categoryMatch = true;
    } else if (categoryFilter === "press" && article.category === "Press Release") {
      categoryMatch = true;
    } else if (categoryFilter === "event" && article.category === "Event") {
      categoryMatch = true;
    }

    return searchMatch && categoryMatch;
  });

  return (
    <div className="flex flex-col min-h-screen py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header and Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">News & Updates</h1>
            <p className="text-slate-600 max-w-2xl text-lg leading-relaxed">Stay informed about our latest initiatives, press releases, and upcoming events.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search news..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 rounded-xl border border-slate-200 w-full sm:w-72 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white shadow-sm transition-all" 
              />
            </div>
            {/* Filter */}
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full sm:w-auto py-3 px-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm appearance-none pr-10 cursor-pointer font-medium text-slate-700 transition-all"
            >
              <option value="all">All News</option>
              <option value="update">Updates</option>
              <option value="press">Press Releases</option>
              <option value="event">Events</option>
            </select>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredNews.map((item) => (
            <Link href={`/news/${item.id}`} key={item.id} className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 transition-all duration-300 flex flex-col hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${item.tagColor}`}>
                  {item.category}
                </span>
                <span className="flex items-center text-slate-400 text-sm font-medium">
                  <Calendar className="w-4 h-4 mr-1.5" />
                  {item.date}
                </span>
              </div>
              <h3 className="font-extrabold text-2xl text-slate-900 mb-3 group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">{item.title}</h3>
              <p className="text-slate-500 mb-6 leading-relaxed flex-1 line-clamp-3">
                {item.summary}
              </p>
              <div className="text-blue-600 font-bold text-sm flex items-center group/link mt-auto uppercase tracking-wide">
                Read full story <ChevronRight className="ml-1 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
          
          {filteredNews.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No articles found</h3>
              <p className="text-slate-500">We couldn't find any news matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setCategoryFilter("all"); }}
                className="mt-6 px-6 py-2 bg-blue-50 text-blue-600 font-semibold rounded-full hover:bg-blue-100 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
