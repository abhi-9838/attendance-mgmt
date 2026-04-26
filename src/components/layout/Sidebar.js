'use client';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../../lib/AuthContext';

const adminNav = [
  { label: 'Dashboard', icon: '⊞', href: '/admin/dashboard' },
  { label: 'Students', icon: '👥', href: '/admin/students' },
  { label: 'Attendance', icon: '📋', href: '/admin/attendance' },
  { label: 'Progress', icon: '📈', href: '/admin/progress' },
];

const teacherNav = [
  { label: 'Dashboard', icon: '⊞', href: '/teacher/dashboard' },
  { label: 'Students', icon: '👥', href: '/teacher/students' },
  { label: 'Attendance', icon: '📋', href: '/teacher/attendance' },
  { label: 'Progress', icon: '📈', href: '/teacher/progress' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const navItems = user.role === 'admin' ? adminNav : teacherNav;

  function handleLogout() {
    logout();
    router.replace('/login');
  }

  function initials(name) {
    return name?.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() || '??';
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>SchoolSync</h1>
        <span>{user.role === 'admin' ? 'Admin Portal' : 'Teacher Portal'}</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {navItems.map(item => (
          <button key={item.href}
            className={`nav-item${pathname === item.href || pathname.startsWith(item.href+'/')?' active':''}`}
            onClick={()=>router.push(item.href)}>
            <span style={{fontSize:'1rem'}}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">{initials(user.name)}</div>
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role === 'admin' ? 'Administrator' : `Teacher${user.subject ? ` · ${user.subject}` : ''}`}</div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">⏻</button>
        </div>
      </div>
    </aside>
  );
}
