'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/AppContext';
import StudentTable from '../../../components/students/StudentTable';
import StudentModal from '../../../components/students/StudentModal';
import { CLASSES } from '../../../data/mockData';

export default function AdminStudents() {
  const { students, marks, addStudent, updateStudent, deleteStudent } = useApp();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [modal, setModal] = useState(null); // null | { mode:'add'|'edit', student? }
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.includes(search);
    const matchClass = classFilter === 'All' || s.class === classFilter;
    return matchSearch && matchClass;
  });

  function handleSave(form) {
    if (modal?.student) updateStudent(modal.student.id, form);
    else addStudent(form);
    setModal(null);
  }

  function handleDelete(id) {
    deleteStudent(id);
    setConfirmDelete(null);
  }

  return (
    <div>
      <div className="page-header">
        <h2>Students</h2>
        <p>Manage all student records, classes and subjects.</p>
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
        <div style={{marginLeft:'auto'}}>
          <button className="btn btn-primary" onClick={()=>setModal({mode:'add'})}>+ Add Student</button>
        </div>
      </div>

      <div style={{marginBottom:'10px', color:'var(--text3)', fontSize:'0.82rem'}}>
        Showing {filtered.length} of {students.length} students
      </div>

      <div className="card" style={{padding:'0', overflow:'hidden'}}>
        <StudentTable
          students={filtered} marks={marks}
          onEdit={s=>setModal({mode:'edit', student:s})}
          onDelete={id=>setConfirmDelete(id)}
        />
      </div>

      {modal && (
        <StudentModal
          student={modal.student}
          onSave={handleSave}
          onClose={()=>setModal(null)}
        />
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setConfirmDelete(null)}>
          <div className="modal" style={{maxWidth:'360px'}}>
            <div className="modal-header"><h3 className="modal-title">Delete Student?</h3></div>
            <p style={{color:'var(--text2)', fontSize:'0.88rem'}}>This will permanently remove the student, their attendance and marks records.</p>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={()=>handleDelete(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
