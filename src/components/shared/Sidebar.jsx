import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  BookOpen,
  LayoutDashboard,
  Users,
  FolderOpen,
  GraduationCap,
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const studentLinks = [
    { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/student/content', icon: BookOpen, label: 'My Courses' },
  ];

  const teacherLinks = [
    { to: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/teacher/content', icon: BookOpen, label: 'Course Content' },
    { to: '/teacher/students', icon: Users, label: 'Students' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/content', icon: FolderOpen, label: 'Courses' },
    { to: '/admin/users', icon: Users, label: 'User Management' },
  ];

  const getLinks = () => {
    switch (user?.role) {
      case 'student':
        return studentLinks;
      case 'teacher':
        return teacherLinks;
      case 'admin':
        return adminLinks;
      default:
        return [];
    }
  };

  const links = getLinks();

  const getRoleColor = () => {
    switch (user?.role) {
      case 'student':
        return 'bg-primary-600';
      case 'teacher':
        return 'bg-emerald-600';
      case 'admin':
        return 'bg-amber-600';
      default:
        return 'bg-primary-600';
    }
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'student':
        return 'Student Portal';
      case 'teacher':
        return 'Teacher Portal';
      case 'admin':
        return 'Admin Panel';
      default:
        return 'Portal';
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getRoleColor()}`}>
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-text-primary">EduLearn</h1>
            <p className="text-xs text-text-muted">{getRoleLabel()}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-text-secondary hover:bg-slate-50 hover:text-text-primary'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${getRoleColor()}`}>
            {user?.avatar || user?.name?.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">{user?.name}</p>
            <p className="text-xs text-text-muted truncate capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;