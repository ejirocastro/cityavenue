'use client';

export default function Footer() {
  return (
    <footer className="relative bg-[#EDE8E1] py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Large Brand Name */}
        <div className="mb-12">
          <h2 className="text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem] font-light tracking-tighter leading-none">
            LUMINATE
          </h2>
        </div>

        {/* Copyright and Legal */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-light text-black/60 border-t border-black/10 pt-8">
          <p>&copy; 2024 Luminate Lighting. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
