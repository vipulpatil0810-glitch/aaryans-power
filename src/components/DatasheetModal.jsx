import React from 'react';
import { X, FileText, Download } from 'lucide-react';

export default function DatasheetModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/AARYANS_POWER_Brochure.pdf';
    link.download = 'AARYANS_POWER_Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Download Brochure</h3>
          <p className="text-xs text-slate-400">
            Access technical documentation covering AARYA, SOHAM, MUKTI, BHAKTI, PRAGATI &amp; SHOONYA.
          </p>
        </div>

        <div className="space-y-3">
          <a
            href="/AARYANS_POWER_Brochure.pdf"
            download="AARYANS_POWER_Brochure.pdf"
            onClick={triggerDownload}
            className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download PDF Brochure
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold text-xs transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}