"use client"
import { LayoutDashboard, FileText, Image as ImageIcon, MessageSquare, ShoppingBag, Plus, Settings, Clock, Search, Edit2, Trash2 } from "lucide-react";
import { useState } from "react";

export default function CmsManagementPage() {
  const [activeTab, setActiveTab] = useState("news");

  const tabs = [
    { id: 'news', label: 'News & Announcements', icon: FileText },
    { id: 'tenders', label: 'Tenders', icon: LayoutDashboard },
    { id: 'gallery', label: 'Gallery Media', icon: ImageIcon },
    { id: 'products', label: 'Products Master', icon: ShoppingBag },
    { id: 'messages', label: 'Leadership Messages', icon: MessageSquare },
    { id: 'settings', label: 'Global Info', icon: Settings },
  ];

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Content Management</h1>
          <p className="text-slate-500">Edit public-facing website content, news, and systemic notifications.</p>
        </div>
        {activeTab !== 'settings' && (
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Plus className="h-5 w-5" /> Create New {tabs.find(t => t.id === activeTab)?.label.split(' ')[0]}
          </button>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 mb-8 pb-px scrollbar-hide">
        {tabs.map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id)}
             className={`flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}
           >
             <tab.icon className="h-4 w-4" /> {tab.label}
           </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm relative overflow-hidden">
        {activeTab !== 'settings' && (
           <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
             <div className="relative w-72">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
               <input type="text" placeholder={`Search ${activeTab}...`} className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" />
             </div>
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total: {activeTab === 'news' ? 24 : activeTab === 'tenders' ? 12 : activeTab === 'products' ? 86 : 5} Items</span>
           </div>
        )}

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Headline / Title</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Publish Date</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[
                   { title: "New Digital Portal Launched", cat: "Update", status: "Published", date: "Mar 16, 2026" },
                   { title: "Annual Dividend Announced", cat: "Press Release", status: "Published", date: "Mar 10, 2026" },
                   { title: "Upcoming Dairy Summit 2026", cat: "Event", status: "Draft", date: "Not Published" },
                 ].map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                     <td className="px-6 py-4">
                       <p className="text-sm font-bold text-slate-800 line-clamp-1">{item.title}</p>
                     </td>
                     <td className="px-6 py-4 text-sm text-slate-600">{item.cat}</td>
                     <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold
                          ${item.status === 'Published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {item.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-sm font-medium text-slate-500">
                        {item.date}
                     </td>
                     <td className="px-6 py-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"><Trash2 className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Tenders Tab */}
        {activeTab === 'tenders' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tender ID & Subject</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Location</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Closing Date</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[
                   { id: "TND-2026-001", title: "Installation of Bulk Milk Chiller", loc: "Ernakulam", date: "Apr 15, 2026" },
                   { id: "TND-2026-002", title: "Fleet Maintenance Contract", loc: "Headquarters", date: "Apr 05, 2026" },
                 ].map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                     <td className="px-6 py-4">
                       <span className="text-xs font-bold text-slate-400 block mb-0.5">{item.id}</span>
                       <p className="text-sm font-bold text-slate-800 line-clamp-1">{item.title}</p>
                     </td>
                     <td className="px-6 py-4 text-sm text-slate-600">{item.loc}</td>
                     <td className="px-6 py-4 text-sm font-medium text-amber-600">{item.date}</td>
                     <td className="px-6 py-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"><Trash2 className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Price (₹)</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[
                   { name: "Standardized Milk 500ml", cat: "Fresh Milk", price: "25.00", status: "In Stock" },
                   { name: "Premium Ghee 1L", cat: "Butter & Ghee", price: "640.00", status: "In Stock" },
                   { name: "Mango Ice Cream Family Pack", cat: "Ice Creams", price: "180.00", status: "Out of Stock" },
                 ].map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                     <td className="px-6 py-4">
                       <p className="text-sm font-bold text-slate-800">{item.name}</p>
                     </td>
                     <td className="px-6 py-4 text-sm text-slate-600">{item.cat}</td>
                     <td className="px-6 py-4 text-sm font-bold text-slate-900">{item.price}</td>
                     <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold
                          ${item.status === 'In Stock' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                          {item.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"><Trash2 className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Album Title</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Type</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Items</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[
                   { title: "Annual General Body Meeting", type: "Photo Album", items: 42, date: "Mar 10, 2026" },
                   { title: "Our 24-Step Quality Process", type: "Video", items: 1, date: "Jan 15, 2026" },
                 ].map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                     <td className="px-6 py-4">
                       <p className="text-sm font-bold text-slate-800 line-clamp-1">{item.title}</p>
                     </td>
                     <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold border ${item.type === 'Video' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                          {item.type}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-sm font-medium text-slate-500">{item.items}</td>
                     <td className="px-6 py-4 text-sm text-slate-500">{item.date}</td>
                     <td className="px-6 py-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"><Trash2 className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
               <thead className="bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Leader Name</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Designation</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Featured</th>
                   <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[
                   { name: "Dr. R. K. Sharma", role: "Managing Director", featured: true },
                   { name: "Hon. Minister", role: "Minister for Dairy Dev", featured: false },
                 ].map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                         <p className="text-sm font-bold text-slate-800">{item.name}</p>
                       </div>
                     </td>
                     <td className="px-6 py-4 text-sm text-slate-600">{item.role}</td>
                     <td className="px-6 py-4">
                        {item.featured ? (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Yes</span>
                        ) : (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600">No</span>
                        )}
                     </td>
                     <td className="px-6 py-4 flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"><Edit2 className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"><Trash2 className="w-4 h-4" /></button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        )}

        {/* Global Settings Tab */}
        {activeTab === 'settings' && (
          <div className="p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Global Contact & Footer Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Central HQ Address</label>
                  <textarea rows={3} defaultValue="Milma Bhavan, Pattom P.O, Thiruvananthapuram - 695004" className="w-full rounded-xl border border-slate-200 px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Phone Line</label>
                  <input type="text" defaultValue="+91 471 2302222" className="w-full rounded-xl border border-slate-200 px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Email</label>
                  <input type="email" defaultValue="hq@milma.com" className="w-full rounded-xl border border-slate-200 px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Footer Organization Description</label>
                  <textarea rows={4} defaultValue="Empowering Milk Producers, Enriching Lives. Delivering uncompromised quality to our consumers while ensuring the prosperity of our farmers." className="w-full rounded-xl border border-slate-200 px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"></textarea>
                </div>
                <div className="pt-2">
                   <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:bg-blue-700 transition">Save Global Settings</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
