import React from 'react';
import { GraduationCap, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  totalStudents: number;
}

export const Footer: React.FC<FooterProps> = ({ totalStudents }) => {
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md py-6 px-4 no-print transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        
        {/* Left: Copyright */}
        <div className="flex items-center space-x-2">
          <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Student Management System
          </span>
          <span>© {new Date().getFullYear()} All Rights Reserved.</span>
        </div>

        {/* Center: System Status */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Local Storage Active ({totalStudents} Records)</span>
          </div>
          <span>•</span>
          <span>Production Ready</span>
        </div>

        {/* Right: Craft note */}
        <div className="flex items-center space-x-1">
          <span>Designed with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          <span>for Educational Excellence</span>
        </div>

      </div>
    </footer>
  );
};
