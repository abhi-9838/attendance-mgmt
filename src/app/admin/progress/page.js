'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/AppContext';
import { getGrade, getStudentAvgPct, CLASSES } from '../../../data/mockData';
import MarksModal from '../../../components/progress/MarksModal';

export default function AdminProgress() {
  const { students, marks, saveMarks } = useApp();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [marksModal, setMarksModal] = useState(null);

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchClass = classFilter === 'All' || s.class === classFilter;
    return matchSearch && matchClass;
  });

  function initials(n) { return n?.split(' ').map(c=>c[0]).join('').slice(0,2).toUpperCase()||'??' }

  const selectedStudent = selected ? students.find(s=>s.id===selected) : null;
  const selectedMarks = selected ? marks.filter(m=>m.studentId===selected) : [];

  function subjectColor(i) {
    const colors = ['var(--accent)','var(--green)','var(--yellow)','var(--orange)','var(--accent2)','var(--red)'];
    return colors[i % colors.length];
  }

  return (
    <div>
      <div className="page-header">
        <h2>Student Progress</h2>
        <p>Track academic performance and manage marks.</p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'320px 1fr', gap:'20px', alignItems:'start'}}>
        {/* Student list */}
        <div>
          <div style={{marginBottom:'12px', display:'flex', flexDirection:'column', gap:'8px'}}>
            <div className="search-bar">
              <span>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search student…" />
            </div>
            <select className="form-input" value={classFilter} onChange={e=>setClassFilter(e.target.value)}>
              <option value="All">All Classes</option>
              {CLASSES.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:'6px', maxHeight:'70vh', overflowY:'auto'}}>
            {filtered.map(s => {
              const avg = getStudentAvgPct(s.id, marks);
              const { grade, color } = avg !== null ? getGrade(avg) : { grade:'—', color:'var(--text3)' };
              const isLow = avg !== null && avg < 50;
              return (
                <div key={s.id}
                  onClick={()=>setSelected(s.id)}
                  style={{
                    display:'flex', alignItems:'center', gap:'10px',
                    padding:'10px 12px', borderRadius:'var(--radius-sm)',
                    border:`1px solid ${selected===s.id?'var(--accent)':'var(--border)'}`,
                    background: selected===s.id?'rgba(79,142,247,0.08)':'var(--bg2)',
                    cursor:'pointer', transition:'all 0.15s',
                  }}>
                  <div className="student-avatar" style={{width:'30px',height:'30px',fontSize:'0.68rem',
                    background: isLow?'linear-gradient(135deg,var(--red),var(--orange))':'linear-gradient(135deg,var(--accent),var(--accent2))'}}>
                    {initials(s.name)}
                  </div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize:'0.85rem', fontWeight:'600', display:'flex', alignItems:'center', gap:'5px'}}>
                      {s.name}
                      {isLow && <span className="badge badge-red" style={{fontSize:'0.6rem'}}>Low</span>}
                    </div>
                    <div style={{fontSize:'0.72rem', color:'var(--text3)'}}>{s.class} • {s.rollNo}</div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontWeight:'700', color, fontSize:'0.82rem'}}>{avg!==null?`${avg}%`:'—'}</div>
                    <div style={{fontSize:'0.68rem', color}}>{grade}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        {selectedStudent ? (
          <div style={{display:'flex', flexDirection:'column', gap:'16px'}}>
            {/* Student header */}
            <div className="card">
              <div style={{display:'flex', alignItems:'center', gap:'14px'}}>
                <div className="student-avatar" style={{width:'52px',height:'52px',fontSize:'1rem',
                  background:'linear-gradient(135deg,var(--accent),var(--accent2))'}}>
                  {initials(selectedStudent.name)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'1.1rem', fontWeight:'700'}}>{selectedStudent.name}</div>
                  <div style={{color:'var(--text3)', fontSize:'0.82rem'}}>{selectedStudent.class} • Roll #{selectedStudent.rollNo}</div>
                </div>
                {(() => {
                  const avg = getStudentAvgPct(selectedStudent.id, marks);
                  const { grade, color } = avg !== null ? getGrade(avg) : { grade:'—', color:'var(--text3)' };
                  return (
                    <div style={{textAlign:'right', marginRight:'8px'}}>
                      <div style={{fontSize:'2rem', fontWeight:'800', color, letterSpacing:'-0.04em'}}>{avg!==null?`${avg}%`:'—'}</div>
                      <div style={{color, fontWeight:'700', fontSize:'0.9rem'}}>Grade {grade}</div>
                    </div>
                  );
                })()}
                <button className="btn btn-primary" onClick={()=>setMarksModal(selectedStudent)}>
                  ✏️ Enter Marks
                </button>
              </div>
            </div>

            {/* Subject breakdown */}
            {selectedMarks.length > 0 ? (
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Subject Performance</span>
                </div>
                <div style={{display:'flex', flexDirection:'column', gap:'14px'}}>
                  {selectedMarks.map((m, i) => {
                    const pct = Math.round((m.marks / m.maxMarks) * 100);
                    const { grade } = getGrade(pct);
                    const color = subjectColor(i);
                    return (
                      <div key={m.subject}>
                        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'6px'}}>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <div style={{width:'10px',height:'10px',borderRadius:'50%',background:color,flexShrink:0}}/>
                            <span style={{fontSize:'0.88rem', fontWeight:'600'}}>{m.subject}</span>
                          </div>
                          <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                            <span style={{fontSize:'0.82rem', color:'var(--text2)'}}>{m.marks}/{m.maxMarks}</span>
                            <span style={{fontWeight:'700', color, fontSize:'0.88rem', minWidth:'36px', textAlign:'right'}}>{pct}%</span>
                            <span style={{fontSize:'0.78rem', color, fontWeight:'700', minWidth:'22px'}}>{grade}</span>
                          </div>
                        </div>
                        <div className="progress-bar-wrap" style={{height:'8px'}}>
                          <div className="progress-bar-fill" style={{width:`${pct}%`, background:color}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="empty-state" style={{padding:'40px 20px'}}>
                  <div style={{fontSize:'2rem', marginBottom:'12px'}}>📊</div>
                  <h3>No marks yet</h3>
                  <p>Click "Enter Marks" to add academic records.</p>
                </div>
              </div>
            )}

            {/* Visual bar chart */}
            {selectedMarks.length > 0 && (
              <div className="card">
                <div className="card-header"><span className="card-title">Score Comparison</span></div>
                <div style={{display:'flex', alignItems:'flex-end', gap:'12px', height:'140px', padding:'8px 0'}}>
                  {selectedMarks.map((m, i) => {
                    const pct = Math.round((m.marks / m.maxMarks) * 100);
                    const color = subjectColor(i);
                    return (
                      <div key={m.subject} style={{flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', height:'100%', justifyContent:'flex-end'}}>
                        <span style={{fontSize:'0.72rem', fontWeight:'700', color}}>{pct}%</span>
                        <div style={{
                          width:'100%', borderRadius:'6px 6px 0 0',
                          background:`linear-gradient(180deg,${color}cc,${color}66)`,
                          border:`1px solid ${color}44`,
                          height:`${pct}%`, minHeight:'4px',
                          transition:'height 0.6s ease',
                        }}/>
                        <span style={{fontSize:'0.65rem', color:'var(--text3)', textAlign:'center', lineHeight:1.2}}>{m.subject.split(' ').map(w=>w.slice(0,4)).join('')}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="card" style={{display:'flex', alignItems:'center', justifyContent:'center', minHeight:'300px'}}>
            <div className="empty-state">
              <div style={{fontSize:'2.5rem', marginBottom:'12px'}}>📈</div>
              <h3>Select a student</h3>
              <p>Choose from the list to view their academic progress.</p>
            </div>
          </div>
        )}
      </div>

      {marksModal && (
        <MarksModal
          student={marksModal}
          existingMarks={marks.filter(m=>m.studentId===marksModal.id)}
          onSave={saveMarks}
          onClose={()=>setMarksModal(null)}
        />
      )}
    </div>
  );
}
