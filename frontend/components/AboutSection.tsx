'use client';

import { useEffect, useRef } from 'react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('.fade-in');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#EDE8E1] py-32 px-6 lg:px-12 overflow-visible"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center items-center relative">
          {/* Center Content - Large Title */}
          <div className="fade-in opacity-0 translate-y-8 transition-all duration-1000">
            <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tighter leading-none">
              LIGHTING STRATEGIST
            </h2>

            <div className="mt-8 space-y-4">
              <p className="text-sm font-light leading-relaxed text-black/80 max-w-md">
                Founded with the vision to create products that inspire, our mission is to provide sophisticated solutions that elevate the everyday
              </p>

              <button className="mt-6 px-8 py-3 border border-black text-sm font-light tracking-wider hover:bg-black hover:text-white transition-all duration-300">
                Explore More →
              </button>
            </div>

            {/* Since badge */}
            <div className="mt-12 text-xs font-light tracking-widest text-black/60">
              SINCE 1663
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
