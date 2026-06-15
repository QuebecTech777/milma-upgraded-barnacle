"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Empowering Milk Producers,\nEnriching Lives.",
    description: "The official portal for the Milk Producers Union. Access services, stay updated on the latest news, and seamlessly apply for agency partnerships and internships.",
    primaryAction: { label: "Apply for Agency", href: "/portal/agency" },
    secondaryAction: { label: "Learn More", href: "/about" },
    image: "/Images/hero/milkpackets3.jpg",
  },
  {
    id: 2,
    title: "Uncompromising Quality,\nEvery Single Drop.",
    description: "State-of-the-art facilities ensuring the highest standards of safety, hygiene, and nutrition for your family.",
    primaryAction: { label: "Our Facilities", href: "/facilities" },
    secondaryAction: { label: "Quality Standards", href: "/quality" },
    image: "/Images/hero/products6.jpg",
  },
  {
    id: 3,
    title: "Join Our Growing\nDairy Community.",
    description: "Explore career opportunities, participate in dairy visits, and become an integral part of our extensive network.",
    primaryAction: { label: "Career Paths", href: "/portal/recruitment" },
    secondaryAction: { label: "Schedule Visit", href: "/portal/visit" },
    image: "/Images/hero/summerscoops.jpg",
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white min-h-[90vh] flex items-center pt-16">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
          {/* Background Gradients for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-slate-900/20 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10 pointer-events-none"></div>
        </motion.div>
      </AnimatePresence>

      <div className="container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-[-2rem]"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 leading-[1.15] text-white drop-shadow-lg whitespace-pre-line">
                {slides[currentSlide].title}
              </h1>
              <p className="text-base md:text-lg text-slate-200 mb-8 max-w-xl leading-relaxed drop-shadow-md">
                {slides[currentSlide].description}
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <Link
                  href={slides[currentSlide].primaryAction.href}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-full shadow-[0_0_40px_-10px_rgba(37,99,235,0.8)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(37,99,235,1)]"
                >
                  {slides[currentSlide].primaryAction.label}
                </Link>
                <Link
                  href={slides[currentSlide].secondaryAction.href}
                  className="px-8 py-4 bg-slate-800/50 hover:bg-slate-700 text-white font-semibold rounded-full backdrop-blur-md transition-all border border-slate-700 hover:border-slate-500 hover:shadow-lg"
                >
                  {slides[currentSlide].secondaryAction.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-24 left-0 right-0 z-30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "w-8 bg-blue-500" : "w-2 bg-slate-600 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-4">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-slate-700 backdrop-blur-md text-white transition-all hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-slate-700 backdrop-blur-md text-white transition-all hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
