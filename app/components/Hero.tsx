"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Sparkles, ShieldCheck, Tag, Calendar, Download, Phone } from "lucide-react";
import { SITE } from "@/constants";

interface HeroProps {
  onOpenEnquiry: (projectName?: string) => void;
}

const featureIcons = {
  map: MapPin,
  sparkles: Sparkles,
  shield: ShieldCheck,
  tag: Tag,
} as const;

const heroCarouselImages = [
  "/hero/hero-image-1.avif",
  "/hero/hero-image-2.jpg",
  "/hero/hero-image-3.jpg",
  "/hero/hero-image-4.jpg",
];

export default function Hero({ onOpenEnquiry }: HeroProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % heroCarouselImages.length);
    }, 4000); // Auto rotate every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen lg:h-screen w-full flex items-center px-6 md:px-16 lg:px-24 py-28 lg:py-0 overflow-x-hidden bg-bg-light hero-gradient">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-bg-tan/30 opacity-60 pointer-events-none" />

      <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Copy & Calls to Action */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6">
          <span className="text-primary font-extrabold text-[10px] md:text-xs tracking-[0.25em] uppercase font-sans flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
            {SITE.hero.eyebrow}
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight font-serif text-primary leading-tight">
            {SITE.hero.headline}
          </h1>

          <p className="text-text-main/90 text-xs sm:text-sm md:text-base leading-relaxed font-medium max-w-xl">
            {SITE.hero.subheadline}
          </p>

          <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 md:flex md:flex-wrap md:items-center md:gap-x-5 md:gap-y-2.5 pt-1 text-text-main w-full">
            {SITE.hero.features.map((feature, idx) => {
              const Icon = featureIcons[feature.icon as keyof typeof featureIcons] || Sparkles;
              return (
                <React.Fragment key={feature.label}>
                  {idx > 0 && <span className="text-primary/20 hidden md:inline">|</span>}
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4 text-accent-gold flex-shrink-0" />
                    <span className="text-[10px] font-extrabold tracking-wider uppercase">{feature.label}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto pt-2">
            {SITE.hero.ctaButtons.map((cta) => (
              <button
                key={cta.label}
                onClick={() => onOpenEnquiry(cta.enquiryLabel)}
                className={
                  cta.label.includes("Book")
                    ? "w-full sm:w-auto justify-center px-5 py-3.5 bg-primary hover:bg-primary-hover text-white font-extrabold text-[10px] uppercase tracking-widest rounded-lg transition-all duration-300 shadow-md flex items-center space-x-2 cursor-pointer hover:scale-105"
                    : "w-full sm:w-auto justify-center px-5 py-3.5 bg-white/80 hover:bg-white text-primary border border-primary/20 hover:border-primary/40 font-extrabold text-[10px] uppercase tracking-widest rounded-lg transition-all duration-300 flex items-center space-x-2 cursor-pointer shadow-sm hover:scale-105"
                }
              >
                {cta.label.includes("Book") ? (
                  <Calendar className="w-3.5 h-3.5" />
                ) : cta.label.includes("Brochure") ? (
                  <Download className="w-3.5 h-3.5" />
                ) : (
                  <Phone className="w-3.5 h-3.5 text-accent-gold" />
                )}
                <span>{cta.label}</span>
              </button>
            ))}
          </div>

          <div className="glass-card-light rounded-xl p-4 md:p-5 w-full max-w-xl shadow-sm">
            <span className="block text-[9px] font-extrabold tracking-widest text-accent-gold-dark uppercase mb-2">
              {SITE.hero.locationsTitle}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[11px] font-bold text-text-main">
              {SITE.hero.locations.map((loc, idx) => (
                <React.Fragment key={loc.label}>
                  {idx > 0 && <span className="text-primary/20 hidden sm:inline">|</span>}
                  <button
                    className="flex items-center space-x-1 hover:text-primary transition-colors cursor-pointer"
                    onClick={() => onOpenEnquiry(loc.enquiryLabel)}
                  >
                    <MapPin className="w-3 h-3 text-accent-gold" />
                    <span>{loc.label}</span>
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Big Premium Image Carousel */}
        <div className="lg:col-span-6 w-full flex items-center justify-center">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-bg-tan">
            {/* Automatic Slide Images */}
            {heroCarouselImages.map((src, idx) => (
              <Image
                key={src}
                src={src}
                alt={`Resort View ${idx + 1}`}
                fill
                priority={idx === 0}
                className={`object-cover transition-all duration-1000 ease-in-out ${
                  idx === carouselIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
                }`}
              />
            ))}

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Slider Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-30">
              {heroCarouselImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === carouselIndex ? "bg-white scale-125 shadow-md" : "bg-white/50 hover:bg-white/80"
                  }`}
                  title={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
