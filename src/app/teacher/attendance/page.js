'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/AppContext';
import { CLASSES } from '../../../data/mockData';

export default function TeacherAttendance() {
  const { students, attendance, saveAttendance } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState({});
  const [classFilter, setClassFilter] = useState('All');
  const [viewMode, setViewMode] = useState('mark');

  const today = new Date().toISOString().split('T')[0];

  function getStatus(studentId) {
    if (records[studentId]) return records[studentId];
    const ex = attendance.find(a => a.date === selectedDate && a.studentId === studentId);
    return ex?.status || null;
  }

  function setStatus(studentId, status) {
    setRecords(r => ({ ...r, [studentId]: status }));
  }

  function markAll(status) {
    const m = {};
    filteredStudents.forEach(s => { m[s.id] = status; });
    setRecords(m);
  }

  function handleSave() {
    const recs = filteredStudents.map(s => ({
      id: `${s.id}-${selectedDate}`,
      studentId: s.id,
      date: selectedDate,
      status: getStatus(s.id) || 'absent',
    }));
    saveAttendance(selectedDate, recs);
    setRecords({});
  }

  const filteredStudents = students.filter(s => classFilter === 'All' || s.class === classFilter);
  const recentDates = [...new Set(attendance.map(a=>a.date))].sort().reverse().slice(0,8);

  function initials(n) { return n?.split(' ').map(c=>c[0]).join('').slice(0,2).toUpperCase()||'??' }

  function downloadCSV() {
    const rows = [['Date','Student','Roll No','Class','Status']];
    attendance.forEach(a => {
      const s = students.find(st=>st.id===a.studentId);
      if (s) rows.push([a.date, s.name, s.rollNo, s.class, a.status]);
    });
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'attendance_report.csv'; link.click();
  }

  return (
    <div>
      <div className="page-header">
        <h2>Attendance</h2>
        <p>Mark and track daily student attendance.</p>
      </div>

      <div className="filters-bar">
        <button className={`btn ${viewMode==='mark'?'btn-primary':'btn-secondary'}`} onClick={()=>setViewMode('mark')}>Mark Attendance</button>
        <button className={`btn ${viewMode==='history'?'btn-primary':'btn-secondary'}`} onClick={()=>setViewMode('history')}>History</button>
        <div style={{marginLeft:'auto'}}>
          <button className="btn btn-secondary" onClick={downloadCSV}>⬇ Export CSV</button>
        </div>
      </div>

      {viewMode === 'mark' ? (
        <>
          <div className="card" style={{marginBottom:'20px'}}>
            <div style={{display:'flex', alignItems:'center', gap:'16px', flexWrap:'wrap'}}>
              <div className="form-group" style={{flex:1, minWidth:'180px'}}>
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={selectedDate}
                  onChange={e=>{setSelectedDate(e.target.value); setRecords({});}} max={today} />
              </div>
              <div className="form-group" style={{flex:1, minWidth:'140px'}}>
                <label className="form-label">Class</label>
                <select className="form-input" value={classFilter} onChange={e=>setClassFilter(e.target.value)}>
                  <option value="All">All Classes</option>
                  {CLASSES.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{display:'flex', gap:'8px', alignItems:'flex-end', paddingBottom:'2px'}}>
                <button className="btn btn-success btn-sm" onClick={()=>markAll('present')}>All Present</button>
                <button className="btn btn-danger btn-sm" onClick={()=>markAll('absent')}>All Absent</button>
              </div>
            </div>
          </div>

          <div className="att-grid">
            {filteredStudents.map(s => {
              const status = getStatus(s.id);
              return (
                <div key={s.id} className="att-student-card">
                  <div className="student-avatar" style={{width:'36px',height:'36px'}}>{initials(s.name)}</div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontWeight:'600', fontSize:'0.88rem', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{s.name}</div>
                    <div style={{fontSize:'0.72rem', color:'var(--text3)'}}>{s.rollNo} • {s.class}</div>
                  </div>
                  <div className="att-controls">
                    <button className={`att-btn att-btn-present${status==='present'?' selected':''}`} onClick={()=>setStatus(s.id,'present')}>P</button>
                    <button className={`att-btn att-btn-absent${status==='absent'?' selected':''}`} onClick={()=>setStatus(s.id,'absent')}>A</button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredStudents.length === 0 && <div className="empty-state"><h3>No students found</h3></div>}

          <div style={{marginTop:'20px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <span style={{color:'var(--text2)', fontSize:'0.85rem'}}>
              {Object.keys(records).filter(k=>records[k]==='present').length} marked present, {Object.keys(records).filter(k=>records[k]==='absent').length} absent
            </span>
            <button className="btn btn-primary" onClick={handleSave}>Save Attendance</button>
          </div>
        </>
      ) : (
        <div>
          {/* Per-student attendance history */}
          <div className="card" style={{padding:0, overflow:'hidden'}}>
            <div style={{padding:'16px 20px', borderBottom:'1px solid var(--border)'}}>
              <span className="card-title">Student Attendance Summary</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Class</th>
                    <th>Total Days</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Attendance %</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => {
                    const recs = attendance.filter(a=>a.studentId===s.id);
                    const present = recs.filter(a=>a.status==='present').length;
                    const absent = recs.filter(a=>a.status==='absent').length;
                    const pct = recs.length ? Math.round((present/recs.length)*100) : 0;
                    const isLow = pct < 75 && recs.length > 0;
                    return (
                      <tr key={s.id}>
                        <td>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <div className="student-avatar" style={{width:'28px',height:'28px',fontSize:'0.65rem'}}>{initials(s.name)}</div>
                            <span style={{fontWeight:'600', fontSize:'0.88rem'}}>{s.name}</span>
                            {isLow && <span className="badge badge-red" style={{fontSize:'0.62rem'}}>Low</span>}
                          </div>
                        </td>
                        <td><span className="badge badge-blue">{s.class}</span></td>
                        <td>{recs.length}</td>
                        <td><span className="badge badge-green">{present}</span></td>
                        <td><span className="badge badge-red">{absent}</span></td>
                        <td>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <div className="progress-bar-wrap" style={{width:'70px'}}>
                              <div className="progress-bar-fill" style={{width:`${pct}%`, background:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}/>
                            </div>
                            <span style={{fontWeight:'600', color:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)', fontSize:'0.82rem'}}>{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Date history table */}
          <div className="card" style={{padding:0, overflow:'hidden', marginTop:'20px'}}>
            <div style={{padding:'16px 20px', borderBottom:'1px solid var(--border)'}}>
              <span className="card-title">Recent Daily Records</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Students Recorded</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDates.map(date => {
                    const recs = attendance.filter(a=>a.date===date);
                    const present = recs.filter(a=>a.status==='present').length;
                    const absent = recs.filter(a=>a.status==='absent').length;
                    const pct = recs.length ? Math.round((present/recs.length)*100) : 0;
                    const d = new Date(date);
                    return (
                      <tr key={date}>
                        <td style={{fontWeight:'600'}}>{d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</td>
                        <td>{recs.length}</td>
                        <td><span className="badge badge-green">{present}</span></td>
                        <td><span className="badge badge-red">{absent}</span></td>
                        <td>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <div className="progress-bar-wrap" style={{width:'80px'}}>
                              <div className="progress-bar-fill" style={{width:`${pct}%`,background:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}/>
                            </div>
                            <span style={{fontWeight:'600', color:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}>{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
