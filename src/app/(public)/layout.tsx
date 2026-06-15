import { ReactNode } from "react";
import Link from "next/link";
import { Mountain, Megaphone, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageBanner } from "@/components/PageBanner";
import { Chatbot } from "@/components/Chatbot";
import { MobileNav } from "@/components/ui/MobileNav";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      {/* News Ticker */}
      <div className="bg-blue-600 text-white text-xs py-2 px-4 flex items-center justify-center font-medium shadow-inner relative z-50">
        <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-7xl mx-auto w-full">
          <Megaphone className="w-3.5 h-3.5 animate-pulse" />
          <span className="font-bold">Latest Updates:</span>
          <span className="opacity-90">New Digital Portal Launched for Faster Agency Processing!</span>
          <Link href="/news" className="underline underline-offset-2 hover:text-blue-200 transition-colors ml-1 font-semibold">
            Read all news
          </Link>
        </div>
      </div>

      <header className="sticky top-6 z-40 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 transition-all">
        <div className="flex h-16 lg:h-20 items-center justify-between rounded-full border border-slate-200/60 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 px-4 lg:px-8 shadow-xl shadow-slate-900/5">
          <div className="flex items-center h-full">
            <MobileNav />
            <Link href="/" className="mr-6 lg:mr-8 ml-2 lg:ml-0 flex items-center group h-full py-2 shrink-0">
              <img src="/logo/milmabrown.png" alt="Milma Logo" className="h-10 lg:h-12 w-auto object-contain group-hover:scale-105 transition-transform" />
            </Link>
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-[13px] xl:text-sm font-bold text-slate-700">
              <Link href="/about" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">About Us</Link>
              <Link href="/products" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Products</Link>
              <Link href="/services" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Services</Link>
              <Link href="/news" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">News</Link>
              <Link href="/tenders" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Tenders</Link>
              <Link href="/gallery" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Gallery</Link>
              <Link href="/contact" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Contact</Link>
              <Link href="/feedback" className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-blue-600 transition-all whitespace-nowrap">Feedback</Link>
            </nav>
          </div>
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-48 xl:w-56 rounded-full border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-4 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
              />
            </div>
            <Link href="/portal/dashboard" className="hidden lg:flex px-4 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors whitespace-nowrap items-center">
              Service Portal
            </Link>
            <Link href="/admin/dashboard" className="hidden lg:flex px-4 xl:px-6 py-2 xl:py-2.5 text-xs xl:text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap items-center">
              Admin Area
            </Link>
          </div>
        </div>
      </header>
      
      <Breadcrumbs />
      
      <main className="flex-1 bg-slate-50">
        <PageBanner />
        {children}
      </main>
      
      <footer className="border-t border-slate-200 py-12 bg-white px-4 md:px-8 text-slate-600 shadow-[0_-4px_25px_-5px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          <div className="flex flex-col space-y-4 max-w-xs shrink-0">
            <div className="flex items-center space-x-2">
              <img src="/logo/milmabrown.png" alt="Milma Logo" className="h-16 md:h-20 w-auto object-contain" />
            </div>
            <p className="text-sm leading-relaxed text-slate-500 font-medium mt-2">
              Empowering Milk Producers, Enriching Lives. Delivering uncompromised quality to our consumers while ensuring the prosperity of our farmers.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1fr_1fr_2fr_1.5fr] gap-x-8 gap-y-10 w-full mt-2">
            <div className="flex flex-col space-y-3 text-sm">
              <h4 className="text-slate-900 font-bold mb-2 tracking-tight">Explore</h4>
              <Link href="/about" className="hover:text-blue-600 font-medium transition-colors">About Us</Link>
              <Link href="/products" className="hover:text-blue-600 font-medium transition-colors">Products</Link>
              <Link href="/services" className="hover:text-blue-600 font-medium transition-colors">Services</Link>
              <Link href="/gallery" className="hover:text-blue-600 font-medium transition-colors">Gallery</Link>
            </div>
            <div className="flex flex-col space-y-3 text-sm">
              <h4 className="text-slate-900 font-bold mb-2 tracking-tight">Information</h4>
              <Link href="/news" className="hover:text-blue-600 font-medium transition-colors">News & Updates</Link>
              <Link href="/tenders" className="hover:text-blue-600 font-medium transition-colors">Tenders</Link>
              <Link href="/contact" className="hover:text-blue-600 font-medium transition-colors">Contact Us</Link>
              <Link href="/feedback" className="hover:text-blue-600 font-medium transition-colors">Feedback & Grievances</Link>
            </div>
            <div className="flex flex-col space-y-3 text-sm col-span-2 md:col-span-1 lg:col-span-1">
              <h4 className="text-slate-900 font-bold mb-2 tracking-tight">Service Portals</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 gap-y-3 gap-x-4">
                <Link href="/portal/agency" className="hover:text-blue-600 font-medium transition-colors shrink-0">Agency Apps</Link>
                <Link href="/portal/internship" className="hover:text-blue-600 font-medium transition-colors shrink-0">Internships</Link>
                <Link href="/portal/visit" className="hover:text-blue-600 font-medium transition-colors shrink-0">Dairy Visits</Link>
                <Link href="/portal/recruitment" className="hover:text-blue-600 font-medium transition-colors shrink-0">Recruitment</Link>
              </div>
            </div>
            <div className="flex flex-col space-y-3 text-sm col-span-2 md:col-span-3 lg:col-span-1 md:border-t lg:border-t-0 md:pt-6 lg:pt-0 border-slate-100">
              <h4 className="text-slate-900 font-bold mb-2 tracking-tight">Head Office</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                Milma Bhavan, Pattom P.O<br />
                Thiruvananthapuram - 695 004<br />
                Kerala, India
              </p>
              <div className="pt-2 text-slate-500 font-medium flex flex-col space-y-2">
                <p className="flex items-center gap-2"><span className="text-slate-400">T:</span> <a href="tel:+914712302222" className="hover:text-blue-600 transition-colors">+91 471 2302222</a></p>
                <p className="flex items-center gap-2"><span className="text-slate-400">E:</span> <a href="mailto:milma@milma.com" className="hover:text-blue-600 transition-colors">milma@milma.com</a></p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="text-sm text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} Milk Producers Union. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-slate-500 font-medium">
            <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}
