import { Bell, CheckCircle2, Info, ShieldAlert } from "lucide-react";

export default function NotificationsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bell className="h-6 w-6 text-blue-600" /> Notifications Center
          </h1>
          <p className="text-slate-500 mt-1">Real-time updates regarding your applications and requests.</p>
        </div>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {/* Unread Notification */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm flex items-start gap-4 relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600"></div>
          <div className="h-10 w-10 bg-white rounded-full shrink-0 flex items-center justify-center shadow-sm">
             <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 text-base mb-1">Application Approved: Agency Dealership</h3>
            <p className="text-slate-600 text-sm mb-2">Congratulations! Your application for an agency dealership at District 1 has been approved. Please check your email for the next steps and contract documents.</p>
            <span className="text-xs font-semibold text-blue-600">2 minutes ago</span>
          </div>
        </div>

        {/* Informational */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:border-slate-300 transition-colors">
          <div className="h-10 w-10 bg-slate-100 rounded-full shrink-0 flex items-center justify-center">
             <Info className="h-5 w-5 text-blue-500" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 text-base mb-1">Schedule Updated: Dairy Visit</h3>
            <p className="text-slate-600 text-sm mb-2">Your requested visit to the Central Plant is confirmed for Friday, 10:00 AM. A gate pass has been issued and attached to your dashboard.</p>
            <span className="text-xs font-medium text-slate-400">Yesterday at 14:30</span>
          </div>
        </div>

        {/* Warning / Alert */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:border-slate-300 transition-colors">
          <div className="h-10 w-10 bg-rose-50 rounded-full shrink-0 flex items-center justify-center">
             <ShieldAlert className="h-5 w-5 text-rose-500" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 text-base mb-1">Action Required: Pre-joining Verification</h3>
            <p className="text-slate-600 text-sm mb-2">Please upload your final semester marksheets and updated NOC to proceed with your internship onboarding.</p>
            <span className="text-xs font-medium text-slate-400">March 14, 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
