"use client";

import React, { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { defaultReviews } from "@/constants/default-reviews";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<any[]>(
    defaultReviews.map((rev) => ({
      id: rev.id,
      name: rev.name,
      otherInfo: rev.otherInfo,
      description: rev.description,
      sortOrder: rev.sortOrder,
    }))
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews");
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setReviews(json.data);
        }
      } catch (err) {
        console.warn("Failed to load reviews, using fallback:", err);
      }
    }
    loadReviews();
  }, []);

  // Automatic transition: slide from right to left every 4 seconds
  useEffect(() => {
    if (reviews.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  if (reviews.length === 0) return null;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-bg-light/30 border-t border-black/[0.02] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-[10px] font-extrabold tracking-[0.25em] text-accent-gold-dark uppercase block font-sans">
            Guest Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-serif text-primary tracking-tight">
            What Our Guests Say
          </h2>
          <div className="w-16 h-[2px] bg-accent-gold mx-auto mt-4" />
        </div>

        {/* Carousel Viewport */}
        <div className="relative w-full max-w-3xl overflow-hidden pt-4">
          
          {/* Quote Accent Icon */}
          <div className="absolute top-0 left-4 text-bg-tan/20 pointer-events-none">
            <Quote className="w-20 h-20 stroke-[1]" />
          </div>

          {/* Sliding Tray */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="w-full shrink-0 px-4 md:px-8 flex flex-col items-center text-center space-y-6"
              >
                {/* Star Ratings */}
                <div className="flex items-center space-x-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-base md:text-lg text-primary font-serif italic font-light leading-relaxed max-w-2xl">
                  "{rev.description}"
                </blockquote>

                {/* Reviewer Meta Info */}
                <div className="space-y-1">
                  <cite className="not-italic text-sm font-extrabold text-primary font-sans uppercase tracking-wider block">
                    {rev.name}
                  </cite>
                  {rev.otherInfo && (
                    <span className="text-[10px] text-text-muted tracking-wide font-sans block">
                      {rev.otherInfo}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot Indicators */}
        {reviews.length > 1 && (
          <div className="flex items-center justify-center space-x-2 pt-4">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? "w-6 bg-accent-gold" : "w-2 bg-black/[0.15] hover:bg-black/35"
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
