import { Student, StudentFormData, DashboardStats } from '../types';
import { INITIAL_STUDENTS } from '../data/initialData';

const STORAGE_KEY = 'sms_student_records_v1';

export const loadStudentsFromStorage = (): Student[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      // First time initialization
      saveStudentsToStorage(INITIAL_STUDENTS);
      return INITIAL_STUDENTS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading localStorage:', err);
    return INITIAL_STUDENTS;
  }
};

export const saveStudentsToStorage = (students: Student[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
};

export const resetStorageToDefault = (): Student[] => {
  saveStudentsToStorage(INITIAL_STUDENTS);
  return INITIAL_STUDENTS;
};

export const computeDashboardStats = (students: Student[]): DashboardStats => {
  const totalStudents = students.length;
  const maleStudents = students.filter((s) => s.gender === 'Male').length;
  const femaleStudents = students.filter((s) => s.gender === 'Female').length;
  const otherStudents = students.filter((s) => s.gender === 'Other').length;

  const uniqueDepartments = new Set(students.map((s) => s.department.trim()));
  const departmentsCount = uniqueDepartments.size;

  // Check today's date
  const todayStr = new Date().toLocaleDateString();
  const todayRegistrations = students.filter((s) => {
    try {
      const studentDate = new Date(s.savedAt).toLocaleDateString();
      return studentDate === todayStr;
    } catch {
      return false;
    }
  }).length;

  return {
    totalStudents,
    maleStudents,
    femaleStudents,
    otherStudents,
    departmentsCount,
    todayRegistrations,
  };
};

export const getCurrentFormattedDateTime = (): string => {
  return new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

export const validateStudentForm = (
  formData: StudentFormData,
  existingStudents: Student[],
  editingId?: string | null
): { isValid: boolean; errorMsg?: string } => {
  if (!formData.name.trim()) {
    return { isValid: false, errorMsg: 'Student Name is required.' };
  }
  if (!formData.rollNumber.trim()) {
    return { isValid: false, errorMsg: 'Roll Number is required.' };
  }
  if (!formData.registrationNumber.trim()) {
    return { isValid: false, errorMsg: 'Registration Number is required.' };
  }
  if (!formData.department) {
    return { isValid: false, errorMsg: 'Department selection is required.' };
  }
  if (!formData.course) {
    return { isValid: false, errorMsg: 'Course selection is required.' };
  }
  if (!formData.yearSemester) {
    return { isValid: false, errorMsg: 'Year/Semester is required.' };
  }
  if (!formData.mobileNumber.trim()) {
    return { isValid: false, errorMsg: 'Mobile Number is required.' };
  }
  if (!formData.email.trim() || !formData.email.includes('@')) {
    return { isValid: false, errorMsg: 'A valid Email Address is required.' };
  }

  // Check unique Roll Number (prevent duplicates)
  const isDuplicateRoll = existingStudents.some(
    (s) =>
      s.rollNumber.toLowerCase().trim() === formData.rollNumber.toLowerCase().trim() &&
      s.id !== editingId
  );

  if (isDuplicateRoll) {
    return {
      isValid: false,
      errorMsg: `Roll Number "${formData.rollNumber}" is already registered for another student!`,
    };
  }

  return { isValid: true };
};
