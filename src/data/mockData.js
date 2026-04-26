// data/mockData.js

export const USERS = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Dr. Rajesh Kumar', email: 'admin@school.edu' },
  { id: 2, username: 'teacher1', password: 'teacher123', role: 'teacher', name: 'Ms. Priya Sharma', email: 'priya@school.edu', subject: 'Mathematics' },
  { id: 3, username: 'teacher2', password: 'pass123', role: 'teacher', name: 'Mr. Anil Verma', email: 'anil@school.edu', subject: 'Science' },
];

export const CLASSES = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

export const SUBJECTS = ['Mathematics', 'Science', 'English', 'History', 'Computer Science', 'Hindi'];

export const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav Singh', rollNo: '001', class: 'Class 10', subjects: ['Mathematics','Science','English','History','Computer Science'], email: 'aarav@student.edu', phone: '9876543210' },
  { id: 2, name: 'Priya Patel', rollNo: '002', class: 'Class 10', subjects: ['Mathematics','Science','English','Hindi','Computer Science'], email: 'priya@student.edu', phone: '9876543211' },
  { id: 3, name: 'Rohan Mehta', rollNo: '003', class: 'Class 9', subjects: ['Mathematics','Science','English','History','Hindi'], email: 'rohan@student.edu', phone: '9876543212' },
  { id: 4, name: 'Sneha Joshi', rollNo: '004', class: 'Class 9', subjects: ['Mathematics','Science','English','Computer Science'], email: 'sneha@student.edu', phone: '9876543213' },
  { id: 5, name: 'Arjun Kumar', rollNo: '005', class: 'Class 8', subjects: ['Mathematics','Science','English','History'], email: 'arjun@student.edu', phone: '9876543214' },
  { id: 6, name: 'Kavya Reddy', rollNo: '006', class: 'Class 8', subjects: ['Mathematics','English','Hindi','History'], email: 'kavya@student.edu', phone: '9876543215' },
  { id: 7, name: 'Vikram Nair', rollNo: '007', class: 'Class 7', subjects: ['Mathematics','Science','English','Hindi'], email: 'vikram@student.edu', phone: '9876543216' },
  { id: 8, name: 'Ananya Das', rollNo: '008', class: 'Class 7', subjects: ['Mathematics','Science','English','Computer Science','Hindi'], email: 'ananya@student.edu', phone: '9876543217' },
  { id: 9, name: 'Rahul Gupta', rollNo: '009', class: 'Class 6', subjects: ['Mathematics','Science','English','History'], email: 'rahul@student.edu', phone: '9876543218' },
  { id: 10, name: 'Meera Iyer', rollNo: '010', class: 'Class 6', subjects: ['Mathematics','Science','English','Hindi','Computer Science'], email: 'meera@student.edu', phone: '9876543219' },
];

