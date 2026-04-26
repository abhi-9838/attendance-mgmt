'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/AppContext';
import StudentTable from '../../../components/students/StudentTable';
import { CLASSES } from '../../../data/mockData';

export default function TeacherStudents() {
  const { students, marks } = useApp();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.includes(search);
    const matchClass = classFilter === 'All' || s.class === classFilter;
    return matchSearch && matchClass;
  });

  return (
    <div>
      <div className="page-header">
        <h2>Students</h2>
        <p>View all student records and performance overview.</p>
      </div>

      <div className="filters-bar">
        <div className="search-bar">
          <span>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or roll no…" />
        </div>
        <select className="form-input" style={{width:'140px'}} value={classFilter} onChange={e=>setClassFilter(e.target.value)}>
          <option value="All">All Classes</option>
          {CLASSES.map(c=><option key={c}>{c}</option>)}
        </select>
      </div>

      <div style={{marginBottom:'10px', color:'var(--text3)', fontSize:'0.82rem'}}>
        Showing {filtered.length} of {students.length} students
      </div>

      <div className="card" style={{padding:0, overflow:'hidden'}}>
        <StudentTable students={filtered} marks={marks} showActions={false} />
      </div>
    </div>
  );
}
