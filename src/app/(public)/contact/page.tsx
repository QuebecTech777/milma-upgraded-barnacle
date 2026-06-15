import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Contact Us</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">We are here to help. Reach out to our headquarters or respective units for any queries, support, or partnership information.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-1 space-y-8">
            {/* Headquarters Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full blur-[30px] -mr-10 -mt-10 group-hover:bg-blue-100 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 relative z-10 flex items-center">
                <MapPin className="w-5 h-5 text-blue-600 mr-2" /> Central Headquarters
              </h3>
              <ul className="space-y-4 relative z-10 text-slate-600 text-sm font-medium">
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 text-slate-400 mr-3 mt-0.5 shrink-0" />
                  <span>Milma Bhavan, Pattom P.O,<br/>Thiruvananthapuram - 695004</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <span>+91 471 2302222</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <a href="mailto:hq@milma.com" className="hover:text-blue-600 hover:underline">hq@milma.com</a>
                </li>
                <li className="flex items-center">
                  <Clock className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <span>Mon - Sat, 9:00 AM - 5:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Ernakulam Unit Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-[30px] -mr-10 -mt-10 group-hover:bg-emerald-100 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 relative z-10 flex items-center">
                <MapPin className="w-5 h-5 text-emerald-600 mr-2" /> Ernakulam Dairy
              </h3>
              <ul className="space-y-4 relative z-10 text-slate-600 text-sm font-medium">
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 text-slate-400 mr-3 mt-0.5 shrink-0" />
                  <span>Tripunithura Road, Vyttila,<br/>Kochi - 682019</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <span>+91 484 2304444</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <a href="mailto:ekm@milma.com" className="hover:text-blue-600 hover:underline">ekm@milma.com</a>
                </li>
              </ul>
            </div>

            {/* Kozhikode Unit Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full blur-[30px] -mr-10 -mt-10 group-hover:bg-amber-100 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 relative z-10 flex items-center">
                <MapPin className="w-5 h-5 text-amber-600 mr-2" /> Kozhikode Dairy
              </h3>
              <ul className="space-y-4 relative z-10 text-slate-600 text-sm font-medium">
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 text-slate-400 mr-3 mt-0.5 shrink-0" />
                  <span>Kunnamangalam P.O,<br/>Kozhikode - 673571</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <span>+91 495 2800444</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <a href="mailto:kzk@milma.com" className="hover:text-amber-600 hover:underline">kzk@milma.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8 h-full flex flex-col">
            {/* Interactive Google Map iframe */}
            <div className="bg-white rounded-3xl p-3 border border-slate-200 shadow-sm overflow-hidden h-80 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.7275005089333!2d76.9388339!3d8.5283439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbc6715fbaef%3A0xe542bb0deceb42e7!2sMilma%20Bhavan%2C%20Pattom%20PO%2C%20Thiruvananthapuram%2C%20Kerala%20695004!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: "1.5rem" }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full object-cover"
                title="Google Map showing Milma Headquarters"
              />
            </div>
          
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex-1">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Send us a Message</h2>
              <p className="text-slate-500 mb-8 font-medium">Fill out the form below and our team will get back to you within 24 hours.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
                    <input type="text" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input type="email" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Number</label>
                    <input type="tel" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                    <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition appearance-none cursor-pointer">
                      <option value="general">General Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="complaint">Complaint</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea rows={6} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none" placeholder="Type your message here..."></textarea>
                </div>
                
                <div className="pt-2">
                  <button type="button" className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5 transition-all w-full sm:w-auto">
                    <Send className="w-5 h-5 mr-3" /> Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
