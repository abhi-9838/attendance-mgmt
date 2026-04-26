'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_STUDENTS, INITIAL_MARKS, generateSampleAttendance } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [marks, setMarks] = useState([]);
  const [toast, setToast] = useState(null);

  // Load from localStorage or seed defaults
  useEffect(() => {
    const s = localStorage.getItem('school_students');
    const a = localStorage.getItem('school_attendance');
    const m = localStorage.getItem('school_marks');

    const loadedStudents = s ? JSON.parse(s) : INITIAL_STUDENTS;
    setStudents(loadedStudents);
    setMarks(m ? JSON.parse(m) : INITIAL_MARKS);
    setAttendance(a ? JSON.parse(a) : generateSampleAttendance(loadedStudents));

    if (!s) localStorage.setItem('school_students', JSON.stringify(INITIAL_STUDENTS));
    if (!m) localStorage.setItem('school_marks', JSON.stringify(INITIAL_MARKS));
  }, []);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  // Students CRUD
  function addStudent(student) {
    const newS = { ...student, id: Date.now() };
    const updated = [...students, newS];
    setStudents(updated);
    localStorage.setItem('school_students', JSON.stringify(updated));
    showToast('Student added successfully');
    return newS;
  }

  function updateStudent(id, data) {
    const updated = students.map(s => s.id === id ? { ...s, ...data } : s);
    setStudents(updated);
    localStorage.setItem('school_students', JSON.stringify(updated));
    showToast('Student updated successfully');
  }

  function deleteStudent(id) {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    localStorage.setItem('school_students', JSON.stringify(updated));
    const updAtt = attendance.filter(a => a.studentId !== id);
    const updMarks = marks.filter(m => m.studentId !== id);
    setAttendance(updAtt);
    setMarks(updMarks);
    localStorage.setItem('school_attendance', JSON.stringify(updAtt));
    localStorage.setItem('school_marks', JSON.stringify(updMarks));
    showToast('Student removed', 'error');
  }

  // Attendance
  function saveAttendance(date, records) {
    const filtered = attendance.filter(a => a.date !== date);
    const updated = [...filtered, ...records];
    setAttendance(updated);
    localStorage.setItem('school_attendance', JSON.stringify(updated));
    showToast('Attendance saved');
  }

  function getAttendanceForDate(date) {
    return attendance.filter(a => a.date === date);
  }

  function getStudentAttendanceSummary(studentId) {
    const recs = attendance.filter(a => a.studentId === studentId);
    const present = recs.filter(a => a.status === 'present').length;
    return { total: recs.length, present, absent: recs.length - present };
  }

  // Marks
  function saveMarks(studentId, subject, markVal, maxMarks = 100, term = 'Term 1') {
    const existing = marks.findIndex(m => m.studentId === studentId && m.subject === subject && m.term === term);
    let updated;
    if (existing >= 0) {
      updated = marks.map((m, i) => i === existing ? { ...m, marks: markVal, maxMarks } : m);
    } else {
      updated = [...marks, { studentId, subject, marks: markVal, maxMarks, term }];
    }
    setMarks(updated);
    localStorage.setItem('school_marks', JSON.stringify(updated));
    showToast('Marks saved');
  }

  function getStudentMarks(studentId, term) {
    return marks.filter(m => m.studentId === studentId && (!term || m.term === term));
  }

  return (
    <AppContext.Provider value={{
      students, attendance, marks, toast,
      addStudent, updateStudent, deleteStudent,
      saveAttendance, getAttendanceForDate, getStudentAttendanceSummary,
      saveMarks, getStudentMarks, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
