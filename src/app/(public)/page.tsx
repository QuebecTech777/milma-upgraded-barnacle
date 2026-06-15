import Link from "next/link";
import { ArrowRight, FileText, Briefcase, MapPin, Search, MessageCircle, Plus, Leaf, UserCircle, Users, Smartphone, CreditCard } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { newsArticles } from "@/lib/data/news";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSlider />

      {/* Quick Actions / Services */}
      <section className="py-16 bg-slate-50 relative -mt-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <Link href="/auth/login?role=agent" className="group bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] border border-slate-200/80 transition-all duration-300 hover:-translate-y-2">
              <div className="h-14 w-14 bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-sm">
                <UserCircle className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Agent Login</h3>
              <p className="text-slate-500 mb-6 leading-relaxed">Access your authorized distributor portal safely.</p>
              <div className="flex items-center text-blue-600 font-bold text-sm">
                Login Now <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </Link>

            <Link href="/auth/login?role=society" className="group bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.15)] border border-slate-200/80 transition-all duration-300 hover:-translate-y-2">
              <div className="h-14 w-14 bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-sm">
                <Users className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Society Login</h3>
              <p className="text-slate-500 mb-6 leading-relaxed">Manage your cooperative union society dashboard.</p>
              <div className="flex items-center text-emerald-600 font-bold text-sm">
                Login Now <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </Link>

            <Link href="https://play.google.com/store/apps/details?id=com.milma.nanma" target="_blank" rel="noopener noreferrer" className="group bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] border border-slate-200/80 transition-all duration-300 hover:-translate-y-2">
              <div className="h-14 w-14 bg-gradient-to-br from-amber-100 to-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-sm">
                <Smartphone className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Nanma App</h3>
              <p className="text-slate-500 mb-6 leading-relaxed">Download our mobile app for farmers and consumers.</p>
              <div className="flex items-center text-amber-600 font-bold text-sm">
                Get App <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </Link>

            <Link href="/portal/payment" className="group bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)] border border-slate-200/80 transition-all duration-300 hover:-translate-y-2">
              <div className="h-14 w-14 bg-gradient-to-br from-purple-100 to-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-sm">
                <CreditCard className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Payment Gateway</h3>
              <p className="text-slate-500 mb-6 leading-relaxed">Securely process your enterprise and portal payments.</p>
              <div className="flex items-center text-purple-600 font-bold text-sm">
                Pay Securely <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* About Us Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100">
                  <img src="/Images/milma/HEAD-OFFICE.jpg" alt="Milma Facility" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full border-2 border-blue-100 -z-10"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-50 rounded-full -z-10"></div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Nourishing the state with Trust & Quality</h3>
              <p className="text-lg text-slate-500 mb-6 leading-relaxed">
                As a cooperative union, we have been at the forefront of the state's dairy revolution. We bring together millions of farmers across the region, empowering them with a robust infrastructure while delivering premium, uncompromised quality dairy products to our consumers.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-slate-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                  100% Cooperative Owned
                </li>
                <li className="flex items-center text-slate-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                  Pure, Fresh, and Adulteration-Free
                </li>
                <li className="flex items-center text-slate-700 font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                  Empowering rural economy
                </li>
              </ul>
              <div className="flex items-center">
                <Link href="/about" className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  Learn More Inside
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview (Re-designed layout from screenshot) */}
      <section className="py-24 lg:py-32 bg-white border-t border-slate-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 items-center relative z-10">
            {/* Column 1: Text & CTA */}
            <div className="flex flex-col items-start lg:pr-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-slate-200 bg-white shadow-sm mb-6 text-sm font-bold text-slate-700">
                <span>Our solutions</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-slate-900 mb-6 tracking-tight leading-[1.1] transition-all">
                Grow with us
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed font-medium mb-10 transition-all">
                We deliver end-to-end dairy solutions that combine traditional farming wisdom with modern innovation.
              </p>
              <Link href="/services" className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 text-center">
                Discover our solutions
              </Link>
            </div>

            {/* Columns 2-4: The Cards */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 relative">

              {/* Card 1 */}
              <div className="group relative h-[420px] rounded-[32px] overflow-hidden bg-slate-900 shadow-md hover:shadow-xl transition-all duration-500 border border-slate-200/50">
                <img src="/Images/services:home/procurement.jpg" alt="Procurement" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">Procurement & Distribution</h3>
                  <p className="text-slate-200 text-sm font-medium leading-relaxed line-clamp-3">
                    Seamless network ensuring fresh milk reaches from farmers to consumers efficiently.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group relative h-[420px] rounded-[32px] overflow-hidden bg-blue-900 shadow-md hover:shadow-xl transition-all duration-500 border border-slate-200/50">
                <img src="/Images/services:home/quality.jpg" alt="Quality Control" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/60 to-transparent flex flex-col justify-end p-6">
                  <div className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">Quality Control</h3>
                  <p className="text-slate-200 text-sm font-medium leading-relaxed line-clamp-3">
                    State-of-the-art testing facilities dedicated to maintaining uncompromising product standards.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="group relative h-[420px] rounded-[32px] overflow-hidden bg-slate-900 shadow-md hover:shadow-xl transition-all duration-500 border border-slate-200/50">
                <img src="/Images/services:home/farmer.jpg" alt="Farmer Assistance" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">Farmer Assistance</h3>
                  <p className="text-slate-200 text-sm font-medium leading-relaxed line-clamp-3">
                    Financial and veterinary support to empower our widespread community of milk producers.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Leadership Message</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Committed to Quality and Community</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                &quot;Our mission has always been to ensure the prosperity of our dairy farmers while delivering uncompromised quality to our consumers. We are embracing digital transformation to bring more transparency and efficiency to every aspect of our operations.&quot;
              </p>
              <div className="flex items-center gap-5 mb-8">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80" alt="Dr. R. K. Sharma" className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-[0_0_15px_rgba(0,0,0,0.1)]" />
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Dr. R. K. Sharma</h4>
                  <p className="text-blue-600 font-medium text-sm">Managing Director</p>
                </div>
              </div>
              <Link href="/messages" className="inline-flex items-center px-6 py-3 bg-blue-50 text-blue-700 font-semibold rounded-full hover:bg-blue-100 transition-colors">
                Read All Messages <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-slate-50 shadow-2xl overflow-hidden border border-slate-100 group">
                <img src="/Images/milma/milmaoffice.jpg" alt="Modern dairy facility" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute -bottom-6 -left-6 h-32 w-32 bg-blue-600 rounded-3xl -z-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* News Highlights */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Latest News & Updates</h2>
              <p className="text-slate-500 text-lg">Stay informed about our latest initiatives.</p>
            </div>
            <Link href="/news" className="hidden sm:inline-flex px-6 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-sm hover:shadow-md border border-slate-200 hover:border-blue-200 transition-all items-center">
              View All News <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsArticles.slice(0, 3).map((article) => (
              <div key={article.id} className="group bg-white rounded-3xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col hover:-translate-y-1">
                <div className="h-52 bg-slate-100 w-full relative overflow-hidden">
                  <img src={article.image} alt={article.category} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${article.tagColor}`}>{article.category}</span>
                    <span className="text-slate-400 text-sm font-medium">{article.date}</span>
                  </div>
                  <h3 className="font-extrabold text-xl text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">{article.title}</h3>
                  <p className="text-slate-500 flex-1 mb-6 line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                  <Link href={`/news/${article.id}`} className="text-blue-600 font-bold text-sm flex items-center group/link">
                    Read full story <ArrowRight className="ml-1.5 h-4 w-4 group-hover/link:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot Entry Point */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-105 hover:bg-blue-700 transition-all z-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
