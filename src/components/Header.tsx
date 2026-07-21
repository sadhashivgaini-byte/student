import React, { useState, useEffect } from 'react';
import { Sun, Moon, Clock, Calendar, GraduationCap, RefreshCw } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onResetData: () => void;
  totalStudents: number;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  onResetData,
  totalStudents,
}) => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white shadow-xl no-print">
      {/* Decorative ambient background glows */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Title & Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-inner">
              <GraduationCap className="w-8 h-8 text-blue-200" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
                  Student Management System
                </h1>
                <span className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs px-2.5 py-0.5 rounded-full font-medium">
                  v2.0 Active
                </span>
              </div>
              <p className="text-blue-100/80 text-xs sm:text-sm font-medium mt-0.5">
                Academic Administration & Student Records Portal
              </p>
            </div>
          </div>

          {/* Right Controls: Clock, Date, Theme & Reset */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Clock & Date Badge */}
            <div className="flex items-center bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 text-xs sm:text-sm font-medium shadow-sm space-x-3">
              <div className="flex items-center space-x-1.5 text-blue-200">
                <Clock className="w-4 h-4 text-cyan-300 animate-pulse" />
                <span className="font-mono text-white font-semibold">{formattedTime}</span>
              </div>
              <span className="text-white/30">|</span>
              <div className="flex items-center space-x-1.5 text-blue-100">
                <Calendar className="w-4 h-4 text-purple-200" />
                <span className="hidden sm:inline">{formattedDate}</span>
                <span className="sm:hidden">
                  {time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl border border-white/20 text-white transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-300" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-200" />
              )}
            </button>

            {/* Reset Data Button */}
            <button
              onClick={onResetData}
              className="flex items-center space-x-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl border border-white/20 text-xs font-medium text-white transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50"
              title="Reset sample data"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-200" />
              <span className="hidden sm:inline">Reset Sample Data</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
