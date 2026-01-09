'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[#171717] pt-24 pb-20 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Chandelier Image */}
          <div className="relative">
            <div className="relative">
              <div className="absolute top-0 right-0 md:right-12 text-xs font-light tracking-widest z-10 text-white/60">
                SINCE 1663
              </div>

              {/* Floating Chandelier Image */}
              <div className="mt-12 aspect-4/3 relative overflow-visible">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full animate-float">
                    <Image
                      src="/cityimage-removebg-preview.png"
                      alt="Gold Crystal Chandelier"
                      fill
                      className="object-contain drop-shadow-2xl"
                      quality={100}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Caption under image */}
            <p className="mt-6 text-sm font-light text-white/70 max-w-md">
              We are driven by a passion for perfection and a dedication to delivering exceptional quality
            </p>
          </div>

          {/* Right Column - Empty */}
          <div className="flex flex-col justify-start pt-8 lg:pt-0">
          </div>
        </div>

        {/* Bottom Section Labels */}
        <div className="mt-20 flex justify-between items-center border-t border-white/10 pt-8">
          <span className="text-sm font-light tracking-wider text-white">ABOUT</span>
          <span className="text-sm font-light tracking-wider text-white">CTO LIGHTING</span>
        </div>
      </div>
    </section>
  );
}
