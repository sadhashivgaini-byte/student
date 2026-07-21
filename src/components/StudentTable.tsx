import React from 'react';
import {
  Eye,
  Edit2,
  Trash2,
  User,
  Calendar,
  Building,
  Phone,
  CheckSquare,
  Square,
  AlertCircle,
} from 'lucide-react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  currentPage: number;
  itemsPerPage: number;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  onViewStudent: (student: Student) => void;
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelectOne: (id: string) => void;
  onBulkDelete: () => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({
  students,
  currentPage,
  itemsPerPage,
  onEditStudent,
  onDeleteStudent,
  onViewStudent,
  selectedIds,
  onToggleSelectAll,
  onToggleSelectOne,
  onBulkDelete,
}) => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const isAllSelected = students.length > 0 && students.every((s) => selectedIds.includes(s.id));

  return (
    <div className="glass-panel rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden mb-6">
      
      {/* Batch Actions Bar (when items are selected) */}
      {selectedIds.length > 0 && (
        <div className="bg-indigo-600 text-white px-6 py-2.5 flex items-center justify-between no-print animate-fade-in">
          <div className="flex items-center space-x-2 text-xs font-semibold">
            <CheckSquare className="w-4 h-4" />
            <span>{selectedIds.length} student(s) selected</span>
          </div>
          <button
            onClick={onBulkDelete}
            className="flex items-center space-x-1.5 px-3 py-1 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-bold transition-all shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Selected</span>
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <th className="py-3.5 px-4 w-10 no-print">
                <button
                  type="button"
                  onClick={onToggleSelectAll}
                  className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {isAllSelected ? (
                    <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>
              </th>
              <th className="py-3.5 px-3 w-14">S.No</th>
              <th className="py-3.5 px-4">Student Name</th>
              <th className="py-3.5 px-4">Roll No</th>
              <th className="py-3.5 px-4">Department</th>
              <th className="py-3.5 px-4">Course</th>
              <th className="py-3.5 px-4">Mobile</th>
              <th className="py-3.5 px-4">Saved Date & Time</th>
              <th className="py-3.5 px-4 text-center no-print">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs sm:text-sm">
            {students.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center text-slate-500 dark:text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <AlertCircle className="w-10 h-10 text-slate-300 dark:text-slate-700" />
                    <p className="text-base font-semibold">No Student Records Found</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      Try adjusting your search keywords or add a new student using the form above.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((student, idx) => {
                const serialNum = startIndex + idx + 1;
                const isSelected = selectedIds.includes(student.id);

                return (
                  <tr
                    key={student.id}
                    className={`transition-colors duration-150 hover:bg-indigo-50/50 dark:hover:bg-slate-800/50 ${
                      isSelected ? 'bg-indigo-50/70 dark:bg-slate-800/80' : ''
                    }`}
                  >
                    {/* Select Checkbox */}
                    <td className="py-3 px-4 no-print">
                      <button
                        type="button"
                        onClick={() => onToggleSelectOne(student.id)}
                        className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>

                    {/* Serial Number */}
                    <td className="py-3 px-3 font-semibold text-slate-500 dark:text-slate-400">
                      {serialNum}
                    </td>

                    {/* Student Name */}
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="block font-semibold">{student.name}</span>
                          <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {student.gender} • {student.yearSemester}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Roll Number */}
                    <td className="py-3 px-4 font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                      {student.rollNumber}
                    </td>

                    {/* Department */}
                    <td className="py-3 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {student.department}
                      </span>
                    </td>

                    {/* Course */}
                    <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                      {student.course}
                    </td>

                    {/* Mobile Number */}
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 font-mono text-xs">
                      {student.mobileNumber}
                    </td>

                    {/* Saved Date & Time */}
                    <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{student.savedAt}</span>
                      </div>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3 px-4 text-center no-print">
                      <div className="flex items-center justify-center space-x-1.5">
                        
                        {/* View Button */}
                        <button
                          onClick={() => onViewStudent(student)}
                          className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => onEditStudent(student)}
                          className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 transition-colors"
                          title="Edit Student"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => onDeleteStudent(student.id)}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
