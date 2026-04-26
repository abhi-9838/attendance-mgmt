'use client';
import { useState, useEffect } from 'react';
import { CLASSES, SUBJECTS } from '../../data/mockData';

export default function StudentModal({ student, onSave, onClose }) {
  const [form, setForm] = useState({
    name: '', rollNo: '', class: CLASSES[0], email: '', phone: '',
    subjects: ['Mathematics', 'Science', 'English'],
  });

  useEffect(() => {
    if (student) setForm({ ...student });
  }, [student]);

  function handleSubjectToggle(sub) {
    setForm(f => ({
      ...f,
      subjects: f.subjects.includes(sub) ? f.subjects.filter(s=>s!==sub) : [...f.subjects, sub]
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.rollNo) return;
    onSave(form);
  }

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">{student ? 'Edit Student' : 'Add Student'}</h3>
          <button className="btn btn-secondary btn-sm btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                  placeholder="Student name" required />
              </div>
              <div className="form-group">
                <label className="form-label">Roll Number *</label>
                <input className="form-input" value={form.rollNo} onChange={e=>setForm(f=>({...f,rollNo:e.target.value}))}
                  placeholder="001" required />
              </div>
              <div className="form-group">
                <label className="form-label">Class</label>
                <select className="form-input" value={form.class} onChange={e=>setForm(f=>({...f,class:e.target.value}))}>
                  {CLASSES.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}
                  placeholder="9876543210" />
              </div>
              <div className="form-group" style={{gridColumn:'1/-1'}}>
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                  placeholder="student@school.edu" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subjects</label>
              <div style={{display:'flex', flexWrap:'wrap', gap:'8px', marginTop:'4px'}}>
                {SUBJECTS.map(sub => (
                  <button key={sub} type="button"
                    onClick={()=>handleSubjectToggle(sub)}
                    className={`badge ${form.subjects.includes(sub)?'badge-blue':'badge-blue'}`}
                    style={{
                      padding:'5px 12px', borderRadius:'999px', fontSize:'0.78rem', cursor:'pointer',
                      border: form.subjects.includes(sub) ? '1px solid var(--accent)' : '1px solid var(--border)',
                      background: form.subjects.includes(sub) ? 'rgba(79,142,247,0.2)' : 'var(--bg4)',
                      color: form.subjects.includes(sub) ? 'var(--accent)' : 'var(--text2)',
                    }}>
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{student ? 'Save Changes' : 'Add Student'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
