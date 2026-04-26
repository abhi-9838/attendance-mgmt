'use client';
import { getGrade, getStudentAvgPct } from '../../data/mockData';

export default function StudentTable({ students, marks, onEdit, onDelete, showActions = true }) {
  function initials(name) {
    return name?.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() || '??';
  }

  if (!students.length) return (
    <div className="empty-state">
      <div style={{fontSize:'2.5rem', marginBottom:'12px'}}>👥</div>
      <h3>No students found</h3>
      <p>Add a student or adjust your search filters.</p>
    </div>
  );

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Subjects</th>
            <th>Avg Score</th>
            <th>Grade</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {students.map(s => {
            const avg = marks ? getStudentAvgPct(s.id, marks) : null;
            const { grade, color } = avg !== null ? getGrade(avg) : { grade:'—', color:'var(--text3)' };
            const isLow = avg !== null && avg < 50;
            return (
              <tr key={s.id} style={isLow ? { background:'rgba(247,95,95,0.03)' } : {}}>
                <td>
                  <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                    <div className="student-avatar">{initials(s.name)}</div>
                    <div>
                      <div style={{fontWeight:'600', display:'flex', alignItems:'center', gap:'6px'}}>
                        {s.name}
                        {isLow && <span className="badge badge-red" style={{fontSize:'0.65rem'}}>Low</span>}
                      </div>
                      <div style={{fontSize:'0.75rem', color:'var(--text3)'}}>{s.email}</div>
                    </div>
                  </div>
                </td>
                <td><span style={{fontFamily:'monospace', color:'var(--text2)'}}>{s.rollNo}</span></td>
                <td><span className="badge badge-blue">{s.class}</span></td>
                <td>
                  <div style={{display:'flex', flexWrap:'wrap', gap:'4px'}}>
                    {(s.subjects||[]).slice(0,3).map(sub=>(
                      <span key={sub} className="badge badge-purple" style={{fontSize:'0.65rem'}}>{sub.slice(0,4)}</span>
                    ))}
                    {(s.subjects||[]).length > 3 && (
                      <span className="badge" style={{fontSize:'0.65rem', background:'var(--bg4)', color:'var(--text3)'}}>
                        +{s.subjects.length-3}
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  {avg !== null ? (
                    <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                      <div className="progress-bar-wrap" style={{width:'60px'}}>
                        <div className="progress-bar-fill" style={{width:`${avg}%`, background:color}}/>
                      </div>
                      <span style={{fontSize:'0.82rem', color:color, fontWeight:'600'}}>{avg}%</span>
                    </div>
                  ) : <span style={{color:'var(--text3)', fontSize:'0.82rem'}}>No data</span>}
                </td>
                <td>
                  <span style={{color, fontWeight:'700', fontSize:'0.9rem'}}>{grade}</span>
                </td>
                {showActions && (
                  <td>
                    <div style={{display:'flex', gap:'6px'}}>
                      <button className="btn btn-secondary btn-sm" onClick={()=>onEdit(s)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={()=>onDelete(s.id)}>Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
