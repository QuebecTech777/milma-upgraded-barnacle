import Link from "next/link";
import { ArrowLeft, Download, FileText, Calendar, Clock, Tag } from "lucide-react";
import { tendersData } from "@/lib/data/tenders";

export default function TenderDetailPage({ params }: { params: { id: string } }) {
  const tender = tendersData.find(t => t.id === params.id);

  if (!tender) {
    return (
      <div className="flex flex-col min-h-[60vh] items-center justify-center p-8 text-center bg-slate-50">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Tender Not Found</h1>
        <p className="text-slate-500 mb-8 max-w-md">We couldn't locate the tender you're looking for. It may have been removed or the ID is incorrect.</p>
        <Link href="/tenders" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition shadow-sm">
          Return to Tenders
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/tenders" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-10 font-bold uppercase tracking-wider text-sm">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Official Tenders
        </Link>
        
        <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-sm border border-slate-200 relative overflow-hidden">
          {/* Decorative Corner Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-[60px] -mr-20 -mt-20"></div>
          
          <div className="relative z-10 flex flex-col items-start mb-8 gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border
                ${tender.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                  tender.status === 'Closing Soon' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                {tender.status}
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold tracking-widest uppercase border border-blue-200 rounded-full">
                <Tag className="w-3 h-3 mr-1.5" /> {tender.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">{tender.title}</h1>
            <p className="text-lg text-slate-400 font-bold uppercase tracking-widest flex items-center">
              <FileText className="w-5 h-5 mr-2" /> Reference: {tender.id}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 py-8 border-y border-slate-100">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-50 text-slate-500 rounded-2xl shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Published Date</h3>
                <p className="text-slate-600">{tender.publishDate}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-50 text-slate-500 rounded-2xl shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">Closing Date</h3>
                <p className={`font-medium ${tender.status === 'Closing Soon' ? 'text-amber-600' : 'text-slate-600'}`}>
                  {tender.closingDate} {tender.status === 'Closing Soon' && "(Closing Soon!)"}
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mb-12 prose prose-slate max-w-none">
            <h3 className="text-xl font-bold text-slate-900 mb-4 opacity-80">Description</h3>
            <p className="text-slate-600 leading-relaxed text-lg">{tender.description}</p>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-6 bg-slate-50 border border-slate-200 rounded-3xl gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-slate-400" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Official Tender Document</h4>
                <p className="text-xs text-slate-500 font-medium">PDF File • {tender.size}</p>
              </div>
            </div>
            <a href={tender.fileUrl} className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all focus:ring-2 focus:ring-blue-600 focus:outline-none focus:ring-offset-2">
              <Download className="w-5 h-5 mr-3" /> Download Document
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
