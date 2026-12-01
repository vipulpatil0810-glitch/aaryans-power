import React from 'react';
import { ShieldCheck, Award, Lock, CheckCircle } from 'lucide-react';

export default function ComplianceBadges() {
  const badges = [
    { title: "ISO 9001:2015", subtitle: "Quality Management Certified" },
    { title: "TRINETRA Safety", subtitle: "5-Layer Hydrogen Isolation" },
    { title: "Atmanirbhar DeepTech", subtitle: "100% Indigenous R&D Platform" },
    { title: "Zero-Emission", subtitle: "Green Energy Compliant" }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      {badges.map((badge, idx) => (
        <div key={idx} className="bg-slate-950/80 border border-slate-800/80 p-4 rounded-2xl flex items-center gap-3 backdrop-blur-md">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-mono font-bold text-xs text-white">{badge.title}</h5>
            <p className="text-[10px] font-mono text-slate-400">{badge.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}