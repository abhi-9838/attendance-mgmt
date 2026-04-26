'use client';
import { useApp } from '../../../lib/AppContext';
import { useAuth } from '../../../lib/AuthContext';
import { getStudentAvgPct, getGrade } from '../../../data/mockData';
import { useRouter } from 'next/navigation';

export default function TeacherDashboard() {
  const { students, attendance, marks } = useApp();
  const { user } = useAuth();
  const router = useRouter();

  const today = new Date().toISOString().split('T')[0];
  const todayAtt = attendance.filter(a => a.date === today);
  const presentToday = todayAtt.filter(a => a.status === 'present').length;

  const lowPerformers = students.filter(s => {
    const avg = getStudentAvgPct(s.id, marks);
    return avg !== null && avg < 50;
  });

  const recentDates = [...new Set(attendance.map(a=>a.date))].sort().slice(-5).reverse();

  function initials(n){ return n?.split(' ').map(c=>c[0]).join('').slice(0,2).toUpperCase()||'??' }

  return (
    <div>
      <div className="page-header">
        <h2>Welcome, {user?.name || 'Teacher'} </h2>
        <p>{user?.subject ? `${user.subject} Teacher` : 'Teacher'} — {new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</p>
      </div>

      <div className="stat-grid">
        {[
          { label:'Total Students', value: students.length, icon:'👥', color:'var(--accent)', bg:'rgba(79,142,247,0.12)', href:'/teacher/students' },
          { label:'Present Today', value: todayAtt.length ? presentToday : '—', icon:'✅', color:'var(--green)', bg:'rgba(62,207,142,0.12)', href:'/teacher/attendance' },
          { label:'Need Attention', value: lowPerformers.length, icon:'⚠️', color:'var(--red)', bg:'rgba(247,95,95,0.12)', href:'/teacher/progress' },
          { label:'Classes Today', value: '6', icon:'🏫', color:'var(--yellow)', bg:'rgba(245,200,66,0.12)', href:'/teacher/attendance' },
        ].map(stat => (
          <div key={stat.label} className="stat-card" style={{'--accent-color':stat.color, cursor:'pointer'}} onClick={()=>router.push(stat.href)}>
            <div className="stat-icon" style={{background:stat.bg, color:stat.color}}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px'}}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">📅 Recent Attendance</span>
            <button className="btn btn-secondary btn-sm" onClick={()=>router.push('/teacher/attendance')}>Mark Now</button>
          </div>
          {recentDates.length === 0 ? (
            <p style={{color:'var(--text3)',fontSize:'0.85rem'}}>No records yet.</p>
          ) : recentDates.map(date => {
            const recs = attendance.filter(a=>a.date===date);
            const prs = recs.filter(a=>a.status==='present').length;
            const pct = recs.length ? Math.round((prs/recs.length)*100) : 0;
            const d = new Date(date);
            return (
              <div key={date} style={{marginBottom:'12px'}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}>
                  <span style={{fontSize:'0.82rem',color:'var(--text2)'}}>
                    {d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}
                  </span>
                  <span style={{fontSize:'0.82rem',fontWeight:'600',color:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}>
                    {prs}/{recs.length} ({pct}%)
                  </span>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{width:`${pct}%`,background:pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}/>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">⚠️ Students Needing Attention</span>
          </div>
          {lowPerformers.length === 0 ? (
            <div style={{textAlign:'center',padding:'30px',color:'var(--green)',fontSize:'0.88rem'}}>
              ✓ All students are performing well!
            </div>
          ) : lowPerformers.map(s => {
            const avg = getStudentAvgPct(s.id, marks);
            const { grade, color } = getGrade(avg);
            return (
              <div key={s.id} style={{display:'flex',alignItems:'center',gap:'10px',padding:'8px 0',borderBottom:'1px solid var(--border)'}}>
                <div className="student-avatar" style={{width:'30px',height:'30px',fontSize:'0.68rem',background:'linear-gradient(135deg,var(--red),var(--orange))'}}>
                  {initials(s.name)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'0.85rem',fontWeight:'600'}}>{s.name}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--text3)'}}>{s.class}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontWeight:'700',color,fontSize:'0.85rem'}}>{avg}%</div>
                  <div style={{fontSize:'0.72rem',color}}>Grade {grade}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
