import React from 'react';
import {
  X,
  User,
  Hash,
  FileText,
  Building,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  MapPin,
  HeartHandshake,
  ShieldAlert,
  Printer,
  Edit,
  Clock,
  Award,
} from 'lucide-react';
import { Student } from '../types';

interface StudentDetailModalProps {
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
  onPrintSingle: (student: Student) => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  onClose,
  onEdit,
  onPrintSingle,
}) => {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in no-print">
      <div className="glass-panel bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 relative rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-blue-200 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
                {student.course} • {student.yearSemester}
              </span>
              <h3 className="text-2xl font-black mt-1 text-white">{student.name}</h3>
              <p className="text-xs text-blue-100/90 font-mono">
                Roll No: {student.rollNumber} | Reg No: {student.registrationNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Grid 1: Academic & Status */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-700/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <Building className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5" />
              <div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                  Department
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {student.department}
                </span>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5" />
              <div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                  Course & Semester
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {student.course} ({student.yearSemester})
                </span>
              </div>
            </div>
          </div>

          {/* Grid 2: Personal Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center">
              <User className="w-4 h-4 mr-1.5" /> Personal Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Gender</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.gender}</span>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Age</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.age} Years</span>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Date of Birth</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.dob || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Saved Timestamp</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.savedAt}</span>
              </div>
            </div>
          </div>

          {/* Grid 3: Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center">
              <Phone className="w-4 h-4 mr-1.5" /> Contact Information
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{student.mobileNumber}</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <Mail className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-slate-800 dark:text-slate-200">{student.email}</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span className="font-medium text-slate-800 dark:text-slate-200">{student.address || 'Address not provided'}</span>
              </div>
            </div>
          </div>

          {/* Grid 4: Guardian & Emergency */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center">
              <HeartHandshake className="w-4 h-4 mr-1.5" /> Guardian & Emergency Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Parent / Guardian Name</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.parentName || 'N/A'}</span>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Emergency Contact</span>
                <span className="font-bold text-rose-600 dark:text-rose-400 font-mono">{student.emergencyContact || 'N/A'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between rounded-b-3xl">
          <button
            onClick={() => onPrintSingle(student)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Student Card</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                onClose();
                onEdit(student);
              }}
              className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Record</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
