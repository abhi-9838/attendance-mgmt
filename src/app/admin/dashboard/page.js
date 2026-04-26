'use client';
import { useApp } from '../../../lib/AppContext';
import { useAuth } from '../../../lib/AuthContext';
import { getStudentAvgPct, getGrade } from '../../../data/mockData';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const { students, attendance, marks } = useApp();
  const { user } = useAuth();
  const router = useRouter();

  const today = new Date().toISOString().split('T')[0];
  const todayAtt = attendance.filter(a => a.date === today);
  const presentToday = todayAtt.filter(a => a.status === 'present').length;
  const totalDates = [...new Set(attendance.map(a => a.date))].length;
  const totalPresent = attendance.filter(a => a.status === 'present').length;
  const overallAttPct = totalDates && students.length
    ? Math.round((totalPresent / (totalDates * students.length)) * 100) : 0;

  const lowPerformers = students.filter(s => {
    const avg = getStudentAvgPct(s.id, marks);
    return avg !== null && avg < 50;
  });

  const topPerformers = students
    .map(s => ({ ...s, avg: getStudentAvgPct(s.id, marks) }))
    .filter(s => s.avg !== null)
    .sort((a,b) => b.avg - a.avg)
    .slice(0, 5);

  const recentDates = [...new Set(attendance.map(a=>a.date))].sort().slice(-5).reverse();

  function initials(n){ return n?.split(' ').map(c=>c[0]).join('').slice(0,2).toUpperCase()||'??' }

  return (
    <div>
      <div className="page-header">
        <h2>Welcome back, {user?.name || 'Admin'} </h2>
        <p>{"Here's what's happening at your school today."}</p>
      </div>

      <div className="stat-grid">
        {[
          { label: 'Total Students', value: students.length, icon: '👥', color: 'var(--accent)', bg: 'rgba(79,142,247,0.12)', href:'/admin/students' },
          { label: 'Present Today', value: todayAtt.length ? presentToday : '—', icon: '✅', color: 'var(--green)', bg: 'rgba(62,207,142,0.12)', href:'/admin/attendance' },
          { label: 'Avg Attendance', value: `${overallAttPct}%`, icon: '📋', color: 'var(--yellow)', bg: 'rgba(245,200,66,0.12)', href:'/admin/attendance' },
          { label: 'Low Performers', value: lowPerformers.length, icon: '⚠️', color: 'var(--red)', bg: 'rgba(247,95,95,0.12)', href:'/admin/progress' },
        ].map(stat => (
          <div key={stat.label} className="stat-card" style={{'--accent-color':stat.color, cursor:'pointer'}} onClick={()=>router.push(stat.href)}>
            <div className="stat-icon" style={{background:stat.bg, color:stat.color}}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px'}}>
        {/* Top Performers */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">🏆 Top Performers</span>
            <button className="btn btn-secondary btn-sm" onClick={()=>router.push('/admin/progress')}>View All</button>
          </div>
          {topPerformers.map((s,i) => {
            const { grade, color } = getGrade(s.avg);
            return (
              <div key={s.id} style={{display:'flex',alignItems:'center',gap:'12px',padding:'8px 0', borderBottom: i<topPerformers.length-1?'1px solid var(--border)':'none'}}>
                <div style={{color:'var(--text3)', fontSize:'0.78rem', width:'16px', textAlign:'center'}}>{i+1}</div>
                <div className="student-avatar" style={{width:'28px',height:'28px',fontSize:'0.65rem'}}>{initials(s.name)}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'0.85rem', fontWeight:'600'}}>{s.name}</div>
                  <div style={{fontSize:'0.72rem', color:'var(--text3)'}}>{s.class}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontWeight:'700', color, fontSize:'0.88rem'}}>{s.avg}%</div>
                  <div style={{fontSize:'0.72rem', color}}>{grade}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Attendance summary */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">📅 Recent Attendance</span>
            <button className="btn btn-secondary btn-sm" onClick={()=>router.push('/admin/attendance')}>Mark Now</button>
          </div>
          {recentDates.length === 0 ? (
            <p style={{color:'var(--text3)', fontSize:'0.85rem'}}>No records yet.</p>
          ) : recentDates.map(date => {
            const recs = attendance.filter(a=>a.date===date);
            const prs = recs.filter(a=>a.status==='present').length;
            const pct = recs.length ? Math.round((prs/recs.length)*100) : 0;
            const d = new Date(date);
            return (
              <div key={date} style={{marginBottom:'12px'}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'4px'}}>
                  <span style={{fontSize:'0.82rem', color:'var(--text2)'}}>
                    {d.toLocaleDateString('en-IN',{weekday:'short', day:'numeric', month:'short'})}
                  </span>
                  <span style={{fontSize:'0.82rem', fontWeight:'600', color: pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}>
                    {prs}/{recs.length} ({pct}%)
                  </span>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{width:`${pct}%`, background: pct>=75?'var(--green)':pct>=50?'var(--yellow)':'var(--red)'}}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Low performers */}
      {lowPerformers.length > 0 && (
        <div className="card" style={{marginTop:'20px', borderColor:'rgba(247,95,95,0.3)'}}>
          <div className="card-header">
            <span className="card-title" style={{color:'var(--red)'}}>⚠️ Students Needing Attention</span>
          </div>
          <div style={{display:'flex', flexWrap:'wrap', gap:'10px'}}>
            {lowPerformers.map(s => {
              const avg = getStudentAvgPct(s.id, marks);
              return (
                <div key={s.id} style={{display:'flex', alignItems:'center', gap:'8px', background:'rgba(247,95,95,0.06)', border:'1px solid rgba(247,95,95,0.2)', borderRadius:'var(--radius-sm)', padding:'8px 12px'}}>
                  <div className="student-avatar" style={{width:'26px',height:'26px',fontSize:'0.62rem',background:'linear-gradient(135deg,var(--red),var(--orange))'}}>{initials(s.name)}</div>
                  <div>
                    <div style={{fontSize:'0.82rem', fontWeight:'600'}}>{s.name}</div>
                    <div style={{fontSize:'0.72rem', color:'var(--red)'}}>{avg}% • {s.class}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
