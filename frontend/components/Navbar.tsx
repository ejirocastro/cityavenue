'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2a2a2a] backdrop-blur-sm border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl tracking-wider text-white italic" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              City Avenue
            </h1>
          </div>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <a
              href="#about"
              className="text-sm font-light tracking-wider hover:opacity-60 transition-opacity text-white"
            >
              ABOUT
            </a>
            <a
              href="#shop"
              className="text-sm font-light tracking-wider hover:opacity-60 transition-opacity text-white"
            >
              SHOP
            </a>
            <a
              href="#project"
              className="text-sm font-light tracking-wider hover:opacity-60 transition-opacity text-white"
            >
              PROJECT
            </a>
            <a
              href="#service"
              className="text-sm font-light tracking-wider hover:opacity-60 transition-opacity text-white"
            >
              SERVICE
            </a>
          </div>

          {/* Search Icon */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="hover:opacity-60 transition-opacity text-white"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className="w-full h-0.5 bg-white"></span>
              <span className="w-full h-0.5 bg-white"></span>
              <span className="w-full h-0.5 bg-white"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#171717] border-t border-white/10 p-6 animate-fadeIn">
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-none focus:outline-none focus:border-white/40 text-white placeholder:text-white/50"
              autoFocus
            />
          </div>
        </div>
      )}
    </nav>
  );
}
