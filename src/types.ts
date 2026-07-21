export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  registrationNumber: string;
  department: string;
  course: string;
  yearSemester: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  mobileNumber: string;
  email: string;
  address: string;
  parentName: string;
  emergencyContact: string;
  savedAt: string; // ISO string or formatted timestamp
}

export type StudentFormData = Omit<Student, 'id' | 'savedAt'>;

export interface DashboardStats {
  totalStudents: number;
  maleStudents: number;
  femaleStudents: number;
  otherStudents: number;
  departmentsCount: number;
  todayRegistrations: number;
}

export interface FilterOptions {
  searchQuery: string; // Search by name or roll number
  department: string;  // 'All' or specific department
  course: string;      // 'All' or specific course
  gender: string;      // 'All' or Male/Female/Other
}

export type SortField = 'name' | 'rollNumber' | 'savedAt' | 'department' | 'age';
export type SortOrder = 'asc' | 'desc';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Information Technology',
  'Business Administration',
  'Data Science & AI',
  'Electronics & Communication',
] as const;

export const COURSES = [
  'B.Tech',
  'B.Sc',
  'B.CA',
  'B.BA',
  'M.Tech',
  'M.Sc',
  'M.CA',
  'M.BA',
  'Ph.D',
] as const;

export const SEMESTERS = [
  '1st Year / Sem 1',
  '1st Year / Sem 2',
  '2nd Year / Sem 3',
  '2nd Year / Sem 4',
  '3rd Year / Sem 5',
  '3rd Year / Sem 6',
  '4th Year / Sem 7',
  '4th Year / Sem 8',
] as const;
