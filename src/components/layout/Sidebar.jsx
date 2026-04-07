import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Book, 
  Pencil, 
  LogOut,
  Users,
  CheckCircle,
  Shapes
} from 'lucide-react';
import { getCurrentUser, logoutUser } from '../../utils';

const Sidebar = () => {
  const user = getCurrentUser();
  const isTeacher = user?.role === 'teacher';

  const menuItems = [
    { icon: Home, label: 'Home', path: '/', roles: ['teacher', 'student'] },
    { icon: Book, label: 'Homework', path: '/assignments', roles: ['teacher', 'student'] },
    { icon: Pencil, label: 'Grade Work', path: '/grading', roles: ['teacher'] },
    { icon: Users, label: 'Student List', path: '/students', roles: ['teacher'] },
    { icon: Shapes, label: 'Classes', path: '/courses', roles: ['student'] },
    { icon: CheckCircle, label: 'My Results', path: '/grades', roles: ['student'] },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col sticky top-0 overflow-hidden flat-shadow">
      {/* Brand */}
      <div className="p-6 border-b border-slate-100 mb-4 bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white flat-icon">
            <Book className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">KLU <span className="text-indigo-600">Assignments</span></span>
        </div>
      </div>

      {/* Nav Section */}
      <nav className="flex-1 px-4 space-y-1 py-2 overflow-y-auto">
        {menuItems
          .filter(item => item.roles.includes(user?.role))
          .map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all group ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
      </nav>

      {/* User Area */}
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="p-4 bg-white border border-slate-200 rounded-xl mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs uppercase flat-icon">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.role === 'teacher' ? 'Teacher' : 'Student'}</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            logoutUser();
            window.location.href = '/login';
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-rose-500 hover:bg-rose-100 transition-all border border-transparent hover:border-rose-200"
        >
          <LogOut className="w-5 h-5" />
          Log out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
