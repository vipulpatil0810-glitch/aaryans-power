import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages Import
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import RoiCalculatorPage from './pages/RoiCalculatorPage';

// Modals Import
import RoiCalculatorModal from './components/RoiCalculatorModal';
import DatasheetModal from './components/DatasheetModal';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [isRoiOpen, setIsRoiOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const [isLight, setIsLight] = useState(() => {
    return localStorage.getItem('aaryans_theme') === 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.add('aaryans-light');
      localStorage.setItem('aaryans_theme', 'light');
    } else {
      root.classList.remove('aaryans-light');
      localStorage.setItem('aaryans_theme', 'dark');
    }
  }, [isLight]);

  return (
    <div
      className={`relative min-h-screen font-sans selection:bg-emerald-500 selection:text-slate-950 transition-colors duration-300 ${
        isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
      }`}
    >
      {/* Subtle Hydrogen (H2) Engineering Grid & Ambient Glow Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      >
        {/* Soft Emerald / Cyan Ambient Glows */}
        <div
          className={`absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[140px] ${
            isLight ? 'bg-emerald-400/15' : 'bg-emerald-500/10'
          }`}
        />
        <div
          className={`absolute bottom-10 -right-24 w-[460px] h-[460px] rounded-full blur-[150px] ${
            isLight ? 'bg-cyan-400/15' : 'bg-cyan-500/10'
          }`}
        />

        {/* Subtle Technical Grid + H2 Molecule Motif */}
        <svg
          className={`w-full h-full ${
            isLight ? 'text-emerald-700/[0.06]' : 'text-emerald-400/[0.05]'
          }`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="h2-grid-pattern"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 120 0 L 0 0 0 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* Diatomic Hydrogen (H - H) Bond Motif */}
              <circle cx="32" cy="32" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="39" y1="32" x2="53" y2="32" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="60" cy="32" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <text
                x="26"
                y="35"
                fontSize="8"
                fontFamily="monospace"
                fill="currentColor"
              >
                H
              </text>
              <text
                x="54"
                y="35"
                fontSize="8"
                fontFamily="monospace"
                fill="currentColor"
              >
                H
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#h2-grid-pattern)" />
        </svg>
      </div>

      {/* Light Mode Styles */}
      {isLight && (
        <style>{`
          html.aaryans-light,
          html.aaryans-light body {
            background-color: #f8fafc !important;
            color: #0f172a !important;
          }
          html.aaryans-light .bg-slate-950,
          html.aaryans-light .bg-slate-950\\/95,
          html.aaryans-light .bg-slate-950\\/90,
          html.aaryans-light .bg-slate-950\\/80,
          html.aaryans-light .bg-slate-950\\/60,
          html.aaryans-light .bg-\\[\\#040810\\],
          html.aaryans-light .bg-\\[\\#040810\\]\\/95,
          html.aaryans-light .bg-\\[\\#030712\\],
          html.aaryans-light .bg-\\[\\#060c18\\],
          html.aaryans-light .bg-\\[\\#080f1e\\] {
            background-color: #ffffff !important;
          }
          html.aaryans-light .bg-slate-900,
          html.aaryans-light .bg-slate-900\\/90,
          html.aaryans-light .bg-slate-900\\/80,
          html.aaryans-light .bg-slate-900\\/50,
          html.aaryans-light .bg-slate-900\\/40,
          html.aaryans-light .bg-slate-900\\/30,
          html.aaryans-light .bg-slate-800,
          html.aaryans-light .bg-slate-800\\/80 {
            background-color: #f1f5f9 !important;
          }
          html.aaryans-light .bg-gradient-to-r,
          html.aaryans-light .bg-gradient-to-l,
          html.aaryans-light .bg-gradient-to-br,
          html.aaryans-light .bg-gradient-to-bl {
            background-image: linear-gradient(to right, #ecfdf5, #f1f5f9, #ffffff) !important;
          }
          html.aaryans-light .bg-gradient-to-t {
            background-image: linear-gradient(to top, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.15), transparent) !important;
          }
          html.aaryans-light .bg-emerald-950\\/40 {
            background-color: #ecfdf5 !important;
          }
          html.aaryans-light .text-white {
            color: #0f172a !important;
          }
          html.aaryans-light .text-slate-100,
          html.aaryans-light .text-slate-200 {
            color: #1e293b !important;
          }
          html.aaryans-light .text-slate-300 {
            color: #334155 !important;
          }
          html.aaryans-light .text-slate-400 {
            color: #475569 !important;
          }
          html.aaryans-light .text-slate-500 {
            color: #64748b !important;
          }
          html.aaryans-light .text-emerald-400,
          html.aaryans-light .text-emerald-300 {
            color: #059669 !important;
          }
          html.aaryans-light .bg-emerald-500,
          html.aaryans-light .bg-emerald-500 * {
            color: #ffffff !important;
          }
          html.aaryans-light .border-slate-800,
          html.aaryans-light .border-slate-800\\/90,
          html.aaryans-light .border-slate-800\\/80,
          html.aaryans-light .border-slate-800\\/60,
          html.aaryans-light .border-slate-700,
          html.aaryans-light .border-slate-700\\/80,
          html.aaryans-light .border-slate-700\\/60 {
            border-color: #cbd5e1 !important;
          }
        `}</style>
      )}

      {/* Top-Right Corner Theme Toggle Button */}
      <button
        type="button"
        onClick={() => setIsLight((prev) => !prev)}
        title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
        aria-label="Toggle Light or Dark Theme"
        className={`fixed top-3.5 right-3.5 z-50 px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 border shadow-lg backdrop-blur-md transition-all cursor-pointer ${
          isLight
            ? 'bg-white/95 text-slate-900 border-slate-300 hover:border-emerald-500'
            : 'bg-slate-900/95 text-slate-100 border-slate-700 hover:border-emerald-500/60'
        }`}
      >
        {isLight ? (
          <>
            <Moon className="w-3.5 h-3.5 text-slate-800" />
            <span>Dark</span>
          </>
        ) : (
          <>
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Light</span>
          </>
        )}
      </button>

      <div className="relative z-10">
        <Navbar
          onOpenRoi={() => setIsRoiOpen(true)}
          onOpenBrochure={() => setIsBrochureOpen(true)}
          onOpenQuote={() => setIsQuoteOpen(true)}
        />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenQuote={() => setIsQuoteOpen(true)}
                  onOpenBrochure={() => setIsBrochureOpen(true)}
                  onOpenRoi={() => setIsRoiOpen(true)}
                />
              }
            />
            <Route path="/products" element={<ProductsPage />} />
            <Route
              path="/products/:id"
              element={<ProductDetailPage onOpenQuote={() => setIsQuoteOpen(true)} />}
            />
            <Route path="/faqs" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/about"
              element={<AboutPage onOpenQuote={() => setIsQuoteOpen(true)} />}
            />
            <Route
              path="/roi-calculator"
              element={<RoiCalculatorPage onOpenQuote={() => setIsQuoteOpen(true)} />}
            />
          </Routes>
        </main>

        <Footer onOpenRoi={() => setIsRoiOpen(true)} />
      </div>

      {/* Modals */}
      <RoiCalculatorModal
        isOpen={isRoiOpen}
        onClose={() => setIsRoiOpen(false)}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />
      <DatasheetModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
      <InquiryModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </div>
  );
}