import Link from "next/link";
import { ArrowLeft, Calendar, Share2 } from "lucide-react";

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col min-h-screen py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/news" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-10 font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to News
        </Link>
        
        <div className="mb-10 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mb-6">
            <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Update
            </span>
            <span className="flex items-center text-slate-400 text-sm font-medium">
              <Calendar className="w-4 h-4 mr-1.5" />
              March 16, 2026
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.2]">
            New Digital Portal Launched for Faster Agency Processing
          </h1>
        </div>

        <div className="w-full aspect-video bg-slate-100 rounded-3xl mb-12 flex items-center justify-center border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-emerald-50 opacity-50"></div>
          <span className="text-slate-400 font-medium relative z-10">Supporting Image or Video</span>
        </div>

        <div className="prose prose-lg prose-slate max-w-none">
          <p className="lead text-xl text-slate-600 font-medium mb-8 leading-relaxed">
            We are thrilled to announce the launch of our new comprehensive digital portal aimed at reducing application times and improving transparency across all our branch procedures.
          </p>
          <p className="mb-6 text-slate-600 leading-relaxed">
            Over the past year, the union has noticed significant delays in processing agency applications due to manual paperwork and redundant verification stages. This new portal is the result of months of collaborative effort between our IT department and the administrative wings.
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 mt-8">Key Features of the Portal</h3>
          <ul className="list-disc pl-6 mb-8 text-slate-600 space-y-2">
            <li>Single-window application submission for all agency types.</li>
            <li>Real-time application tracking with visual timelines.</li>
            <li>Integrated automated document verification utilizing AI capabilities.</li>
            <li>Direct communication channel with unit administrators.</li>
          </ul>
          <p className="mb-6 text-slate-600 leading-relaxed">
            The Managing Director stated, "Our goal is simple: empower our partners by removing bureaucratic friction. The union functions best when our distributors and agencies can operate efficiently without worrying about procedural delays."
          </p>
          <p className="mb-6 text-slate-600 leading-relaxed">
            The portal is now live and can be accessed via the Service Portal link found on the top navigation bar. For detailed user manuals and video tutorials, please visit the help section within the portal.
          </p>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-900">Share this article:</span>
            <button className="p-2 text-slate-400 hover:text-blue-600 bg-slate-50 rounded-full hover:bg-blue-50 transition">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
