import { CheckCircle2, History, Shield, MapPin, Building, Users, Target, ArrowRight, Leaf, Award, Zap } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16 relative z-20 pb-24">

        {/* Bento Grid: Mission, Vision & Objectives */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-150">

          {/* Mission */}
          <div className="lg:col-span-7 bg-white p-10 lg:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col justify-center hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 group">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed text-xl font-medium">
              To socio-economically empower milk producers by providing them a stable market, and to supply uncompromised quality milk products to consumers. We are the trusted bridge ensuring rural prosperity and urban health.
            </p>
          </div>

          {/* Vision */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 to-blue-800 p-10 lg:p-12 rounded-[2.5rem] shadow-xl border border-blue-500 flex flex-col justify-center text-white relative overflow-hidden group hover:shadow-blue-900/30 hover:-translate-y-1 transition-all duration-300">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[60px] -mr-20 -mt-20 group-hover:bg-white/20 transition-colors"></div>
            <div className="w-16 h-16 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm border border-white/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Users className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold mb-6 tracking-tight relative z-10">Our Vision</h2>
            <p className="text-blue-50 leading-relaxed text-lg font-medium relative z-10">
              To remain the most trusted, progressive cooperative union, pioneering deep technological advancements while fiercely guarding our grassroots connection to every farmer.
            </p>
          </div>

          {/* Core Objectives */}
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
              <Award className="w-10 h-10 text-emerald-500 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fair Procurement</h3>
              <p className="text-slate-500 font-medium">Ensuring extremely competitive and fair procurement prices for all farmers, guaranteeing economic stability year-round.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
              <Shield className="w-10 h-10 text-blue-500 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Uncompromised Quality</h3>
              <p className="text-slate-500 font-medium">Maintaining the highest global product quality standards across entirely digitized processing metrics and facilities.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all duration-300 group">
              <Leaf className="w-10 h-10 text-amber-500 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Eco-Sustainability</h3>
              <p className="text-slate-500 font-medium">Driving highly sustainable and completely eco-friendly factory operations utilizing next-generation solar architecture.</p>
            </div>
          </div>
        </div>

        {/* Organizational Structure */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 text-slate-700 font-bold text-xs tracking-widest uppercase mb-4">Architecture</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Three-Tiered Structure</h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium">A massive, robust cooperative framework ensuring absolute democratic participation from grassroots farmers to state-level leadership.</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-[50%] left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-100 via-blue-400 to-slate-800 -z-10 -translate-y-1/2 rounded-full opacity-50"></div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center hover:-translate-y-3 transition-transform duration-500 group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                <div className="w-24 h-24 bg-white shadow-[0_0_30px_rgba(37,99,235,0.15)] rounded-full border-4 border-blue-100 flex items-center justify-center font-black text-4xl text-blue-600 mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">1</div>
                <h3 className="font-extrabold text-2xl text-slate-900 mb-4 relative z-10">Primary Level</h3>
                <p className="text-slate-600 leading-relaxed font-medium relative z-10">Village-level Dairy Cooperative Societies forming our grassroots foundation. Built by farmers, run by farmers.</p>
              </div>

              <div className="bg-blue-600 p-10 rounded-[2.5rem] shadow-2xl shadow-blue-600/20 border border-blue-500 flex flex-col items-center text-center hover:-translate-y-3 transition-transform duration-500 lg:-translate-y-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="w-24 h-24 bg-white shadow-[0_0_30px_rgba(0,0,0,0.2)] rounded-full border-4 border-blue-400 flex items-center justify-center font-black text-4xl text-blue-600 mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">2</div>
                <h3 className="font-extrabold text-2xl text-white mb-4 relative z-10">Regional Level</h3>
                <p className="text-blue-100 leading-relaxed font-medium relative z-10">Regional Co-operative Unions commanding logistics, immense processing capability, and mass procurement.</p>
              </div>

              <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-xl border border-slate-800 flex flex-col items-center text-center hover:-translate-y-3 transition-transform duration-500 group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                <div className="w-24 h-24 bg-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.5)] rounded-full border-4 border-slate-700 flex items-center justify-center font-black text-4xl text-white mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">3</div>
                <h3 className="font-extrabold text-2xl text-white mb-4 relative z-10">Apex Level</h3>
                <p className="text-slate-400 leading-relaxed font-medium relative z-10">State Cooperative Federation mastering the global brand strategy, mass marketing, and centralized policy modeling.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership grid */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Board of Directors</h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">Our democratically elected board brings decades of rich grassroots experience fused intimately with corporate governance.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { role: "Chairman", name: "Mr. K. S. Mani" },
              { role: "Managing Director", name: "Dr. R. K. Sharma" },
              { role: "Director", name: "Smt. Latha K. V." },
              { role: "Director", name: "Sri. Thomas M." }
            ].map((leader, i) => (
              <div key={i} className="group relative rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-slate-100 aspect-[4/5]">
                <img
                  src={`https://images.unsplash.com/photo-${1560250097 + i * 150000}?auto=format&fit=crop&w=600&q=80`}
                  alt={leader.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm text-blue-400 font-black mb-1 uppercase tracking-widest">{leader.role}</p>
                  <h3 className="font-extrabold text-2xl text-white mb-2">{leader.name}</h3>
                  <div className="h-0 opacity-0 group-hover:h-12 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <p className="text-sm text-slate-300 font-medium line-clamp-2">Dedicated to uncompromising cooperative values and scale.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* History / Timeline Redesign */}
        <div className="mb-32 bg-slate-900 rounded-[3rem] p-10 md:p-16 lg:p-20 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-[500px] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900/0 to-transparent"></div>

          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <div className="lg:w-1/3">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-blue-400 font-bold text-sm tracking-widest uppercase mb-8 shadow-sm">
                <History className="w-4 h-4" />
                Our Journey
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight leading-tight">Scale &<br className="hidden lg:block" /> Momentum.</h2>
              <p className="text-xl text-slate-400 font-medium leading-relaxed mb-8">
                From a sparse regional collective of 50 farmers, to a multi-billion scale enterprise serving the entire state.
              </p>
              <div className="hidden lg:block w-24 h-1 bg-gradient-to-r from-blue-600 to-transparent rounded-full"></div>
            </div>

            <div className="lg:w-2/3">
              <div className="space-y-12">

                <div className="flex gap-8 group">
                  <div className="flex flex-col items-center pt-2">
                    <div className="w-5 h-5 bg-blue-500 rounded-full ring-4 ring-blue-500/20 group-hover:scale-125 group-hover:ring-blue-500/40 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.6)] z-10"></div>
                    <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-slate-800 -mb-12 mt-2 z-0"></div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">1980 <span className="text-xl font-bold text-slate-500 ml-4 tracking-normal">Foundation</span></h3>
                    <p className="text-lg text-slate-400 leading-relaxed font-medium bg-slate-800/50 p-6 rounded-3xl border border-slate-800/50 backdrop-blur-sm group-hover:border-slate-700 transition-colors">
                      Established under cooperative laws unifying merely 50 local farmers, laying the immovable socio-economic groundwork for a revolution.
                    </p>
                  </div>
                </div>

                <div className="flex gap-8 group">
                  <div className="flex flex-col items-center pt-2">
                    <div className="w-5 h-5 bg-blue-500 rounded-full ring-4 ring-blue-500/20 group-hover:scale-125 group-hover:ring-blue-500/40 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.6)] z-10"></div>
                    <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-slate-800 -mb-12 mt-2 z-0"></div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">1995 <span className="text-xl font-bold text-slate-500 ml-4 tracking-normal">Infrastructure</span></h3>
                    <p className="text-lg text-slate-400 leading-relaxed font-medium bg-slate-800/50 p-6 rounded-3xl border border-slate-800/50 backdrop-blur-sm group-hover:border-slate-700 transition-colors">
                      Commissioned our first fully automated, high-capacity centralized plant engineered specifically to exponentially scale mass procurement.
                    </p>
                  </div>
                </div>

                <div className="flex gap-8 group">
                  <div className="flex flex-col items-center pt-2">
                    <div className="w-5 h-5 bg-white rounded-full ring-4 ring-white/30 group-hover:scale-125 transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.8)] z-10"></div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Today <span className="text-xl font-bold text-blue-400 ml-4 tracking-normal">Digitization</span></h3>
                    <p className="text-lg text-slate-300 leading-relaxed font-medium bg-blue-900/20 p-6 rounded-3xl border border-blue-800/30 backdrop-blur-sm shadow-xl">
                      Serving millions daily through totally integrated digital SaaS portals, real-time nanosecond-tracking, and zero-downtime logistics frameworks.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Compliance Information */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Policies & Compliance</h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium">We operate utilizing strictly transparent frameworks, fiercely regulated by ethical commitments to absolute quality.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.15)] hover:border-emerald-200 transition-all duration-500 group flex items-start gap-8">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white text-emerald-600 transition-colors duration-500">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Absolute Quality</h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">Uncompromising obedience to FSSAI protocols. Every singular batch survives instantly 24 unique chemical checks natively.</p>
                <Link href="#" className="inline-flex items-center text-emerald-600 font-bold hover:text-emerald-700 transition-colors group/link">
                  View Quality Standards <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 shadow-lg hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.3)] hover:border-blue-800 transition-all duration-500 group flex items-start gap-8">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors duration-500">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Legal Transparency</h3>
                <p className="text-slate-400 font-medium leading-relaxed mb-6">Guarding user data protection rigorously. Modern encryptions protect farmer subsidies completely natively.</p>
                <div className="flex gap-6">
                  <Link href="/privacy" className="inline-flex items-center text-slate-300 font-bold hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="inline-flex items-center text-slate-300 font-bold hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
