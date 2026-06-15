"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";

const BANNER_PAGES = [
  "/about",
  "/products",
  "/services",
  "/news",
  "/tenders",
  "/gallery",
  "/contact",
  "/feedback"
];

const bannerData = {
  "/about": {
    title: "About Us",
    description: "Learn about the Milma Union's rich history, mission, and vision.",
    image: "/Images/about/aboutbanner.jpg"
  },
  "/products": {
    title: "Our Products",
    description: "Discover our wide range of fresh, healthy, and high-quality dairy products.",
    image: "/Images/products/productsbanner.jpg"
  },
  "/services": {
    title: "Services",
    description: "Explore the different services we provide to our farmers and the community.",
    image: "/Images/hero/milkpackets3.jpg"
  },
  "/news": {
    title: "News & Updates",
    description: "Stay up-to-date with the latest happenings at the Milma Union.",
    image: "/Images/hero/products6.jpg"
  },
  "/tenders": {
    title: "Tenders",
    description: "Access open tenders and partnership opportunities.",
    image: "/Images/tenders/tenderbaner.jpg"
  },
  "/gallery": {
    title: "Gallery",
    description: "A visual journey through our dairy plants, events, and community initiatives.",
    image: "/Images/hero/summerscoops.jpg"
  },
  "/contact": {
    title: "Contact Us",
    description: "Get in touch with us for any inquiries or support.",
    image: "/Images/about/aboutbanner.jpg"
  },
  "/feedback": {
    title: "Feedback & Grievances",
    description: "We value your input. Share your thoughts or issues to help us improve.",
    image: "/Images/tenders/tenderbaner.jpg"
  }
};

export function PageBanner() {
  const pathname = usePathname();

  // Find if the current pathname matches a banner page (including subpaths like /news/1)
  const matchedPath = BANNER_PAGES.find((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (!matchedPath) return null;

  const data = bannerData[matchedPath as keyof typeof bannerData];

  return (
    <div className="relative w-full h-48 md:h-64 lg:h-80 bg-slate-900 overflow-hidden flex items-center justify-center">
      <Image
        src={data.image}
        alt={data.title}
        fill
        className="object-cover"
        priority
      />
      {/* Gradients to ensure text readability */}
      <div className="absolute inset-0 bg-slate-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md">
          {data.title}
        </h1>
        <p className="text-base md:text-xl text-slate-200 drop-shadow-sm max-w-2xl mx-auto">
          {data.description}
        </p>
      </div>
    </div>
  );
}