export const INITIAL_MARKS = [
  { studentId: 1, subject: 'Mathematics', marks: 88, maxMarks: 100, term: 'Term 1' },
  { studentId: 1, subject: 'Science', marks: 76, maxMarks: 100, term: 'Term 1' },
  { studentId: 1, subject: 'English', marks: 92, maxMarks: 100, term: 'Term 1' },
  { studentId: 1, subject: 'History', marks: 65, maxMarks: 100, term: 'Term 1' },
  { studentId: 1, subject: 'Computer Science', marks: 95, maxMarks: 100, term: 'Term 1' },
  { studentId: 2, subject: 'Mathematics', marks: 45, maxMarks: 100, term: 'Term 1' },
  { studentId: 2, subject: 'Science', marks: 55, maxMarks: 100, term: 'Term 1' },
  { studentId: 2, subject: 'English', marks: 72, maxMarks: 100, term: 'Term 1' },
  { studentId: 2, subject: 'Hindi', marks: 80, maxMarks: 100, term: 'Term 1' },
  { studentId: 2, subject: 'Computer Science', marks: 60, maxMarks: 100, term: 'Term 1' },
  { studentId: 3, subject: 'Mathematics', marks: 91, maxMarks: 100, term: 'Term 1' },
  { studentId: 3, subject: 'Science', marks: 87, maxMarks: 100, term: 'Term 1' },
  { studentId: 3, subject: 'English', marks: 78, maxMarks: 100, term: 'Term 1' },
  { studentId: 3, subject: 'History', marks: 83, maxMarks: 100, term: 'Term 1' },
  { studentId: 3, subject: 'Hindi', marks: 70, maxMarks: 100, term: 'Term 1' },
  { studentId: 4, subject: 'Mathematics', marks: 62, maxMarks: 100, term: 'Term 1' },
  { studentId: 4, subject: 'Science', marks: 58, maxMarks: 100, term: 'Term 1' },
  { studentId: 4, subject: 'English', marks: 49, maxMarks: 100, term: 'Term 1' },
  { studentId: 4, subject: 'Computer Science', marks: 74, maxMarks: 100, term: 'Term 1' },
  { studentId: 5, subject: 'Mathematics', marks: 75, maxMarks: 100, term: 'Term 1' },
  { studentId: 5, subject: 'Science', marks: 82, maxMarks: 100, term: 'Term 1' },
  { studentId: 5, subject: 'English', marks: 68, maxMarks: 100, term: 'Term 1' },
  { studentId: 5, subject: 'History', marks: 79, maxMarks: 100, term: 'Term 1' },
  { studentId: 6, subject: 'Mathematics', marks: 38, maxMarks: 100, term: 'Term 1' },
  { studentId: 6, subject: 'English', marks: 55, maxMarks: 100, term: 'Term 1' },
  { studentId: 6, subject: 'Hindi', marks: 88, maxMarks: 100, term: 'Term 1' },
  { studentId: 6, subject: 'History', marks: 42, maxMarks: 100, term: 'Term 1' },
  { studentId: 7, subject: 'Mathematics', marks: 96, maxMarks: 100, term: 'Term 1' },
  { studentId: 7, subject: 'Science', marks: 94, maxMarks: 100, term: 'Term 1' },
  { studentId: 7, subject: 'English', marks: 89, maxMarks: 100, term: 'Term 1' },
  { studentId: 7, subject: 'Hindi', marks: 85, maxMarks: 100, term: 'Term 1' },
  { studentId: 8, subject: 'Mathematics', marks: 53, maxMarks: 100, term: 'Term 1' },
  { studentId: 8, subject: 'Science', marks: 61, maxMarks: 100, term: 'Term 1' },
  { studentId: 8, subject: 'English', marks: 77, maxMarks: 100, term: 'Term 1' },
  { studentId: 8, subject: 'Computer Science', marks: 85, maxMarks: 100, term: 'Term 1' },
  { studentId: 8, subject: 'Hindi', marks: 69, maxMarks: 100, term: 'Term 1' },
  { studentId: 9, subject: 'Mathematics', marks: 70, maxMarks: 100, term: 'Term 1' },
  { studentId: 9, subject: 'Science', marks: 73, maxMarks: 100, term: 'Term 1' },
  { studentId: 9, subject: 'English', marks: 66, maxMarks: 100, term: 'Term 1' },
  { studentId: 9, subject: 'History', marks: 71, maxMarks: 100, term: 'Term 1' },
  { studentId: 10, subject: 'Mathematics', marks: 84, maxMarks: 100, term: 'Term 1' },
  { studentId: 10, subject: 'Science', marks: 90, maxMarks: 100, term: 'Term 1' },
  { studentId: 10, subject: 'English', marks: 86, maxMarks: 100, term: 'Term 1' },
  { studentId: 10, subject: 'Hindi', marks: 78, maxMarks: 100, term: 'Term 1' },
  { studentId: 10, subject: 'Computer Science', marks: 93, maxMarks: 100, term: 'Term 1' },
];

export function getGrade(pct) {
  if (pct >= 90) return { grade: 'A+', color: '#3ecf8e' };
  if (pct >= 80) return { grade: 'A',  color: '#4f8ef7' };
  if (pct >= 70) return { grade: 'B+', color: '#7b5ef8' };
  if (pct >= 60) return { grade: 'B',  color: '#f5c842' };
  if (pct >= 50) return { grade: 'C',  color: '#f7924f' };
  return { grade: 'F', color: '#ef0b0b' };
}

export function getStudentAvgPct(studentId, marks) {
  const sm = marks.filter(m => m.studentId === studentId);
  if (!sm.length) return null;
  const total = sm.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0);
  return Math.round(total / sm.length);
}

// Generate attendance for last 7 days
export function generateSampleAttendance(students) {
  const records = [];
  const today = new Date();
  for (let d = 6; d >= 0; d--) {
    const date = new Date(today);
    date.setDate(today.getDate() - d);
    if (date.getDay() === 0 || date.getDay() === 6) continue; // skip weekends
    const dateStr = date.toISOString().split('T')[0];
    students.forEach(s => {
      records.push({
        id: `${s.id}-${dateStr}`,
        studentId: s.id,
        date: dateStr,
        status: Math.random() > 0.15 ? 'present' : 'absent',
      });
    });
  }
  return records;
}
