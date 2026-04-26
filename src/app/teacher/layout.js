'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/AuthContext';
import Sidebar from '../../components/layout/Sidebar';
import Toast from '../../components/ui/Toast';

export default function TeacherLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'teacher')) router.replace('/login');
  }, [user, loading]);

  if (loading || !user) return null;

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">{children}</main>
      <Toast />
    </div>
  );
}
