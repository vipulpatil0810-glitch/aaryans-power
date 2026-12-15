import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Calculator, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenRoi }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PRODUCTS', path: '/products' },
    { name: 'FAQS', path: '/faqs' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#040810]/95 backdrop-blur-md border-b border-slate-800/80">
      {/* Top Announcement Bar */}
      <div className="bg-emerald-950/40 border-b border-emerald-500/20 py-1.5 px-4 text-center">
        <p className="text-[11px] font-mono text-emerald-400 tracking-wide">
          Driving Clean Energy &amp; Defense Tech under National Green Hydrogen Mission | Made in India
        </p>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-black tracking-wider text-white block leading-none">
              AARYANS POWER
            </span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase mt-1 block">
              HYDROGEN &amp; AEROSPACE INNOVATION
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.slice(0, 3).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-mono font-bold tracking-wider transition-colors ${
                isActive(link.path)
                  ? 'text-emerald-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* ROI Calculator Button */}
          <button
            type="button"
            onClick={onOpenRoi}
            className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700/80 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-400 text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-emerald-400" /> ROI CALCULATOR
          </button>

          {navLinks.slice(3).map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-mono font-bold tracking-wider transition-colors ${
                isActive(link.path)
                  ? 'text-emerald-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#060c18] border-b border-slate-800 px-4 pt-3 pb-5 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-xs font-mono font-bold tracking-wider ${
                isActive(link.path) ? 'text-emerald-400' : 'text-slate-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              if (onOpenRoi) onOpenRoi();
            }}
            className="w-full py-2.5 px-3 rounded-lg bg-slate-900 border border-slate-700 text-emerald-400 text-xs font-mono font-bold flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" /> ROI CALCULATOR
          </button>
        </div>
      )}
    </header>
  );
}