import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Sidebar } from './Sidebar';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { NotificationBell } from '@/components/NotificationBell';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
          {user && (
            <NotificationBell 
              userId={user.id} 
              userType={user.role as 'student' | 'teacher'} 
            />
          )}
          <ThemeToggle />
        </div>
        {children}
      </main>
    </div>
  );
};
