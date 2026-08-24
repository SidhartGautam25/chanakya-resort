"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const GALLERY_PREVIEW_IMAGES = [
  "/hero/hero-image-1.avif",
  "/hero/hero-image-2.jpg",
  "/hero/hero-image-3.jpg",
  "/hero/hero-image-4.jpg",
  "/hero/family-delux-triple-bed-room-3.jpg",
  "/hero/room-1.avif",
];

export default function GallerySection() {
  const [centerIdx, setCenterIdx] = useState(1);

  const handlePrev = () => {
    setCenterIdx((prev) => (prev - 1 + GALLERY_PREVIEW_IMAGES.length) % GALLERY_PREVIEW_IMAGES.length);
  };

  const handleNext = () => {
    setCenterIdx((prev) => (prev + 1) % GALLERY_PREVIEW_IMAGES.length);
  };

  const getLeftIdx = () => (centerIdx - 1 + GALLERY_PREVIEW_IMAGES.length) % GALLERY_PREVIEW_IMAGES.length;
  const getRightIdx = () => (centerIdx + 1) % GALLERY_PREVIEW_IMAGES.length;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-bg-light/40 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-extrabold tracking-[0.25em] text-accent-gold-dark uppercase block font-sans">
            Luxury Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-serif text-primary tracking-tight">
            Interior Gallery
          </h2>
          <div className="w-16 h-[2px] bg-accent-gold mx-auto mt-4" />
        </div>

        {/* 3-Image Sliding Stage */}
        <div className="w-full flex items-center justify-center gap-4 sm:gap-6 md:gap-8 pt-4 relative max-w-5xl">
          
          {/* Left Preview Image */}
          <div className="hidden md:block w-1/4 aspect-[4/3] relative rounded-2xl overflow-hidden opacity-40 hover:opacity-50 transition-all duration-500 cursor-pointer" onClick={handlePrev}>
            <Image
              src={GALLERY_PREVIEW_IMAGES[getLeftIdx()]}
              alt="Interior Preview Left"
              fill
              className="object-cover"
              sizes="20vw"
            />
            <div className="absolute inset-0 bg-footer-bg/30" />
          </div>

          {/* Center Main Image with Controls */}
          <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-bg-tan/20 transition-all duration-500">
            <Image
              src={GALLERY_PREVIEW_IMAGES[centerIdx]}
              alt="Interior Gallery Main"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
            
            {/* Overlay Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-primary flex items-center justify-center shadow-lg transition-all hover:scale-115 active:scale-95 cursor-pointer z-10"
              title="Previous Image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-primary flex items-center justify-center shadow-lg transition-all hover:scale-115 active:scale-95 cursor-pointer z-10"
              title="Next Image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right Preview Image */}
          <div className="hidden md:block w-1/4 aspect-[4/3] relative rounded-2xl overflow-hidden opacity-40 hover:opacity-50 transition-all duration-500 cursor-pointer" onClick={handleNext}>
            <Image
              src={GALLERY_PREVIEW_IMAGES[getRightIdx()]}
              alt="Interior Preview Right"
              fill
              className="object-cover"
              sizes="20vw"
            />
            <div className="absolute inset-0 bg-footer-bg/30" />
          </div>
        </div>

        {/* Fullscreen Button */}
        <div className="pt-6">
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer font-sans"
          >
            FullScreen Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
