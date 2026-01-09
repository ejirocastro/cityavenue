'use client';

import { useEffect, useRef } from 'react';

export default function LampSection() {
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
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#EDE8E1] pt-48 pb-32 px-6 lg:px-12 opacity-0 translate-y-8 transition-all duration-1000"
    >
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-light mb-4">
            Don't Miss Out On Our Latest
          </h3>
          <h3 className="text-2xl md:text-3xl font-light mb-8">
            Updates And Exclusive Offers
          </h3>

          <button className="px-8 py-3 border border-black text-sm font-light tracking-wider hover:bg-black hover:text-white transition-all duration-300">
            SUBSCRIBE
          </button>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          {/* Column 1 */}
          <div className="space-y-4">
            <h4 className="text-sm font-normal tracking-wider mb-6">INFORMATION</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  OUTLET
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  SHOP
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  PROJECT
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h4 className="text-sm font-normal tracking-wider mb-6">SHIPPING</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  RETURNS
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  SHOP
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  LEGACY
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="text-sm font-normal tracking-wider mb-6">CONTACT US</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  EMAIL
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  STORE
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light hover:opacity-60 transition-opacity">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Empty for spacing */}
          <div></div>
        </div>

        {/* Bottom Info Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-t border-black/10 pt-8 gap-8">
          {/* Address */}
          <div className="text-sm font-light">
            <p>9 CLOUDESLEY ROAD,</p>
            <p>LONDON, N1 0EH</p>
          </div>

          {/* Phone */}
          <div className="text-sm font-light">
            <p>+ 44 (0) 20 7686 8700</p>
          </div>

          {/* Made in England */}
          <div className="text-sm font-light">
            <p>MADE IN ENGLAND</p>
          </div>
        </div>
      </div>
    </section>
  );
}
