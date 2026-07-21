import React, { useRef } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  FileSpreadsheet,
  FileCheck,
  Printer,
  Upload,
  RotateCcw,
} from 'lucide-react';
import { FilterOptions, SortField, SortOrder, DEPARTMENTS, COURSES } from '../types';

interface SearchFilterBarProps {
  filters: FilterOptions;
  onFilterChange: (newFilters: FilterOptions) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
  onImportExcel: (file: File) => void;
  onPrint: () => void;
  onResetFilters: () => void;
  itemsPerPage: number;
  onItemsPerPageChange: (num: number) => void;
  totalFilteredRecords: number;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  filters,
  onFilterChange,
  sortField,
  sortOrder,
  onSortChange,
  onExportPDF,
  onExportExcel,
  onImportExcel,
  onPrint,
  onResetFilters,
  itemsPerPage,
  onItemsPerPageChange,
  totalFilteredRecords,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, searchQuery: e.target.value });
  };

  const handleDeptChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, department: e.target.value });
  };

  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, course: e.target.value });
  };

  const handleSortFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as SortField, sortOrder);
  };

  const toggleSortOrder = () => {
    onSortChange(sortField, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImportExcel(e.target.files[0]);
      e.target.value = ''; // Reset file input
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-4 shadow-md border border-slate-200/80 dark:border-slate-800 space-y-4 no-print mb-6">
      
      {/* Top Row: Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        
        {/* Search by Name or Roll Number */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={handleSearchInput}
            placeholder="Search by Name or Roll No..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
          />
        </div>

        {/* Filter by Department */}
        <div className="relative">
          <Filter className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <select
            value={filters.department}
            onChange={handleDeptChange}
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by Course */}
        <div>
          <select
            value={filters.course}
            onChange={handleCourseChange}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
          >
            <option value="All">All Courses</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Sort selector & Order toggle */}
        <div className="flex items-center space-x-2">
          <select
            value={sortField}
            onChange={handleSortFieldChange}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
          >
            <option value="name">Sort by Name</option>
            <option value="rollNumber">Sort by Roll Number</option>
            <option value="savedAt">Sort by Date Added</option>
            <option value="department">Sort by Department</option>
            <option value="age">Sort by Age</option>
          </select>

          <button
            onClick={toggleSortOrder}
            className="p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
            title={`Toggle Sort Order (${sortOrder === 'asc' ? 'Ascending' : 'Descending'})`}
          >
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Bottom Row: Actions (Export, Import, Print, Page Size) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
        
        {/* Left: Total matching count & Page size */}
        <div className="flex items-center space-x-3 text-xs text-slate-600 dark:text-slate-400 font-medium">
          <span>
            Found <strong className="text-slate-900 dark:text-white">{totalFilteredRecords}</strong> students
          </span>

          <span className="text-slate-300 dark:text-slate-700">|</span>

          <div className="flex items-center space-x-1.5">
            <span>Show:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
              className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-slate-200 font-semibold"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          {(filters.searchQuery || filters.department !== 'All' || filters.course !== 'All') && (
            <button
              onClick={onResetFilters}
              className="flex items-center space-x-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* Right: Export & Import buttons */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* PDF Export */}
          <button
            onClick={onExportPDF}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-all active:scale-95 shadow-sm"
          >
            <FileCheck className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span>Export PDF</span>
          </button>

          {/* Excel Export */}
          <button
            onClick={onExportExcel}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all active:scale-95 shadow-sm"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Export Excel</span>
          </button>

          {/* Import Excel */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelected}
            accept=".xlsx, .xls, .csv"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-all active:scale-95 shadow-sm"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Import Excel</span>
          </button>

          {/* Print Button */}
          <button
            onClick={onPrint}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print List</span>
          </button>

        </div>

      </div>

    </div>
  );
};
