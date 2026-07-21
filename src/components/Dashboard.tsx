import React from 'react';
import { Users, UserCheck, Building2, UserPlus, Sparkles, UserX } from 'lucide-react';
import { DashboardStats } from '../types';

interface DashboardProps {
  stats: DashboardStats;
  onQuickFilterGender?: (gender: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, onQuickFilterGender }) => {
  const cards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users,
      color: 'from-blue-600 to-indigo-600',
      textColor: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-500/10 dark:bg-blue-500/20',
      borderColor: 'border-blue-200 dark:border-blue-800/40',
      badge: 'All Enrolled',
    },
    {
      title: 'Male Students',
      value: stats.maleStudents,
      icon: UserCheck,
      color: 'from-cyan-600 to-blue-600',
      textColor: 'text-cyan-600 dark:text-cyan-400',
      bgColor: 'bg-cyan-500/10 dark:bg-cyan-500/20',
      borderColor: 'border-cyan-200 dark:border-cyan-800/40',
      badge: `${stats.totalStudents > 0 ? Math.round((stats.maleStudents / stats.totalStudents) * 100) : 0}% of Total`,
      onClick: () => onQuickFilterGender && onQuickFilterGender('Male'),
    },
    {
      title: 'Female Students',
      value: stats.femaleStudents,
      icon: UserCheck,
      color: 'from-purple-600 to-pink-600',
      textColor: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-500/10 dark:bg-purple-500/20',
      borderColor: 'border-purple-200 dark:border-purple-800/40',
      badge: `${stats.totalStudents > 0 ? Math.round((stats.femaleStudents / stats.totalStudents) * 100) : 0}% of Total`,
      onClick: () => onQuickFilterGender && onQuickFilterGender('Female'),
    },
    {
      title: 'Departments',
      value: stats.departmentsCount,
      icon: Building2,
      color: 'from-indigo-600 to-purple-600',
      textColor: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-500/10 dark:bg-indigo-500/20',
      borderColor: 'border-indigo-200 dark:border-indigo-800/40',
      badge: 'Active Wings',
    },
    {
      title: "Today's Registrations",
      value: stats.todayRegistrations,
      icon: UserPlus,
      color: 'from-emerald-600 to-teal-600',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-500/10 dark:bg-emerald-500/20',
      borderColor: 'border-emerald-200 dark:border-emerald-800/40',
      badge: stats.todayRegistrations > 0 ? 'New Today' : 'No New Today',
    },
  ];

  return (
    <section className="mb-8 no-print">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            System Analytics & Overview
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Real-time Statistics
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={card.onClick}
              className={`glass-panel rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer border ${card.borderColor} group relative overflow-hidden`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  {card.title}
                </span>
                <div
                  className={`p-2.5 rounded-xl ${card.bgColor} ${card.textColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {card.value}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {card.badge}
                </span>
              </div>

              {/* Progress bar visual indicator */}
              <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${card.color} transition-all duration-500 rounded-full`}
                  style={{
                    width: `${
                      stats.totalStudents > 0
                        ? Math.min(100, Math.max(15, (card.value / (stats.totalStudents || 1)) * 100))
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
