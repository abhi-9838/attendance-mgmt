'use client';
import { useState } from 'react';

export default function MarksModal({ student, existingMarks, onSave, onClose }) {
  const [term, setTerm] = useState('Term 1');
  const [marksMap, setMarksMap] = useState(() => {
    const m = {};
    existingMarks.forEach(em => { m[em.subject] = em.marks; });
    return m;
  });

  function handleSubmit(e) {
    e.preventDefault();
    Object.entries(marksMap).forEach(([sub, val]) => {
      if (val !== '' && val !== undefined) {
        onSave(student.id, sub, Number(val), 100, term);
      }
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">Enter Marks — {student.name}</h3>
          <button className="btn btn-secondary btn-sm btn-icon" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Term</label>
              <select className="form-input" value={term} onChange={e=>setTerm(e.target.value)}>
                <option>Term 1</option><option>Term 2</option><option>Term 3</option>
              </select>
            </div>
            {(student.subjects||[]).map(sub => (
              <div className="form-group" key={sub}>
                <label className="form-label">{sub} <span style={{color:'var(--text3)', fontWeight:'400'}}>(out of 100)</span></label>
                <input className="form-input" type="number" min="0" max="100"
                  value={marksMap[sub] ?? ''}
                  onChange={e=>setMarksMap(m=>({...m,[sub]:e.target.value}))}
                  placeholder="Enter marks" />
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Marks</button>
          </div>
        </form>
      </div>
    </div>
  );
}
