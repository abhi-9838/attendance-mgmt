'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const ok = login(username, password, role);
    if (!ok) {
      setError('Invalid credentials. Please try again.');
    } else {
      router.replace(role === 'admin' ? '/admin/dashboard' : '/teacher/dashboard');
    }
    setLoading(false);
  }

  function fillDemo(r) {
    setRole(r);
    if (r === 'admin') { setUsername('Abhijeet'); setPassword('Abhijeet123'); }
    else { setUsername('teacher1'); setPassword('teacher123'); }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">
          <div className="login-logo-icon">🎓</div>
          <h1>SchoolSync</h1>
          <p>School Management Platform</p>
        </div>

        <div className="role-tabs">
          <button className={`role-tab${role==='admin'?' active':''}`} onClick={()=>fillDemo('admin')}>Admin</button>
          <button className={`role-tab${role==='teacher'?' active':''}`} onClick={()=>fillDemo('teacher')}>Teacher</button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input className="form-input" value={username} onChange={e=>setUsername(e.target.value)}
              placeholder={role==='admin'?'admin':'teacher1'} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e=>setPassword(e.target.value)}
              placeholder="••••••••" required />
          </div>
          {error && <div className="login-error">{error}</div>}
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{width:'100%', justifyContent:'center', padding:'11px'}}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div style={{marginTop:'20px', padding:'12px 14px', background:'var(--bg3)', borderRadius:'var(--radius-sm)', fontSize:'0.78rem', color:'var(--text3)'}}>
          <strong style={{color:'var(--text2)'}}>Quick Demo:</strong><br/>
          Admin: admin / admin123 &nbsp;|&nbsp; Teacher: teacher1 / teacher123
        </div>
      </div>
    </div>
  );
}
