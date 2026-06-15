"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShoppingCart, ShieldCheck, Droplet, Award, Leaf, Search } from 'lucide-react';

const categories = ["All", "Milk", "Milk Products", "Value-added Products"];

const mockProducts = [
  { id: 1, name: "Standardized Milk 500ml", category: "Milk", price: "₹25.00", desc: "Rich and creamy standardized milk for optimal nutrition.", stock: true, image: "/Images/products/milk/1XtKXeWpHxNA4D1xu4QX.jpg" },
  { id: 2, name: "Toned Milk 500ml", category: "Milk", price: "₹22.00", desc: "Nutritious toned milk perfect for daily consumption.", stock: true, image: "/Images/products/milk/LLugkSa16RcStlikYZV6.png" },
  { id: 3, name: "Double Toned Milk 500ml", category: "Milk", price: "₹21.00", desc: "Low fat double toned milk for a healthy lifestyle.", stock: true, image: "/Images/products/milk/OcDXueDoR1F5XgXwaUkT.png" },
  { id: 4, name: "Pure Ghee 500ml", category: "Milk Products", price: "₹350.00", desc: "Aromatic and traditional pure cow ghee.", stock: true, image: "/Images/products/ghee/C6PIUShvrX7cEUbCrOZu.png" },
  { id: 5, name: "Fresh Paneer 200g", category: "Milk Products", price: "₹85.00", desc: "Soft, malai-rich fresh paneer blocks.", stock: true, image: "/Images/products/Heat Acid Coagulated Products/RhicHrFvNExGr1gXLdKM.png" },
  { id: 6, name: "Curd (Set) 500g", category: "Milk Products", price: "₹35.00", desc: "Thick and natural set curd with active cultures.", stock: true, image: "/Images/products/skimmed milk curd/5eRXgX6uiHQOLxOrmn2T.png" },
  { id: 7, name: "Spiced Butter Milk 200ml", category: "Value-added Products", price: "₹15.00", desc: "Refreshing spiced buttermilk perfect for summer.", stock: true, image: "/Images/products/Refreshing Beverages/585Nc6BuG8rrRj4JkQRS.jpg" },
  { id: 8, name: "Mango Lassi 200ml", category: "Value-added Products", price: "₹30.00", desc: "Sweet and tangy mango lassi beverage.", stock: true, image: "/Images/products/Refreshing Beverages/Ytl05gnqwPEvDN5NTHL9.png" },
  { id: 9, name: "Milma Peda 250g", category: "Value-added Products", price: "₹120.00", desc: "Traditional sweet peda made with pure milk.", stock: true, image: "/Images/products/milk/ygKEodIFVWJrTiNJAX7w.jpg" },
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? mockProducts
    : mockProducts.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content */}
      <section className="py-12 lg:py-20 bg-slate-50 relative z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col items-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight text-center">Explore Our Categories</h2>

            {/* Category Navigation */}
            <div className="flex flex-wrap items-center justify-center gap-3 bg-white p-2 rounded-3xl shadow-sm border border-slate-100">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${activeCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link href={`/products/${product.id}`} key={product.id} className="group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] transition-all duration-300 hover:-translate-y-2">

                {/* Product Image Area */}
                <div className="relative h-64 bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
                  <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full z-10 shadow-sm">
                    {product.stock ? 'In Stock' : 'Out of Stock'}
                  </div>
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200/50 z-10 uppercase tracking-widest shadow-sm">
                    {product.category}
                  </div>

                  {/* Decorative Background Blob */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

                  {/* Product Image */}
                  <div className="w-32 h-32 md:w-40 md:h-40 bg-white shadow-sm border border-slate-100 rounded-2xl flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                    {product.image ? (
                        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 128px, 160px" className="object-contain p-2" />
                    ) : (
                        <Droplet className="w-10 h-10 text-blue-200" />
                    )}
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-8 flex flex-col flex-grow relative bg-white">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {product.desc}
                  </p>

                  <div className="flex items-end justify-between mt-auto gap-4 pt-6 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-widest block mb-1">Price</span>
                      <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{product.price}</span>
                    </div>
                    <button className="h-12 w-12 rounded-full bg-slate-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors focus:ring-2 focus:ring-blue-600 focus:outline-none focus:ring-offset-2">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-500">We couldn't find any products in this category at the moment.</p>
              <button
                onClick={() => setActiveCategory("All")}
                className="mt-6 px-6 py-3 bg-blue-50 text-blue-600 font-bold rounded-full hover:bg-blue-100 transition-colors"
              >
                View all categories
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
