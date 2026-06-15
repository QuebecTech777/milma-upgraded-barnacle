import { UploadCloud, CheckCircle2, Truck, Activity, Stethoscope, Wheat, BoxIcon, ClipboardCheck, Snowflake } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Services & Activities</h1>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
            We offer comprehensive support and programs tailored to empower our cooperative societies, farmers, and agency partners while ensuring top-tier dairy products for our consumers.
          </p>
        </div>

        {/* Farmer / Society Level Services */}
        <div className="mb-20">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-emerald-500 pl-4 inline-block">Farmer & Society Level Programs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Milk Procurement</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">Daily streamlined collection establishing a direct link from rural farmers to processing centers.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Activity className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Quality Control</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">Rigorous lab testing and adulteration checks for complete purity and premium output.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Stethoscope className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Veterinary Support</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">Direct access to veterinary specialists, ensuring optimal cattle health and disease prevention.</p>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Wheat className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">Cattle Feed Supply</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">Subsidized provision of high-nutrition cattle feed resulting in improved yield and quality.</p>
            </div>

          </div>
        </div>

        {/* Agency Level Services */}
        <div className="mb-24">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-blue-600 pl-4 inline-block">Agency & Enterprise Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <BoxIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Bulk Order Processing</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Dedicated pipelines for institutions guaranteeing consistent, large-scale supply without delays.</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <ClipboardCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Distributor Onboarding</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Simplified application processes for aspiring partners to quickly join our distribution ecosystem.</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Snowflake className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Cold Chain Logistics</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Continuous technical support and infrastructure to preserve the refrigeration and freshness of all dairy products.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Service Request Form */}
        <div id="request" className="bg-white rounded-[3rem] p-8 md:p-14 border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full blur-[80px] -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-50/50 rounded-full blur-[80px] -ml-20 -mb-20"></div>
          
          <div className="text-center mb-10 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Online Service Request</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Digitally submit your enquiries, applications, or coordinate dairy visits seamlessly.</p>
          </div>
          
          <form className="space-y-8 relative z-10">
            {/* User Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">First Name</label>
                <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Last Name</label>
                <input type="text" className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all" placeholder="Doe" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
                <input type="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Service Type <span className="text-red-500">*</span></label>
                <select defaultValue="" className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all appearance-none cursor-pointer text-slate-700 font-medium">
                  <option value="" disabled>Select the type of request...</option>
                  <option value="agency">Agency Application Form</option>
                  <option value="internship">Internship Enquiry</option>
                  <option value="dairy-visit">Dairy Visit</option>
                  <option value="other">Other Query</option>
                </select>
              </div>
            </div>
            
            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Description / Details</label>
              <textarea rows={5} className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all resize-none" placeholder="Provide background information, context, or preferred dates for visits..."></textarea>
            </div>
            
            {/* File Upload */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Supporting Documents</label>
              <div className="border-2 border-dashed border-slate-300 rounded-3xl p-10 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-50 hover:border-blue-400 hover:shadow-inner transition-all cursor-pointer group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 text-blue-500" />
                </div>
                <span className="text-base font-bold text-slate-700 mb-1">Click to upload files</span>
                <span className="text-sm font-medium text-slate-500 mb-2">or drag and drop them here</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">PDF, JPG, PNG (Max 10MB)</span>
              </div>
            </div>
            
            <div className="pt-6">
              <button type="button" className="w-full bg-blue-600 text-white font-extrabold text-lg py-5 rounded-2xl shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-1 hover:bg-blue-700 transition-all flex items-center justify-center">
                Submit Request <CheckCircle2 className="w-5 h-5 ml-2" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
