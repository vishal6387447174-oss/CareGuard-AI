import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Shield, LayoutDashboard, Upload, FileText, Clock, TrendingUp,
  MessageSquare, AlertTriangle, Settings, LogOut, Sun, Moon,
  Menu, X, ChevronDown, Bell, ChevronLeft, ChevronRight
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/upload', label: 'Upload Report', icon: Upload },
  { path: '/reports', label: 'My Reports', icon: FileText },
  { path: '/timeline', label: 'Timeline', icon: Clock },
  { path: '/trends', label: 'Trends', icon: TrendingUp },
  { path: '/assistant', label: 'AI Assistant', icon: MessageSquare },
  { path: '/emergency', label: 'Emergency', icon: AlertTriangle },
];

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, profile, signOut, isDemo } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex mesh-bg">
      {/* Sidebar — Desktop */}
      <aside className={`hidden lg:flex lg:flex-col fixed inset-y-0 left-0 z-30 glass transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`} style={{ borderRight: '1px solid var(--border-primary)' }}>
        <div className={`flex items-center h-16 ${isCollapsed ? 'justify-center px-0' : 'gap-2 px-6'}`} style={{ borderBottom: '1px solid var(--border-primary)' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center animate-float flex-shrink-0" style={{ background: 'var(--gradient-accent)' }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <>
              <span className="font-bold whitespace-nowrap">CareGuard AI</span>
              {isDemo && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--color-attention-50)', color: 'var(--color-attention-700)' }}>Demo</span>}
            </>
          )}
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isEmergency = item.path === '/emergency';
            return (
              <Link
                key={item.path}
                to={item.path}
                title={isCollapsed ? item.label : undefined}
                className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium no-underline transition-all duration-300 ${isCollapsed ? 'justify-center px-0 mx-2' : 'px-3'} ${isActive ? 'shadow-sm' : 'hover:bg-black/5 dark:hover:bg-white/5 hover:translate-x-1'}`}
                style={{
                  background: isActive ? 'var(--bg-card)' : 'transparent',
                  color: isEmergency ? 'var(--color-urgent-500)' : isActive ? 'var(--color-primary-600)' : 'var(--text-secondary)',
                  borderLeft: isActive ? '4px solid var(--color-primary-500)' : '4px solid transparent',
                  boxShadow: isActive ? 'var(--shadow-sm)' : 'none'
                }}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-500' : ''}`} />
                {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 flex flex-col gap-1" style={{ borderTop: '1px solid var(--border-primary)' }}>
          <button onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expand" : "Collapse"}
            className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium w-full cursor-pointer border-none transition-all hover:bg-black/5 dark:hover:bg-white/5 ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}
            style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
            {isCollapsed ? <ChevronRight className="w-5 h-5 flex-shrink-0" /> : <ChevronLeft className="w-5 h-5 flex-shrink-0" />}
            {!isCollapsed && <span>Collapse</span>}
          </button>
          <Link to="/settings" title={isCollapsed ? "Settings" : undefined} className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium no-underline transition-all hover:bg-black/5 dark:hover:bg-white/5 ${isCollapsed ? 'justify-center px-0' : 'px-3'}`} style={{ color: 'var(--text-secondary)' }}>
            <Settings className="w-5 h-5 flex-shrink-0" /> 
            {!isCollapsed && <span>Settings</span>}
          </Link>
          <button onClick={handleSignOut} title={isCollapsed ? "Sign Out" : undefined}
            className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium w-full cursor-pointer border-none transition-all hover:bg-black/5 dark:hover:bg-white/5 ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}
            style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
            <LogOut className="w-5 h-5 flex-shrink-0" /> 
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 h-full flex flex-col" style={{ background: 'var(--bg-card)' }}>
            <div className="flex items-center justify-between px-6 h-16" style={{ borderBottom: '1px solid var(--border-primary)' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">CareGuard AI</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="cursor-pointer border-none p-1" style={{ background: 'transparent', color: 'var(--text-primary)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-all"
                    style={{ background: isActive ? 'var(--gradient-card)' : 'transparent', color: isActive ? 'var(--color-primary-600)' : 'var(--text-secondary)' }}>
                    <item.icon className="w-5 h-5" /> {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="p-3" style={{ borderTop: '1px solid var(--border-primary)' }}>
              <button onClick={handleSignOut} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full cursor-pointer border-none" style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
                <LogOut className="w-5 h-5" /> Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 h-16 flex items-center justify-between px-4 sm:px-6 glass-strong">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden cursor-pointer border-none p-2 rounded-lg" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
              <Menu className="w-5 h-5" />
            </button>
            {title && <h1 className="text-lg font-semibold">{title}</h1>}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-lg cursor-pointer border-none transition-colors" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button className="p-2 rounded-lg cursor-pointer border-none relative" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: 'var(--color-primary-500)' }} />
            </button>
            <div className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer border-none"
                style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ background: 'var(--gradient-accent)' }}>
                  {(profile?.display_name || user?.full_name || 'U')[0].toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-medium">{profile?.display_name || user?.full_name || 'User'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-lg p-2" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)' }}>
                  <Link to="/settings" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm no-underline transition-colors hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                  <button onClick={handleSignOut} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm w-full cursor-pointer border-none transition-colors hover:opacity-80" style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>

        {/* Safety disclaimer footer */}
        <footer className="px-4 sm:px-6 lg:px-8 pb-6">
          <div className="max-w-7xl mx-auto w-full text-xs text-center py-3 px-4 rounded-lg" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>
            ⓘ CareGuard AI provides informational insights only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.
          </div>
        </footer>
      </div>
    </div>
  );
}
