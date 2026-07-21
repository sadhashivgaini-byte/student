import React, { useState, useEffect } from 'react';
import {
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
  Save,
  RotateCcw,
  Trash2,
  CheckCircle2,
  UserPlus,
  Edit,
  Sparkles,
} from 'lucide-react';
import { Student, StudentFormData, DEPARTMENTS, COURSES, SEMESTERS } from '../types';

interface StudentFormProps {
  editingStudent: Student | null;
  onSaveStudent: (data: StudentFormData) => void;
  onUpdateStudent: (id: string, data: StudentFormData) => void;
  onDeleteStudent: (id: string) => void;
  onCancelEdit: () => void;
}

const emptyForm: StudentFormData = {
  name: '',
  rollNumber: '',
  registrationNumber: '',
  department: DEPARTMENTS[0],
  course: COURSES[0],
  yearSemester: SEMESTERS[0],
  age: 20,
  gender: 'Male',
  dob: '',
  mobileNumber: '',
  email: '',
  address: '',
  parentName: '',
  emergencyContact: '',
};

export const StudentForm: React.FC<StudentFormProps> = ({
  editingStudent,
  onSaveStudent,
  onUpdateStudent,
  onDeleteStudent,
  onCancelEdit,
}) => {
  const [formData, setFormData] = useState<StudentFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof StudentFormData, string>>>({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        rollNumber: editingStudent.rollNumber,
        registrationNumber: editingStudent.registrationNumber,
        department: editingStudent.department,
        course: editingStudent.course,
        yearSemester: editingStudent.yearSemester,
        age: editingStudent.age,
        gender: editingStudent.gender,
        dob: editingStudent.dob,
        mobileNumber: editingStudent.mobileNumber,
        email: editingStudent.email,
        address: editingStudent.address,
        parentName: editingStudent.parentName,
        emergencyContact: editingStudent.emergencyContact,
      });
      setErrors({});
    } else {
      setFormData(emptyForm);
      setErrors({});
    }
  }, [editingStudent]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' ? Number(value) : value,
    }));
    // Clear error for edited field
    if (errors[name as keyof StudentFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleGenerateRoll = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const deptPrefix = formData.department.substring(0, 2).toUpperCase();
    setFormData((prev) => ({
      ...prev,
      rollNumber: `${deptPrefix}2026${randomNum}`,
      registrationNumber: `REG2026${Math.floor(10000 + Math.random() * 90000)}`,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      onUpdateStudent(editingStudent.id, formData);
    } else {
      onSaveStudent(formData);
    }
  };

  const handleClear = () => {
    setFormData(emptyForm);
    setErrors({});
    if (editingStudent) {
      onCancelEdit();
    }
  };

  const handleDelete = () => {
    if (editingStudent) {
      onDeleteStudent(editingStudent.id);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all no-print">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
            {editingStudent ? <Edit className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {editingStudent ? 'Update Student Record' : 'Student Registration Form'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {editingStudent
                ? `Modifying entry for ${editingStudent.rollNumber}`
                : 'Fill in the required academic and personal details'}
            </p>
          </div>
        </div>

        {!editingStudent && (
          <button
            type="button"
            onClick={handleGenerateRoll}
            className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Auto-Gen Identifiers</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Basic & Academic Information */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center space-x-1">
            <GraduationCap className="w-4 h-4 mr-1" /> Academic Details
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Student Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Student Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Aarav Sharma"
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Roll Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Roll Number (Unique) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Hash className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="e.g. CS2026001"
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all font-mono"
                />
              </div>
            </div>

            {/* Registration Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Registration Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="e.g. REG20269821"
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all font-mono"
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Building className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Course */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Course <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <GraduationCap className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                >
                  {COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Year / Semester */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Year / Semester <span className="text-rose-500">*</span>
              </label>
              <select
                name="yearSemester"
                value={formData.yearSemester}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Personal Profile */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center space-x-1">
            <User className="w-4 h-4 mr-1" /> Personal Profile
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Age */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Age
              </label>
              <input
                type="number"
                name="age"
                min={15}
                max={60}
                value={formData.age}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Gender <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center space-x-4 pt-1">
                {(['Male', 'Female', 'Other'] as const).map((g) => (
                  <label key={g} className="inline-flex items-center space-x-1.5 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={formData.gender === g}
                      onChange={handleChange}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Date of Birth
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Mobile Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@university.edu"
                  required
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Address */}
            <div className="md:col-span-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Residential Address
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Full residence address"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Guardian & Emergency */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center space-x-1">
            <HeartHandshake className="w-4 h-4 mr-1" /> Guardian & Emergency Contacts
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Parent Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Parent / Guardian Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Emergency Contact */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Emergency Contact Number
              </label>
              <div className="relative">
                <ShieldAlert className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="+91 98765 43211"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          
          {/* Clear Form */}
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{editingStudent ? 'Cancel Edit' : 'Clear Form'}</span>
          </button>

          {/* Delete Student (Only when editing) */}
          {editingStudent && (
            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-all active:scale-95 shadow-sm"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Student</span>
            </button>
          )}

          {/* Save or Update Student */}
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Save className="w-4 h-4" />
            <span>{editingStudent ? 'Update Student' : 'Save Student'}</span>
          </button>

        </div>
      </form>
    </div>
  );
};
