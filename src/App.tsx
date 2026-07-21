/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { StudentForm } from './components/StudentForm';
import { SearchFilterBar } from './components/SearchFilterBar';
import { StudentTable } from './components/StudentTable';
import { Pagination } from './components/Pagination';
import { StudentDetailModal } from './components/StudentDetailModal';
import { ConfirmModal } from './components/ConfirmModal';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';

import {
  Student,
  StudentFormData,
  FilterOptions,
  SortField,
  SortOrder,
  Toast,
} from './types';

import {
  loadStudentsFromStorage,
  saveStudentsToStorage,
  resetStorageToDefault,
  computeDashboardStats,
  getCurrentFormattedDateTime,
  validateStudentForm,
} from './utils/storage';

import {
  exportToPDF,
  exportToExcel,
  parseExcelImport,
  triggerPrint,
} from './utils/exportImport';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('sms_theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Main student records state
  const [students, setStudents] = useState<Student[]>(() => loadStudentsFromStorage());

  // Editing state
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Viewing modal state
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);

  // Confirm dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    action: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    action: () => {},
  });

  // Toasts state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Filtering & Sorting state
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    department: 'All',
    course: 'All',
    gender: 'All',
  });

  const [sortField, setSortField] = useState<SortField>('savedAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  // Selection state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Apply dark mode class to HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('sms_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('sms_theme', 'light');
    }
  }, [darkMode]);

  // Toast Helper
  const addToast = (title: string, message: string, type: Toast['type'] = 'success') => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    const newToast: Toast = { id, title, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Dashboard Stats
  const stats = useMemo(() => computeDashboardStats(students), [students]);

  // Filtered and Sorted Students
  const filteredStudents = useMemo(() => {
    return students
      .filter((std) => {
        // Search Query (Name or Roll Number)
        const q = filters.searchQuery.toLowerCase().trim();
        const matchesQuery =
          !q ||
          std.name.toLowerCase().includes(q) ||
          std.rollNumber.toLowerCase().includes(q) ||
          std.registrationNumber.toLowerCase().includes(q);

        // Department Filter
        const matchesDept =
          filters.department === 'All' || std.department === filters.department;

        // Course Filter
        const matchesCourse =
          filters.course === 'All' || std.course === filters.course;

        // Gender Filter
        const matchesGender =
          filters.gender === 'All' || std.gender === filters.gender;

        return matchesQuery && matchesDept && matchesCourse && matchesGender;
      })
      .sort((a, b) => {
        let valA: string | number = a[sortField] || '';
        let valB: string | number = b[sortField] || '';

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [students, filters, sortField, sortOrder]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(start, start + itemsPerPage);
  }, [filteredStudents, currentPage, itemsPerPage]);

  // Reset page on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, itemsPerPage]);

  // CRUD Operations
  const handleSaveStudent = (formData: StudentFormData) => {
    const validation = validateStudentForm(formData, students);
    if (!validation.isValid) {
      addToast('Validation Error', validation.errorMsg || 'Invalid form input.', 'error');
      return;
    }

    const newStudent: Student = {
      ...formData,
      id: `std_${Date.now()}`,
      savedAt: getCurrentFormattedDateTime(),
    };

    const updatedList = [newStudent, ...students];
    setStudents(updatedList);
    saveStudentsToStorage(updatedList);

    addToast(
      'Student Registered',
      `${newStudent.name} (${newStudent.rollNumber}) has been successfully saved.`
    );
  };

  const handleUpdateStudent = (id: string, formData: StudentFormData) => {
    const validation = validateStudentForm(formData, students, id);
    if (!validation.isValid) {
      addToast('Validation Error', validation.errorMsg || 'Invalid form input.', 'error');
      return;
    }

    const updatedList = students.map((std) =>
      std.id === id
        ? {
            ...formData,
            id,
            savedAt: getCurrentFormattedDateTime(), // Update saved timestamp
          }
        : std
    );

    setStudents(updatedList);
    saveStudentsToStorage(updatedList);
    setEditingStudent(null);

    addToast('Record Updated', `Student record for ${formData.name} updated successfully.`);
  };

  const handleDeleteStudent = (id: string) => {
    const target = students.find((s) => s.id === id);
    if (!target) return;

    setConfirmDialog({
      isOpen: true,
      title: 'Delete Student Record?',
      message: `Are you sure you want to permanently delete the record for ${target.name} (${target.rollNumber})? This action cannot be undone.`,
      action: () => {
        const updatedList = students.filter((s) => s.id !== id);
        setStudents(updatedList);
        saveStudentsToStorage(updatedList);
        setSelectedIds((prev) => prev.filter((i) => i !== id));
        if (editingStudent?.id === id) setEditingStudent(null);
        if (viewingStudent?.id === id) setViewingStudent(null);
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        addToast('Student Deleted', `Record for ${target.name} removed permanently.`, 'warning');
      },
    });
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;

    setConfirmDialog({
      isOpen: true,
      title: `Delete ${selectedIds.length} Selected Students?`,
      message: `Are you sure you want to delete ${selectedIds.length} selected student record(s)? This action cannot be reverted.`,
      action: () => {
        const updatedList = students.filter((s) => !selectedIds.includes(s.id));
        setStudents(updatedList);
        saveStudentsToStorage(updatedList);
        setSelectedIds([]);
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        addToast('Batch Deletion Complete', `${selectedIds.length} records deleted.`, 'warning');
      },
    });
  };

  const handleResetData = () => {
    setConfirmDialog({
      isOpen: true,
      title: 'Reset to Sample Data?',
      message: 'This will restore the original sample student records and overwrite current local storage data.',
      action: () => {
        const defaultData = resetStorageToDefault();
        setStudents(defaultData);
        setSelectedIds([]);
        setEditingStudent(null);
        setViewingStudent(null);
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        addToast('System Reset', 'Restored default sample student dataset.', 'info');
      },
    });
  };

  // Import / Export
  const handleExportPDF = () => {
    if (filteredStudents.length === 0) {
      addToast('Export Warning', 'No student records available to export.', 'warning');
      return;
    }
    exportToPDF(filteredStudents);
    addToast('Export PDF', `Exported ${filteredStudents.length} student records to PDF.`);
  };

  const handleExportExcel = () => {
    if (filteredStudents.length === 0) {
      addToast('Export Warning', 'No student records available to export.', 'warning');
      return;
    }
    exportToExcel(filteredStudents);
    addToast('Export Excel', `Exported ${filteredStudents.length} student records to Excel file.`);
  };

  const handleImportExcel = async (file: File) => {
    const result = await parseExcelImport(file);
    if (!result.success || !result.newStudents) {
      addToast('Import Failed', result.error || 'Failed to import Excel file.', 'error');
      return;
    }

    // Filter out duplicates based on Roll Number
    const existingRolls = new Set(students.map((s) => s.rollNumber.toLowerCase().trim()));
    const nonDuplicates = result.newStudents.filter(
      (s) => !existingRolls.has(s.rollNumber.toLowerCase().trim())
    );

    if (nonDuplicates.length === 0) {
      addToast('Import Warning', 'All imported rows already exist in the database.', 'warning');
      return;
    }

    const updatedList = [...nonDuplicates, ...students];
    setStudents(updatedList);
    saveStudentsToStorage(updatedList);

    addToast(
      'Import Successful',
      `Imported ${nonDuplicates.length} new student records from Excel file.`
    );
  };

  // Selection toggles
  const handleToggleSelectAll = () => {
    const allPaginatedIds = paginatedStudents.map((s) => s.id);
    const isAllSelected = allPaginatedIds.every((id) => selectedIds.includes(id));

    if (isAllSelected) {
      setSelectedIds((prev) => prev.filter((id) => !allPaginatedIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...allPaginatedIds])));
    }
  };

  const handleToggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans pb-10">
      
      {/* Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onResetData={handleResetData}
        totalStudents={students.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Dashboard Cards */}
        <Dashboard
          stats={stats}
          onQuickFilterGender={(gender) =>
            setFilters((prev) => ({ ...prev, gender: prev.gender === gender ? 'All' : gender }))
          }
        />

        {/* Student Registration Form */}
        <section className="mb-8">
          <StudentForm
            editingStudent={editingStudent}
            onSaveStudent={handleSaveStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </section>

        {/* Search, Filter, Sort & Export Actions */}
        <SearchFilterBar
          filters={filters}
          onFilterChange={setFilters}
          sortField={sortField}
          sortOrder={sortOrder}
          onSortChange={(field, order) => {
            setSortField(field);
            setSortOrder(order);
          }}
          onExportPDF={handleExportPDF}
          onExportExcel={handleExportExcel}
          onImportExcel={handleImportExcel}
          onPrint={triggerPrint}
          onResetFilters={() =>
            setFilters({ searchQuery: '', department: 'All', course: 'All', gender: 'All' })
          }
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={setItemsPerPage}
          totalFilteredRecords={filteredStudents.length}
        />

        {/* Student Records Table */}
        <section>
          <StudentTable
            students={paginatedStudents}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
            onViewStudent={(std) => setViewingStudent(std)}
            selectedIds={selectedIds}
            onToggleSelectAll={handleToggleSelectAll}
            onToggleSelectOne={handleToggleSelectOne}
            onBulkDelete={handleBulkDelete}
          />

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalRecords={filteredStudents.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </section>

      </main>

      {/* Footer */}
      <Footer totalStudents={students.length} />

      {/* Student View Modal */}
      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleEditStudent}
        onPrintSingle={() => triggerPrint()}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.action}
        onCancel={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Floating Toasts */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}
