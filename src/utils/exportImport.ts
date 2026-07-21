import { Student } from '../types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export const exportToPDF = (students: Student[]): void => {
  const doc = new jsPDF('landscape');

  // Title header
  doc.setFontSize(18);
  doc.setTextColor(30, 41, 59);
  doc.text('Student Management System - Student Records', 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated on: ${new Date().toLocaleString()} | Total Records: ${students.length}`, 14, 25);

  const tableRows = students.map((std, index) => [
    index + 1,
    std.name,
    std.rollNumber,
    std.registrationNumber,
    std.department,
    std.course,
    std.yearSemester,
    std.gender,
    std.mobileNumber,
    std.email,
    std.savedAt,
  ]);

  autoTable(doc, {
    startY: 30,
    head: [
      [
        '#',
        'Name',
        'Roll No',
        'Reg No',
        'Department',
        'Course',
        'Year/Sem',
        'Gender',
        'Mobile',
        'Email',
        'Saved Date & Time',
      ],
    ],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [79, 70, 229], // indigo blue/purple
      textColor: 255,
      fontSize: 9,
      fontStyle: 'bold',
    },
    bodyStyles: {
      fontSize: 8,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
  });

  doc.save(`Student_Records_${new Date().toISOString().slice(0, 10)}.pdf`);
};

export const exportToExcel = (students: Student[]): void => {
  const excelData = students.map((std, idx) => ({
    'S.No': idx + 1,
    'Student Name': std.name,
    'Roll Number': std.rollNumber,
    'Registration Number': std.registrationNumber,
    Department: std.department,
    Course: std.course,
    'Year / Semester': std.yearSemester,
    Age: std.age,
    Gender: std.gender,
    'Date of Birth': std.dob,
    'Mobile Number': std.mobileNumber,
    'Email Address': std.email,
    Address: std.address,
    'Parent/Guardian Name': std.parentName,
    'Emergency Contact': std.emergencyContact,
    'Saved Date & Time': std.savedAt,
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');

  XLSX.writeFile(
    workbook,
    `Student_List_${new Date().toISOString().slice(0, 10)}.xlsx`
  );
};

export const parseExcelImport = (
  file: File
): Promise<{ success: boolean; importedCount: number; newStudents?: Student[]; error?: string }> => {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        const jsonRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet);

        if (!jsonRows || jsonRows.length === 0) {
          return resolve({ success: false, importedCount: 0, error: 'The uploaded Excel file contains no rows.' });
        }

        const parsedList: Student[] = [];
        const now = new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: 'short',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });

        jsonRows.forEach((row, idx) => {
          const name = String(row['Student Name'] || row['Name'] || row['name'] || '').trim();
          const rollNumber = String(row['Roll Number'] || row['Roll No'] || row['rollNumber'] || `IMP${1000 + idx}`).trim();
          
          if (name) {
            parsedList.push({
              id: `imported_${Date.now()}_${idx}`,
              name,
              rollNumber,
              registrationNumber: String(row['Registration Number'] || row['Reg No'] || `REG${Date.now() + idx}`).trim(),
              department: String(row['Department'] || row['department'] || 'Computer Science & Engineering').trim(),
              course: String(row['Course'] || row['course'] || 'B.Tech').trim(),
              yearSemester: String(row['Year / Semester'] || row['Year/Sem'] || '1st Year / Sem 1').trim(),
              age: Number(row['Age'] || row['age'] || 20),
              gender: (['Male', 'Female', 'Other'].includes(String(row['Gender'])) ? String(row['Gender']) : 'Male') as 'Male' | 'Female' | 'Other',
              dob: String(row['Date of Birth'] || row['DOB'] || '2003-01-01').trim(),
              mobileNumber: String(row['Mobile Number'] || row['Mobile'] || '+91 90000 00000').trim(),
              email: String(row['Email Address'] || row['Email'] || `${name.toLowerCase().replace(/\s+/g, '.')}@student.edu`).trim(),
              address: String(row['Address'] || 'N/A').trim(),
              parentName: String(row['Parent/Guardian Name'] || row['Parent Name'] || 'Guardian').trim(),
              emergencyContact: String(row['Emergency Contact'] || '+91 90000 00001').trim(),
              savedAt: now,
            });
          }
        });

        if (parsedList.length === 0) {
          return resolve({ success: false, importedCount: 0, error: 'Could not parse any valid student rows.' });
        }

        resolve({ success: true, importedCount: parsedList.length, newStudents: parsedList });
      } catch (err) {
        console.error('Error reading excel file:', err);
        resolve({ success: false, importedCount: 0, error: 'Failed to read file format. Please upload a valid Excel or CSV file.' });
      }
    };

    reader.onerror = () => {
      resolve({ success: false, importedCount: 0, error: 'File reading failed.' });
    };

    reader.readAsArrayBuffer(file);
  });
};

export const triggerPrint = (): void => {
  window.print();
};
