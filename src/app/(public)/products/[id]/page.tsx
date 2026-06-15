import Link from "next/link";
import { ArrowLeft, ShoppingCart, Info, Activity } from "lucide-react";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col min-h-screen py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/products" className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors mb-10 font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Products
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="bg-slate-50 rounded-3xl aspect-[4/3] flex items-center justify-center border border-slate-100 shadow-inner overflow-hidden">
            <span className="text-slate-300 font-bold text-2xl">Standardized Milk Product Image</span>
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-sm text-blue-600 font-bold uppercase tracking-widest mb-3">Fresh Milk</div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Standardized Milk 500ml</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-extrabold text-blue-600">₹25.00</span>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">In Stock</span>
            </div>
            
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Our standardized milk is pasteurized and homogenized, providing a rich, creamy taste while ensuring optimal nutrition. Sourced directly from local farmers and processed under strict quality control.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Activity className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Nutritional Information</h3>
                  <p className="text-sm text-slate-500 mt-1">Fat: 4.5% | SNF: 8.5% | Energy: 73 kcal per 100ml</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Info className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Storage Instructions</h3>
                  <p className="text-sm text-slate-500 mt-1">Keep refrigerated continuously under 4°C. Boil before consumption.</p>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-slate-100 flex gap-4">
              <button className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:bg-blue-700 transition-all flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 mr-2" /> Add to Order Enquiries
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
